"""End-to-end tests of the built site. No model, account or network service required."""
import os
import re
import tempfile
import unittest
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright

from browser_cases.ai_import import AiImportCases

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
SKILL = ROOT / "skills" / "lino-slides"


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


class WebTests(AiImportCases, unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        if not (DIST / "index.html").exists():
            raise RuntimeError("Run npm run build before testing the site")
        http = ThreadingHTTPServer(("127.0.0.1", 0), partial(Handler, directory=str(DIST)))
        Thread(target=http.serve_forever, daemon=True).start()
        cls.addClassCleanup(http.server_close)
        cls.addClassCleanup(http.shutdown)
        cls.url = f"http://127.0.0.1:{http.server_port}/"
        pw = sync_playwright().start()
        cls.addClassCleanup(pw.stop)
        cls.browser = pw.chromium.launch(channel=os.getenv("LINO_BROWSER", "chrome"))
        cls.addClassCleanup(cls.browser.close)

    def setUp(self):
        self.page = self.browser.new_page(
            viewport={"width": 1440, "height": 960}, locale="zh-CN", reduced_motion="reduce",
        )
        self.addCleanup(self.page.context.close)
        self.page.set_default_timeout(8000)
        self.errors = []
        self.page.on("pageerror", lambda error: self.errors.append(str(error)))
        self.page.on("dialog", lambda dialog: dialog.accept())
        self.page.goto(self.url)
        expect(self.page.locator("#raw")).to_be_visible()
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.out = Path(temp.name)

    def tearDown(self):
        self.assertEqual(self.errors, [])

    def click(self, action):
        self.page.locator(f'[data-do="{action}"]').first.click()

    def save(self, kind):
        self.page.locator(".downloads summary").click()
        with self.page.expect_download(timeout=20000) as result:
            self.click("export:" + kind)
        download = result.value
        path = self.out / download.suggested_filename
        download.save_as(path)
        self.assertGreater(path.stat().st_size, 100)
        return path

    def check_layout(self):
        p = self.page
        p.evaluate("document.fonts.ready")
        self.assertTrue(p.evaluate("document.body.scrollWidth <= innerWidth"))
        for selector in (".topbar", ".studiohead", ".row", ".toolbar", ".glass:visible"):
            for el in p.locator(selector).all():
                box = el.bounding_box()
                self.assertGreaterEqual(box["x"], -1, selector)
                self.assertLessEqual(box["x"] + box["width"], p.viewport_size["width"] + 1, selector)
                self.assertTrue(el.evaluate("e => e.scrollWidth <= e.clientWidth + 1"), selector)

    def test_responsive_menus(self):
        p = self.page
        for language in ("zh-CN", "en", "zh-Hant", "ja"):
            for width in (320, 390, 768, 1024, 1440):
                with self.subTest(lang=language, width=width):
                    p.evaluate("localStorage.clear()")
                    p.set_viewport_size({"width": width, "height": 880})
                    p.goto(self.url + "?lang=" + language)
                    expect(p.locator("html")).to_have_attribute("lang", language)
                    p.locator(".locale summary").click()
                    expect(p.locator(".locale [aria-current=true]")).to_have_attribute("lang", language)
                    self.check_layout()
                    p.keyboard.press("Escape")
                    expect(p.locator(".locale .glass")).to_be_hidden()
                    p.locator(".engine summary").click()
                    self.check_layout()
                    self.click("engine:local")
                    self.click("demo:0")
                    p.locator(".downloads summary").click()
                    self.check_layout()
                    p.keyboard.press("Escape")
                    p.locator(".field summary").click()
                    self.check_layout()
                    self.click("layout:bullets")
                    expect(p.locator(".field .glass")).to_be_hidden()

    def test_glass_menu_and_opaque_fallback(self):
        p = self.page
        p.locator(".locale summary").click()
        menu = p.locator(".locale .glass")
        # A filter on a parent would prevent the menu from blurring the background.
        self.assertTrue(menu.evaluate("el => getComputedStyle(el).backdropFilter.includes('blur')"))
        self.assertEqual(p.locator(".header").evaluate("el => getComputedStyle(el).backdropFilter"), "none")
        p.keyboard.press("Escape")
        expect(p.locator(".locale summary")).to_be_focused()
        session = p.context.new_cdp_session(p)
        session.send("Emulation.setEmulatedMedia", {
            "features": [{"name": "prefers-reduced-transparency", "value": "reduce"}]
        })
        p.locator(".engine summary").click()
        opaque = p.locator(".engine .glass")
        expect(opaque).to_be_visible()
        self.assertEqual(opaque.evaluate("el => getComputedStyle(el).backdropFilter"), "none")
        self.assertEqual(opaque.evaluate("el => getComputedStyle(el).backgroundImage"), "none")

    def test_skill_prompt_and_package(self):
        p = self.page
        p.context.grant_permissions(["clipboard-read", "clipboard-write"])
        p.goto(self.url + "#skill")
        prompt = p.locator("#installation").text_content()
        self.assertIn("taorobotics/lino-slides/tree/main/skills/lino-slides", prompt)
        self.click("copy:installation")
        expect(p.locator('[data-do="copy:installation"]')).to_have_text("已复制")
        self.assertEqual(p.evaluate("navigator.clipboard.readText()").splitlines(), prompt.splitlines())
        with p.expect_download() as result:
            p.locator("dialog a[download]").click()
        path = self.out / "skill.zip"
        result.value.save_as(path)
        with ZipFile(path) as package:
            for f in ("SKILL.md", "scripts/slides.mjs", "package-lock.json", "examples/light.md"):
                self.assertEqual(package.read("lino-slides/" + f), (SKILL / f).read_bytes())
            self.assertFalse(any("node_modules/" in f for f in package.namelist()))

    def test_edit_lock_history_and_resume(self):
        p = self.page
        p.fill("#raw", "# Seminar\nA talk\n## [steps] Two\nStep one\nStep two")
        self.click("create")
        expect(p.locator(".thumb")).to_have_count(2)
        self.click("select:1")
        p.fill("#title", "Make the first move")
        self.click("duplicate")
        expect(p.locator(".thumb")).to_have_count(3)
        self.click("undo")
        expect(p.locator(".thumb")).to_have_count(2)
        self.click("redo")
        self.click("up")
        self.click("lock")
        expect(p.locator("#title")).to_be_disabled()
        expect(p.locator("#notes")).to_be_disabled()
        self.click("remove")
        expect(p.locator(".thumb")).to_have_count(3)
        p.reload()
        self.click("resume")
        expect(p.locator("#title")).to_have_value("Make the first move")
        expect(p.locator("#title")).to_be_disabled()
        self.click("lock")
        self.click("remove")
        expect(p.locator(".thumb")).to_have_count(2)
        self.click("add")
        expect(p.locator(".thumb")).to_have_count(3)

    def test_image_project_round_trip_and_invalid_file(self):
        p = self.page
        self.click("demo:1")
        png = p.locator(".canvas").screenshot()
        p.set_input_files("#picture", {"name": "one.png", "mimeType": "image/png", "buffer": png})
        expect(p.locator(".field [aria-pressed=true]")).to_have_attribute("data-do", "layout:image")
        project = self.save("json")
        self.click("home")
        p.set_input_files("#file", {"name": "bad.json", "mimeType": "application/json", "buffer": b"{"})
        expect(p.locator("#toast.on")).to_be_visible()
        expect(p.locator("#raw")).to_be_visible()
        p.set_input_files("#file", project)
        expect(p.frame_locator("#frame").locator("img")).to_be_visible()
        with ZipFile(self.save("ppt")) as pptx:
            self.assertTrue(any(pptx.read(n) == png for n in pptx.namelist() if n.startswith("ppt/media/")))

    def test_interactive_presentation_and_offline_export(self):
        p = self.page
        self.click("demo:0")
        self.click("select:3")
        self.click("play")
        show = p.frame_locator("#show")
        # The initial angle is part of the HTML. Wait for the presenter to select
        # the page and size it before interacting with the embedded controls.
        expect(show.locator("nav output")).to_have_text("4 / 6")
        reading = show.locator(".page.active .reading strong")
        expect(reading).to_be_visible()
        reading.evaluate("async el => { await el.ownerDocument.fonts.ready }")
        expect(reading).to_have_text("32.0°")
        glass = show.locator('.page.active [data-index="1"]')
        glass.press("Space")
        expect(glass).to_have_attribute("aria-pressed", "true")
        expect(reading).to_have_text("28.1°")
        show.locator('.page.active [data-index="0"]').click()
        expect(reading).to_have_text("32.0°")
        glass.click()
        expect(reading).to_have_text("28.1°")
        show.locator('input[type="range"]').press("Home")
        expect(show.locator(".reading strong")).to_have_text("0.0°")
        show.locator("#next").click()
        show.locator(".answers button[data-match]").click()
        expect(show.locator(".feedback")).not_to_be_empty()
        show.locator("#memo").click()
        expect(show.locator("#notes")).to_contain_text("法线量角")
        p.keyboard.press("Escape")
        expect(p.locator("#popup")).not_to_be_visible()
        html = self.save("html")
        p.context.set_offline(True)
        p.goto(html.as_uri())
        for _ in range(3):
            p.locator("#next").click()
        expect(p.locator(".reading strong")).to_have_text("32.0°")
        p.locator('[data-index="1"]').click()
        expect(p.locator(".reading strong")).to_have_text("28.1°")
        self.assertEqual(p.evaluate("document.querySelectorAll('script[src],link[href]').length"), 0)

    def test_mobile_storage_failure_keeps_project_downloadable(self):
        p = self.page
        p.set_viewport_size({"width": 375, "height": 760})
        p.evaluate("""() => { Storage.prototype.setItem = function() {
            throw new DOMException('Quota exceeded', 'QuotaExceededError')
        } }""")
        self.click("demo:0")
        expect(p.locator("#state.error")).to_be_visible()
        expect(p.locator("#state")).to_contain_text("未保存")
        self.assertIn("光的折射", self.save("json").read_text(encoding="utf8"))

    def test_print_and_motion_preference(self):
        p = self.page
        self.assertEqual(p.locator(".stack").evaluate("e => getComputedStyle(e).animationName"), "none")
        p.emulate_media(reduced_motion="no-preference")
        self.assertEqual(p.locator(".stack").evaluate("e => getComputedStyle(e).animationName"), "float")
        p.locator(".try").click()
        html = self.save("html")
        p.goto(html.as_uri())
        p.emulate_media(media="print")
        pdf = p.pdf(prefer_css_page_size=True, print_background=True)
        self.assertEqual(len(re.findall(rb"/Type\s*/Page\b", pdf)), 6)

    def test_export_formats_and_student_privacy(self):
        self.click("demo:0")
        self.click("select:3")
        note = "PRIVATE-NOTE-5462"
        self.page.fill("#notes", note)
        with ZipFile(self.save("ppt")) as pptx:
            self.assertEqual(len([n for n in pptx.namelist() if re.fullmatch(r"ppt/slides/slide\d+\.xml", n)]), 6)
            self.assertIn(note.encode(), pptx.read("ppt/notesSlides/notesSlide4.xml"))
        self.assertIn(note, self.save("md").read_text(encoding="utf8"))
        png = self.save("png").read_bytes()
        self.assertEqual(png[:8], b"\x89PNG\r\n\x1a\n")
        self.assertEqual([int.from_bytes(png[i:i+4], "big") for i in (16, 20)], [1920, 1080])
        html = self.save("studentHtml").read_text(encoding="utf8")
        for marker in (note, "data-match", 'id="memo"', "法线量角"):
            self.assertNotIn(marker, html)
        with ZipFile(self.save("studentPpt")) as student:
            for name in student.namelist():
                self.assertNotIn(note.encode(), student.read(name), name)
            slide = student.read("ppt/slides/slide5.xml").decode()
        answers = ("折射角更小", "折射角更大", "两者相等")
        self.assertEqual(sorted(answers, key=slide.index), sorted(answers, key=html.index))


if __name__ == "__main__":
    unittest.main(verbosity=2)
