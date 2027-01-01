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
        for selector in (".topbar", ".studiohead", ".row", ".skill-install", ".toolbar", ".glass:visible"):
            for el in p.locator(selector).all():
                box = el.bounding_box()
                self.assertGreaterEqual(box["x"], -1, selector)
                self.assertLessEqual(box["x"] + box["width"], p.viewport_size["width"] + 1, selector)
                self.assertTrue(el.evaluate("e => e.scrollWidth <= e.clientWidth + 1"), selector)

    def test_quizwink_typography_and_sponsors(self):
        p = self.page
        p.locator('nav a[href="#sponsors"]').click()
        offers = p.locator("#sponsors .offer")
        expect(offers).to_have_count(2)
        for i, href in enumerate(("https://linoroute.com/", "https://shop.linoroute.com/")):
            offer = offers.nth(i)
            expect(offer).to_have_attribute("href", href)
            expect(offer.locator("p")).to_contain_text("Gemini")
            expect(offer.locator("img")).to_have_count(2)
            offer.evaluate("el => Promise.all(Array.from(el.querySelectorAll('img'), img => img.decode()))")
        boxes = [card.bounding_box() for card in offers.all()]
        self.assertAlmostEqual(boxes[0]["width"], boxes[1]["width"], delta=1)
        self.assertAlmostEqual(boxes[0]["y"], boxes[1]["y"], delta=1)
        self.click("skill")
        family = p.evaluate("getComputedStyle(document.body).fontFamily")
        self.assertIn("Manrope", family)
        self.assertIn("Noto Sans SC", family)
        for selector in ("#raw", "#installation"):
            expect(p.locator(selector)).to_have_css("font-family", family)
        p.keyboard.press("Escape")
        self.click("demo:0")
        for frame in ("#frame", "#show"):
            if frame == "#show":
                self.click("play")
            title = p.frame_locator(frame).locator(".page.active h1")
            expect(title).to_have_text("光的折射")
            expect(title).to_have_css("font-family", family)
            loaded = title.evaluate("""async el => {
                const fonts = el.ownerDocument.fonts
                await fonts.ready
                return [...fonts].filter(x => x.status === 'loaded').map(x => x.family)
            }""")
            self.assertCountEqual(loaded, ["Manrope", "Noto Sans SC"])

    def test_responsive_menus(self):
        p = self.page
        for language in ("zh-CN", "en", "zh-Hant", "ja"):
            for width in (320, 390, 768, 901, 1024, 1440):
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

    def test_long_deck_navigation_and_resize(self):
        p = self.page
        p.set_viewport_size({"width": 1366, "height": 768})
        p.fill("#raw", "# Deck\nIntro\n" + "".join(f"## Slide {i}\nBody\n" for i in range(2, 19)))
        self.click("create")
        expect(p.locator(".thumb")).to_have_count(18)
        for _ in range(17):
            self.click("next")
        expect(p.locator(".thumb.active")).to_have_attribute("data-do", "select:17")
        expect(p.locator(".studiohead")).to_be_in_viewport(ratio=1)
        self.assertEqual(p.evaluate("window.scrollY"), 0)
        self.assertGreater(p.locator(".thumbs").evaluate("el => el.scrollTop"), 0)
        self.assertEqual(p.evaluate("document.documentElement.scrollHeight"), 768)
        for width, height in ((390, 844), (768, 1024), (1024, 690)):
            p.set_viewport_size({"width": width, "height": height})
            p.wait_for_function("""() => {
                const item = document.querySelector('.thumb.active').getBoundingClientRect()
                const list = document.querySelector('.thumbs').getBoundingClientRect()
                const add = document.querySelector('.railtools').getBoundingClientRect()
                return item.top >= list.top - 1 && item.bottom <= list.bottom + 1 &&
                       item.left >= (innerWidth <= 900 ? add.right : list.left) - 1 && item.right <= list.right + 1
            }""")
        expect(p.locator('[data-do="next"]')).to_be_disabled()
        expect(p.locator('[data-do="prev"]')).to_have_attribute("aria-label", "上一页")

    def test_popup_placement_and_mobile_edit_position(self):
        p = self.page
        self.click("demo:0")
        self.click("select:3")
        for width, height in ((375, 667), (390, 844), (768, 1024), (901, 460), (1440, 900)):
            with self.subTest(width=width):
                p.set_viewport_size({"width": width, "height": height})
                p.evaluate("window.scrollTo(0,0)")
                p.locator(".field summary").click()
                menu = p.locator(".field .glass")
                expect(menu).to_be_in_viewport(ratio=0.99)
                expect(menu.locator('[aria-pressed="true"]')).to_be_in_viewport(ratio=0.95)
                labels = menu.locator("button span").evaluate_all(
                    "els => els.map(el => el.getBoundingClientRect().left)")
                self.assertEqual(len(labels), 9)
                self.assertLess(max(labels) - min(labels), 1)
                p.keyboard.press("Escape")
        p.set_viewport_size({"width": 390, "height": 844})
        p.evaluate("window.scrollTo(0,300)")
        before = p.evaluate("window.scrollY")
        p.locator(".field summary").click()
        self.click("layout:steps")
        expect(p.locator(".field summary")).to_contain_text("步骤")
        self.assertAlmostEqual(p.evaluate("window.scrollY"), before, delta=2)

    def test_english_heading_and_landscape_engine(self):
        p = self.page
        p.set_viewport_size({"width": 844, "height": 390})
        p.goto(self.url + "?lang=en", wait_until="networkidle")
        expect(p.locator("h1")).to_have_text("From notes to slides.")
        self.assertIn("From notes to slides.", p.title())
        p.locator(".engine summary").click()
        expect(p.locator(".engine .glass")).to_be_in_viewport(ratio=0.99)
        self.click("engine:ai")
        expect(p.locator(".engine summary")).to_contain_text("AI writer")
        expect(p.locator(".subline")).not_to_contain_text("Local formatting")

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
        expect(p.locator(".topbar .brand")).to_have_text("Lino PPT")
        expect(p.locator('[data-do="create"]')).to_have_text("生成 PPT")
        self.assertIn("Lino PPT", p.title())
        inline = p.locator(".composer + .skill-install #inline-installation")
        expect(inline).to_be_visible()
        prompt = inline.text_content()
        self.assertIn("Lino PPT", prompt)
        self.assertIn("taorobotics/lino-slides/tree/main/skills/lino-slides", prompt)
        self.click("copy:inline-installation")
        expect(p.locator('[data-do="copy:inline-installation"]')).to_have_text("已复制")
        expect(p.locator("dialog")).to_be_hidden()
        self.assertEqual(p.evaluate("navigator.clipboard.readText()").splitlines(), prompt.splitlines())
        p.goto(self.url + "#skill")
        self.assertEqual(p.locator("#installation").text_content(), prompt)
        self.click("copy:installation")
        expect(p.locator('[data-do="copy:installation"]')).to_have_text("已复制")
        self.assertEqual(p.evaluate("navigator.clipboard.readText()").splitlines(), prompt.splitlines())
        with p.expect_download() as result:
            p.locator("dialog a[download]").click()
        path = self.out / "skill.zip"
        result.value.save_as(path)
        with ZipFile(path) as package:
            examples = sorted((SKILL / "examples").glob("*.md"))
            self.assertEqual(len(examples), 19)
            for f in ("SKILL.md", "scripts/slides.mjs", "package-lock.json",
                      *(file.relative_to(SKILL).as_posix() for file in examples)):
                self.assertEqual(package.read("lino-slides/" + f), (SKILL / f).read_bytes())
            self.assertFalse(any("node_modules/" in f for f in package.namelist()))

    def test_inline_installation_without_clipboard(self):
        p = self.page
        p.set_viewport_size({"width": 320, "height": 700})
        p.evaluate("Object.defineProperty(navigator, 'clipboard', { value: undefined })")
        self.click("copy:inline-installation")
        expect(p.locator('[data-do="copy:inline-installation"]')).to_have_text("已选中，请手动复制")
        self.assertEqual(p.evaluate("getSelection().toString()"), p.locator("#inline-installation").text_content())
        self.check_layout()

    def test_gallery_filters_and_localized_examples(self):
        p = self.page
        groups = {
            "year": [6, 9, 10, 11],
            "business": [7, 12, 13, 14, 3],
            "review": [18, 8, 4, 2],
            "product": [17, 5, 1],
            "learn": [15, 16, 0],
            "all": range(19),
        }
        counts = [20, 20, 20, 20, 20, 20, 30, 24, 100, 25, 30, 25, 30, 25, 50, 40, 20, 30, 25]
        cards = p.locator("#gallery .sample")
        for lang, width in (("zh-CN", 1440), ("zh-Hant", 768), ("en", 390), ("ja", 320)):
            with self.subTest(lang=lang):
                p.set_viewport_size({"width": width, "height": 880})
                p.goto(self.url + "?lang=" + lang + "#examples")
                expect(cards).to_have_count(19)
                p.fill("#raw", "Draft text")
                for category, indices in groups.items():
                    self.click("filter:" + category)
                    expect(p.locator('.filters [aria-pressed=true]')).to_have_attribute("data-do", "filter:" + category)
                    expect(p.locator("#total")).to_contain_text(str(len(indices)))
                    ids = cards.evaluate_all("items => items.map(item => Number(item.dataset.do.split(':')[1]))")
                    self.assertCountEqual(ids, indices)
                expect(p.locator("#raw")).to_have_value("Draft text")
                lengths = cards.locator(".detail small").all_text_contents()
                self.assertEqual([int(s.split()[0]) for s in lengths], [counts[i] for i in ids])
                cards.locator("img").evaluate_all("imgs => Promise.all(imgs.map(img => img.decode()))")
                self.check_layout()
                if lang == "en":
                    p.set_viewport_size({"width": 621, "height": 818})
                    self.check_layout()
                self.assertTrue(cards.locator(".tile").evaluate_all(
                    "tiles => tiles.every(t => Math.abs(t.clientWidth * 9 / 16 - t.clientHeight) < 2)"
                ))
                self.click("filter:business")
                title = p.locator('[data-do="demo:14"] .tile span').inner_text()
                self.click("demo:14")
                expect(p.locator(".thumb")).to_have_count(50)
                frame = p.frame_locator("#frame")
                expect(frame.locator(".cover-art")).to_be_visible()
                expect(frame.locator("h1")).to_have_text(title)

    def test_stage_headings_remain_readable(self):
        self.click("demo:10")
        page = self.page
        page.goto(self.save("html").resolve().as_uri())
        expect(page.locator(".headline h1")).to_have_count(29)
        self.assertTrue(page.locator(".headline h1").evaluate_all(
            "els => els.every(el => parseFloat(getComputedStyle(el).fontSize) > 20)"
        ))

    def test_illustrated_samples_export(self):
        p = self.page
        for index, title, charts_expected in ((1, "SVG Picker", 1), (2, "本季度的产品进展", 3),
                                              (3, "云栈物流", 3), (4, "城市通勤观察", 3), (5, "浮光声学", 3)):
            with self.subTest(title=title):
                self.click(f"demo:{index}")
                expect(p.locator(".thumb")).to_have_count(20)
                frame = p.frame_locator("#frame")
                expect(frame.locator(".cover-art")).to_be_visible()
                expect(frame.locator("h1")).to_have_text(title)
                p.locator("#title").fill(title + " 2027")
                expect(frame.locator("h1")).to_have_text(title + " 2027")
                with ZipFile(self.save("ppt")) as deck:
                    first = deck.read("ppt/slides/slide1.xml").decode()
                    self.assertIn("<a:t>" + title + " 2027</a:t>", first)
                    self.assertIn("<a:blipFill", first)
                    charts = [n for n in deck.namelist() if re.fullmatch(r"ppt/charts/chart\d+\.xml", n)]
                    self.assertEqual(len(charts), charts_expected)
                    for chart in charts:
                        self.assertIn(b"<c:barChart>", deck.read(chart))
                html = self.save("html").read_text("utf-8")
                self.assertIn('class="cover-art" alt="" src="data:image/jpeg;base64,', html)
                self.assertIn("<h1>" + title + " 2027</h1>", html)
                self.click("home")

    def test_business_samples_jump_and_export(self):
        p = self.page
        for i, count in ((6, 30), (7, 24), (8, 100)):
            with self.subTest(count=count):
                p.locator(f'.cards [data-do="demo:{i}"]').click()
                expect(p.locator(".thumb")).to_have_count(count)
                expect(p.frame_locator("#frame").locator(".cover-art")).to_be_visible()
                slides = p.evaluate("JSON.parse(localStorage.getItem('lino:slides:draft:v1')).deck.slides")
                self.assertTrue(all(slide["notes"].strip() for slide in slides))
                self.assertEqual(len(set(s["title"] for s in slides)), count)
                p.locator("#pageNo").fill(str(count))
                p.locator("#pageNo").press("Enter")
                expect(p.locator("#title")).to_have_value(slides[-1]["title"])
                expect(p.locator('[data-do="next"]')).to_be_disabled()
                if count == 100:
                    self.click("add")
                    expect(p.locator("#toast")).to_contain_text("100")
                    expect(p.locator(".thumb")).to_have_count(100)
                with ZipFile(self.save("ppt")) as z:
                    self.assertEqual(sum(bool(re.fullmatch(r'ppt/slides/slide\d+\.xml', f))
                                         for f in z.namelist()), count)
                    self.assertIn(b"<a:blipFill", z.read("ppt/slides/slide1.xml"))
                    self.assertIn(slides[-1]["title"].encode(), z.read(f"ppt/slides/slide{count}.xml"))
                    self.assertIn(slides[-1]["notes"].encode(), z.read(f"ppt/notesSlides/notesSlide{count}.xml"))
                self.assertEqual(self.save("html").read_text("utf-8").count('<section class="page"'), count)
                self.click("home")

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
        expect(p.frame_locator("#frame").locator(".cover-art")).to_be_visible()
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
        expect(show.locator("nav output")).to_have_text("4 / 20")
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
        expect(show.locator("nav output")).to_have_text("5 / 20")
        show.locator(".page.active .answers button[data-match]").click()
        expect(show.locator(".page.active .feedback")).not_to_be_empty()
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
        p.keyboard.press("End")
        expect(p.locator("nav output")).to_have_text("20 / 20")
        expect(p.locator(".page.active h1")).to_have_text("用一张图解释折射")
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
        self.assertEqual(len(re.findall(rb"/Type\s*/Page\b", pdf)), 30)

    def test_export_formats_and_student_privacy(self):
        self.click("demo:0")
        self.click("select:3")
        note = "PRIVATE-NOTE-5462"
        self.page.fill("#notes", note)
        with ZipFile(self.save("ppt")) as pptx:
            self.assertEqual(len([n for n in pptx.namelist() if re.fullmatch(r"ppt/slides/slide\d+\.xml", n)]), 20)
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
