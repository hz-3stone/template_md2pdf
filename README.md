# template_md2pdf

Markdownで書いた文章を、PDFに変換するためのテンプレートです。
`npm run build` を実行すると、`dist/index.pdf` ができます。

[Astro](https://astro.build/) でMarkdownをHTMLにして、[astro-pdf](https://github.com/lameuler/astro-pdf) でそのHTMLをPDFにしています。見た目はGitHubのMarkdown表示（[github-markdown-css](https://github.com/sindresorhus/github-markdown-css)）と同じです。

## 必要なもの

- Node.js 22.23.4 以上（`package.json` の `engines` で指定）

## 使い方

### 1. 依存パッケージを入れる

```sh
npm install
```

### 2. 文章を書く

`src/pages/index.md` を編集します。

```md
---
layout: ../layouts/Layout.astro
title: HTML用ページタイトル
---

# 見出し

本文
```

- `layout` の行は消さないでください。消すと、PDFの見た目（GitHub風のスタイル）が付きません
- `title` は、HTMLの `<title>` に入ります。書かない場合は「デフォルトタイトル」になります

### 3. ブラウザで確認する（任意）

```sh
npm run dev
```

### 4. PDFを作る

```sh
npm run build
```

`dist/index.pdf` ができます。

## PDFを2つ以上作りたいとき

1. `src/pages/` に、新しいMarkdownファイルを追加します（例: `src/pages/manual.md`）
2. `astro.config.mjs` の `pages` に、HTMLとPDFの対応を1行追加します

```js
pdf({
  pages: {
    '/index.html': '/index.pdf',
    '/manual.html': '/manual.pdf', // 追加した行
  },
}),
```

3. `npm run build` を実行すると、`dist/manual.pdf` もできます

## ファイル構成

| ファイル | 役割 |
| --- | --- |
| `src/pages/index.md` | PDFにする文章 |
| `src/layouts/Layout.astro` | HTMLの枠組み。GitHub風のCSSを読み込む |
| `astro.config.mjs` | どのページをどのPDFにするかの設定 |

## コマンド一覧

| コマンド | 内容 |
| --- | --- |
| `npm install` | 依存パッケージを入れる |
| `npm run dev` | 確認用サーバーを起動する（`localhost:4321`） |
| `npm run build` | HTMLとPDFを `dist/` に出力する |
| `npm run preview` | ビルド後のHTMLを確認する |
