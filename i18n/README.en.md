<p align="center">
  <a href="https://slides.quizwink.com/?lang=en"><img src="../assets/cover.svg" width="1200" alt="Lino PPT · Editable PowerPoint and offline interactive slides"></a>
</p>

<p align="center"><a href="../README.md">简体中文</a> · <a href="../i18n/README.zh-Hant.md">繁體中文</a> · <strong>English</strong> · <a href="../i18n/README.ja.md">日本語</a></p>

<p align="center">
  <a href="https://slides.quizwink.com/?lang=en"><strong>Create slides</strong></a>　·　<a href="https://slides.quizwink.com/?lang=en#skill">Install Skill</a>　·　<a href="https://quizwink.com/?lang=en">Open-source tools</a>
</p>

**Lino PPT** turns one script into two versions of a presentation. Send your team a PowerPoint deck with editable text and charts. Take a single HTML file to class and let students change the angle of a light ray, switch materials and answer a quiz, even without an internet connection.

<h3 align="center"><img src="../assets/sponsors/rule-left.svg" width="58" alt="">&ensp;Sponsors&ensp;<img src="../assets/sponsors/rule-right.svg" width="58" alt=""></h3>

<p align="center">
  <a href="https://linoroute.com/"><img src="../assets/sponsors/en/linoroute-api.svg" width="49%" alt="LinoRoute · AI API Gateway · Explore the API"></a>
  <a href="https://shop.linoroute.com/"><img src="../assets/sponsors/en/linoroute-shop.svg" width="49%" alt="LinoRoute · AI Memberships · View plans"></a>
</p>

### Contents

[**01　Make your first deck**](#start)<br>
[**02　Choose an export**](#export)<br>
[**03　Create slides with an AI assistant**](#skill)<br>
[**04　Local development**](#develop)<br>
[**05　License and credits**](#license)

<a name="start"></a>

## 01　Make your first deck

Open [Lino PPT](https://slides.quizwink.com/?lang=en), choose **Local**, paste the outline below and select **Create slides**. Local formatting works without an account or API key. You can also import Markdown, plain text, a DOCX file or a Lino PPT JSON project. The DOCX importer reads paragraph text and recognizes some heading styles.

[![Lino PPT home page with an outline field, file import and examples](../assets/home.png)](https://slides.quizwink.com/?lang=en)

Filter the [example library](https://slides.quizwink.com/?lang=en#examples) by use case. **19 decks cover 574 slides**, all with speaker notes. Try the 25-slide performance review or open the 100-slide business review. Type `91` in the slide number field and press Enter to jump to the decision summary.

<details>
<summary>Browse all 19 examples by length and theme</summary>

| Category | Example | Slides | Theme |
| --- | --- | ---: | --- |
| Year-end & planning | [Year in review](../skills/lino-slides/examples/annual.md) | 30 | Garnet |
| Year-end & planning | [Performance review](../skills/lino-slides/examples/appraisal.md) | 25 | Periwinkle |
| Year-end & planning | [Company gala](../skills/lino-slides/examples/gala.md) | 30 | Champagne |
| Year-end & planning | [Annual plan](../skills/lino-slides/examples/plan.md) | 25 | Sunrise |
| Business | [Company profile](../skills/lino-slides/examples/company.md) | 24 | Steel |
| Business | [Franchise overview](../skills/lino-slides/examples/franchise.md) | 30 | Matcha |
| Business | [Fundraising plan](../skills/lino-slides/examples/funding.md) | 25 | Aurora |
| Business | [Project proposal](../skills/lino-slides/examples/tender.md) | 50 | Blueprint |
| Business | [Investor pitch](../skills/lino-slides/examples/pitch.md) | 20 | Midnight |
| Performance | [Sales review](../skills/lino-slides/examples/sales.md) | 25 | Berry |
| Performance | [Business review](../skills/lino-slides/examples/operations.md) | 100 | Jade |
| Performance | [Field research](../skills/lino-slides/examples/research.md) | 20 | Atlas |
| Performance | [Quarterly review](../skills/lino-slides/examples/report.md) | 20 | Mint |
| Products | [Product catalog](../skills/lino-slides/examples/catalog.md) | 30 | Bronze |
| Products | [Brand launch](../skills/lino-slides/examples/launch.md) | 20 | Amber |
| Products | [Product demo](../skills/lino-slides/examples/intro.md) | 20 | Lemon |
| Learning | [Employee onboarding](../skills/lino-slides/examples/onboarding.md) | 40 | Sunflower |
| Learning | [Thesis defense](../skills/lino-slides/examples/defense.md) | 20 | Burgundy |
| Learning | [Science lesson](../skills/lino-slides/examples/light.md) | 20 | Spectrum |

The links open the Simplified Chinese Markdown files. The website offers four languages. Replace simulated business and research figures with your own data. Download the project JSON to keep the website’s cover artwork.

</details>

Start the cover with `#`, each new slide with `##` and speaker notes with `>`. Try this three-slide lesson.

```markdown
# Light refraction
Why does a straw look bent in a glass of water?

## [optics] What changes in glass?
Keep the angle of incidence at 45° and compare the two materials.
> Ask the class for a prediction before switching materials.

## [quiz] Light enters water from air at 45°. Which angle is smaller?
The angle of refraction
The angle of incidence
The two angles are equal
```

Select **Present**. On the second slide, move the slider and switch between water and glass. For a quiz, write the correct option first. The player reorders the choices. See the [full lesson](../skills/lino-slides/examples/light.md) and [quarterly review with charts](../skills/lino-slides/examples/report.md) for longer examples in Chinese.

Back in the editor, try switching themes, changing a list to numbered steps or uploading a PNG or JPEG. You can replace a picture on an image slide and lock finished slides.

![Slide navigator on the left, preview and notes in the middle, and layout and text controls on the right](../assets/editor.png)

<a name="export"></a>

## 02　Choose an export

| Goal | Format | What you get |
| --- | --- | --- |
| Revise with a colleague | PPTX | Editable text, native bar charts and speaker notes. The optics diagram is static. |
| Present live | HTML with notes | A single offline file with an interactive diagram and quiz feedback. |
| Share with students | Student PPTX or HTML | No speaker notes or answer markers. Check the visible text for clues before sharing. |
| Print or share one slide | PDF or PNG | Save a PDF through the print dialog or export the current slide as a PNG. |
| Keep writing | Markdown | Slide titles, body text and notes. Save images in the project JSON. |

**Keep a copy of the project JSON.** It stores images, slide locks, notes and quiz keys. Keep it with your teaching materials and send students the student export. Existing PPTX files cannot be imported. Changes made in PowerPoint stay in PowerPoint.

**Optional AI features.** Open [Set up API](https://slides.quizwink.com/?lang=en#api), choose a provider and enter your model ID and key. Custom providers accept an OpenAI-compatible base URL or a full `/chat/completions` endpoint and must allow browser cross-origin requests. Save, select **AI writer**, enter a topic and choose **Create slides**. Single-slide rewrites use the same settings. Only generation and rewrite requests send content. Reloading the page clears the settings.

Choose Auto or 10, 20, 24, 25, 30, 40, 50 or 100 slides. For a target of 20 or more, the AI plans an outline and writes up to 10 slides per batch. A 100-slide deck takes 11 requests to your provider. Each batch resends the source material and may incur charges. If the model returns an unexpected format or slide count, the original draft is preserved.

<a name="skill"></a>

## 03　Create slides with an AI assistant

Send these prompts in order to an assistant that can install Skills, access GitHub and run Node.js. The assistant writes the slides. Local scripts render the files without a separate model key. [Read the Skill instructions](../skills/lino-slides/SKILL.md).

### Installation prompt

```text
Install the Lino PPT Skill (lino-slides) for this assistant.
https://github.com/taorobotics/lino-slides/tree/main/skills/lino-slides
Preserve local edits. Follow SKILL.md to set up dependencies.
Render a bundled example to PPTX and interactive HTML. Verify the files and report the result.
```

### Try it

```text
Use Lino PPT to prepare a five-minute lesson on light refraction for eighth graders.
Begin with a straw in a glass of water. Add an experiment that switches between water and glass.
Finish with one multiple-choice question. Write speaker notes for every slide and check the layout.
Deliver editable PPTX, offline interactive HTML and the project JSON.
```

<a name="develop"></a>

## 04　Local development

Use Node.js 22.12 or later with npm. The website and the Skill have separate lockfiles. From the repository root, run the following commands.

```sh
npm ci
npm ci --prefix skills/lino-slides
npm run dev
```

Open the local URL printed by Vite. In a second terminal, run the tests and build the static site in `dist/`.

```sh
npm test
npm run build
```

After building the site, run the browser tests with Python 3.10+ and an installed copy of Chrome. The tests start a temporary local server and cover import, editing, menus in four languages, offline presentations and export. All AI calls use a local mock.

```sh
python -m pip install playwright==1.63.0
python tools/check_web.py
```

<a name="license"></a>

## 05　License and credits

Original code and illustrations use the [MIT license](../LICENSE). [Manrope](../public/fonts/OFL-Manrope.txt) and [Noto Sans](../public/fonts/OFL-NotoSansSC.txt) use SIL OFL 1.1. PowerPoint export uses [PptxGenJS](https://github.com/gitbrent/PptxGenJS). Interface icons come from [Lucide](https://lucide.dev/).
