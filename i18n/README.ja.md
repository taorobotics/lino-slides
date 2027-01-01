<p align="center">
  <a href="https://slides.quizwink.com/?lang=ja"><img src="../assets/cover.svg" width="1200" alt="Lino PPT · 編集できる PowerPoint とオフラインで使えるスライド"></a>
</p>

<p align="center"><a href="../README.md">简体中文</a> · <a href="../i18n/README.zh-Hant.md">繁體中文</a> · <a href="../i18n/README.en.md">English</a> · <strong>日本語</strong></p>

<p align="center">
  <a href="https://slides.quizwink.com/?lang=ja"><strong>スライドを作る</strong></a>　·　<a href="https://slides.quizwink.com/?lang=ja#skill">Skill を導入</a>　·　<a href="https://quizwink.com/?lang=ja">ツール集</a>
</p>

**Lino PPT** では、ひとつの原稿から 2 種類のスライドを作成できます。同僚と原稿を練るときは、PowerPoint で文字やグラフを修正できる PPTX が便利です。授業には HTML を持っていきましょう。ネットにつながらない教室でも光の入射角を変えたり、クイズに答えたりできます。

<h3 align="center"><img src="../assets/sponsors/rule-left.svg" width="58" alt="">&ensp;スポンサー&ensp;<img src="../assets/sponsors/rule-right.svg" width="58" alt=""></h3>

<p align="center">
  <a href="https://linoroute.com/"><img src="../assets/sponsors/ja/linoroute-api.svg" width="49%" alt="LinoRoute · AI API ゲートウェイの接続方法"></a>
  <a href="https://shop.linoroute.com/"><img src="../assets/sponsors/ja/linoroute-shop.svg" width="49%" alt="LinoRoute · AI サブスク代行のプラン"></a>
</p>

### 目次

[**01　最初のスライドを作る**](#start)<br>
[**02　用途に合わせて書き出す**](#export)<br>
[**03　AI アシスタントに作成を頼む**](#skill)<br>
[**04　ローカル開発**](#develop)<br>
[**05　ライセンスとクレジット**](#license)

<a name="start"></a>

## 01　最初のスライドを作る

[トップページ](https://slides.quizwink.com/?lang=ja)で「自動整形」を選び、下の原稿を貼り付けて「作成」を押します。ログインも API キーも不要です。Markdown、テキスト、DOCX、Lino PPT のプロジェクト JSON も読み込めます。DOCX からは段落のテキストを抽出し、一部の見出しスタイルを認識します。

[![原稿の入力欄、ファイルの読み込み、作例を備えた Lino PPT のトップページ](../assets/home.png)](https://slides.quizwink.com/?lang=ja)

[作例集](https://slides.quizwink.com/?lang=ja#examples)では用途別に **19 件、計 574 枚** のスライドを選べます。全ページに発表者ノートが付いています。まずは 25 枚の個人業務報告をお試しください。100 枚の経営分析では、編集画面上部のページ番号に `91` と入力して Enter を押すと、決議事項の概要に移動できます。

<details>
<summary>19 件の作例の枚数・テーマ・Markdown 原稿を見る</summary>

| 分類 | 作例 | 枚数 | テーマ |
| --- | --- | ---: | --- |
| 年末・計画 | [年次報告](../skills/lino-slides/examples/annual.md) | 30 | ガーネット |
| 年末・計画 | [個人業務報告](../skills/lino-slides/examples/appraisal.md) | 25 | 藤色 |
| 年末・計画 | [社内表彰式](../skills/lino-slides/examples/gala.md) | 30 | シャンパン |
| 年末・計画 | [年度計画](../skills/lino-slides/examples/plan.md) | 25 | 朝焼け |
| ビジネス | [会社紹介](../skills/lino-slides/examples/company.md) | 24 | スチール |
| ビジネス | [加盟案内](../skills/lino-slides/examples/franchise.md) | 30 | 抹茶 |
| ビジネス | [資金調達計画](../skills/lino-slides/examples/funding.md) | 25 | オーロラ |
| ビジネス | [入札提案書](../skills/lino-slides/examples/tender.md) | 50 | 青写真 |
| ビジネス | [事業提案](../skills/lino-slides/examples/pitch.md) | 20 | ミッドナイト |
| 業績分析 | [営業実績の分析](../skills/lino-slides/examples/sales.md) | 25 | ベリー |
| 業績分析 | [経営分析](../skills/lino-slides/examples/operations.md) | 100 | 翡翠 |
| 業績分析 | [調査報告](../skills/lino-slides/examples/research.md) | 20 | アトラス |
| 業績分析 | [四半期報告](../skills/lino-slides/examples/report.md) | 20 | ミント |
| ブランド・製品 | [製品カタログ](../skills/lino-slides/examples/catalog.md) | 30 | ブロンズ |
| ブランド・製品 | [新製品発表](../skills/lino-slides/examples/launch.md) | 20 | アンバー |
| ブランド・製品 | [製品紹介](../skills/lino-slides/examples/intro.md) | 20 | レモン |
| 研修・教育 | [新入社員研修](../skills/lino-slides/examples/onboarding.md) | 40 | 向日葵 |
| 研修・教育 | [卒業研究発表](../skills/lino-slides/examples/defense.md) | 20 | ボルドー |
| 研修・教育 | [授業](../skills/lino-slides/examples/light.md) | 20 | スペクトル |

表のリンクは簡体字中国語の原稿です。ウェブ版では 4 言語を選べます。ビジネス事例や研究発表の模擬データは実際の資料に差し替えてください。ウェブ版の表紙イラストを保存するにはプロジェクト JSON をダウンロードします。

</details>

`#` は表紙、`##` は新しいスライド、`>` は発表者ノートです。まずは次の 3 枚の教材を試してみましょう。

```markdown
# 光の屈折
水に入れたストローが曲がって見えるのはなぜ？

## [optics] 水をガラスに変えると？
入射角を 45° に固定し、屈折角を比べよう。
> 切り替える前に、生徒に結果を予想してもらう。

## [quiz] 光が空気から水に入射角 45° で入るとき、小さいのはどちら？
屈折角
入射角
どちらも同じ
```

「再生」を押し、2 枚目でスライダーを動かして、水とガラスを切り替えます。クイズの正解は原稿の最初の選択肢に書きます。表示時に選択肢の順序が変わります。中国語の作例として、[授業案](../skills/lino-slides/examples/light.md)と[グラフ付きの四半期報告](../skills/lino-slides/examples/report.md)もあります。

編集画面でテーマを変えたり、箇条書きを手順に変えたりしてみましょう。PNG と JPEG の追加や差し替えができ、完成したページはロックできます。

![左側でページを選び、中央にプレビューとノート、右側にレイアウトと本文を表示する編集画面](../assets/editor.png)

<a name="export"></a>

## 02　用途に合わせて書き出す

| 目的 | 形式 | 内容 |
| --- | --- | --- |
| 同僚と修正する | PPTX | 編集可能なテキスト、棒グラフ、発表者ノート。屈折の図は静止画です。 |
| 教室で使う | ノート付き HTML | ひとつのファイルでオフライン再生。実験の操作とクイズの正誤判定に対応します。 |
| 生徒に配る | 生徒用 PPTX または HTML | 発表者ノートと正解の印を除きます。配布前に本文に答えが残っていないか確認してください。 |
| 印刷や画像の共有 | PDF または PNG | 印刷ダイアログから PDF を保存するか、現在のページを PNG として書き出します。 |
| 原稿を推敲する | Markdown | タイトル、本文、ノートを保存します。画像はプロジェクト JSON に保存してください。 |

**プロジェクト JSON も保存してください。** 画像、ページのロック状態、ノート、クイズの正解を含むため、再編集用に手元に保管します。既存の PPTX は読み込めません。PowerPoint での変更はプロジェクトに反映されません。

**AI の利用は任意です。** 右上の [API 設定](https://slides.quizwink.com/?lang=ja#api)でサービスを選び、モデル ID とキーを設定します。カスタムでは OpenAI 互換のベース URL または `/chat/completions` を含む URL が使えます。接続先はブラウザからのクロスオリジンリクエストを許可する必要があります。保存後に「AI 生成」を選択し、テーマを入力して「作成」を押します。1 枚の書き換えにも同じ設定を使います。内容を送信するのは生成・書き換え時のみです。再読み込みで設定は消去されます。

AI 生成では自動または 10・20・24・25・30・40・50・100 枚を指定できます。20 枚以上を指定すると、構成を作成してから最大 10 枚ずつ生成します。100 枚では合計 11 回のリクエストとなり、各回で同じサービスに原稿が送信され、利用料がかかる場合があります。枚数や形式に問題があれば、元の下書きを保持します。

<a name="skill"></a>

## 03　AI アシスタントに作成を頼む

Skill を導入でき、GitHub にアクセスして Node.js を実行できる AI アシスタントに、以下のプロンプトを順番に送ります。原稿はアシスタントが作成し、ファイルはローカルで生成します。別途モデルの API キーを用意する必要はありません。[Skill の仕様](../skills/lino-slides/SKILL.md)

### 導入用プロンプト

```text
この AI アシスタントに Lino PPT スキル（lino-slides）を導入してください。
https://github.com/taorobotics/lino-slides/tree/main/skills/lino-slides
既存の変更を保ち、SKILL.md に従って依存関係を設定してください。
付属の作例から PPTX とインタラクティブな HTML を生成し、ファイルを検証して結果を教えてください。
```

### お試しプロンプト

```text
Lino PPT で中学生向けに「光の屈折」を 5 分で説明する教材を作ってください。
水に入れたストローの話から始め、水とガラスを切り替える実験を入れ、最後に選択問題を 1 問出します。
各ページに発表者ノートを書き、レイアウトを確認してください。
編集可能な PPTX、オフラインで操作できる HTML、プロジェクト JSON を納品してください。
```

<a name="develop"></a>

## 04　ローカル開発

Node.js 22.12 以降と npm を使用します。サイトと Skill にはそれぞれロックファイルがあります。リポジトリのルートで実行してください。

```sh
npm ci
npm ci --prefix skills/lino-slides
npm run dev
```

ターミナルに表示されたローカル URL を開きます。別のターミナルでテストと本番ビルドを実行すると、静的ファイルが `dist/` に出力されます。

```sh
npm test
npm run build
```

ビルド後に Python 3.10 以降とインストール済みの Chrome でブラウザテストを実行できます。一時的なローカルサーバーでインポート、編集、4 言語のメニュー、オフライン再生、エクスポートを確認します。AI の呼び出しにはローカルのモックを使います。

```sh
python -m pip install playwright==1.63.0
python tools/check_web.py
```

<a name="license"></a>

## 05　ライセンスとクレジット

独自のコードとイラストには [MIT ライセンス](../LICENSE) が適用されます。[Manrope](../public/fonts/OFL-Manrope.txt) と [Noto Sans](../public/fonts/OFL-NotoSansSC.txt) は SIL OFL 1.1 に基づきます。PowerPoint の出力には [PptxGenJS](https://github.com/gitbrent/PptxGenJS)、画面のアイコンには [Lucide](https://lucide.dev/) を使用しています。
