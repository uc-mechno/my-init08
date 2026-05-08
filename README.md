# my-init08

Markuplint を使用して、様々なマークアップ形式（HTML, Alpine.js, Astro, PHP）のコード品質を管理するためのスターターキットです。

## 特徴

- **マルチフォーマット対応**: HTML だけでなく、Alpine.js, Astro, PHP の構文解析に対応しています。
- **JS 形式の設定ファイル**: `markuplint.config.js`（ESM）で柔軟なルール設定が可能です。
- **スペースを含むパスへの対応**: `patch-package` を使用し、プロジェクトのパスにスペースが含まれる環境（例: `My Project/`）でも Markuplint が正常に動作するように修正されています。
- **CI 連携**: GitHub Actions 用の設定が含まれており、プルリクエスト時に自動でチェックが行われます。

## 技術スタック

- **リンター**: [Markuplint](https://markuplint.dev/) v4
- **HTML 仕様**: `@markuplint/html-spec`
- **パッチ管理**: `patch-package`
- **サポート形式**:
    - HTML (`.html`)
    - Alpine.js (専用 parser 使用)
    - Astro (`.astro`)
    - PHP (`.php`)

## プロジェクト構成

```
my-init08/
├── project/                # ソースコードディレクトリ
│   ├── alpine.html         # Alpine.js 構文を含む HTML
│   ├── index.html          # 標準 HTML
│   ├── index.astro         # Astro コンポーネント
│   └── index.php           # PHP テンプレート
├── patches/                # Markuplint への修正パッチ
├── markuplint.config.js    # Markuplint 設定（ESM）
├── package.json
└── README.md
```

## セットアップ

```bash
npm install
```

`npm install` 実行時に `patch-package` が自動的に走り、スペースパス対応のパッチが適用されます。

## npm スクリプト

| コマンド | 説明 |
|---|---|
| `npm run lint` | 全対象ファイルを Markuplint でチェック |
| `npm run lint:fix` | 自動修正可能な問題を修正 |
| `npm run lint:ci` | GitHub Actions 向け（エラーのみ出力） |

## 設定ファイルについて

`markuplint.config.js` を使用します（旧 `.markuplintrc` から移行済み）。ESM 形式（`export default`）で記述します。

### 主な設定内容

```js
export default {
  extends: ['markuplint:recommended'],   // 推奨ルールを適用
  parser: { /* 拡張子ごとのパーサー */ },
  rules: {
    'attr-value-quotes': { severity: 'error', value: 'double' }, // ダブルクォート強制
    'id-duplication': true,                                       // 重複 ID 禁止
  },
  nodeRules: [
    { selector: 'img', rules: { 'required-attr': ['src', 'alt'] } }, // img に src/alt 必須
  ],
  overrides: { /* ファイル単位のルール上書き */ },
};
```

### パーサー対応表

| ファイル | パーサー |
|---|---|
| `project/index.html` | （デフォルト） |
| `project/alpine.html` | `@markuplint/alpine-parser` |
| `project/index.astro` | `@markuplint/astro-parser` |
| `project/index.php` | `@markuplint/php-parser` |

## 修正パッチについて

本プロジェクトには `patches/@markuplint+file-resolver+4.18.1.patch` が含まれています。
これは、Node.js の ESM 環境において、ディレクトリパスにスペース（`%20`）が含まれている場合に設定ファイルが読み込めないという Markuplint v4 の既知の問題を解決するためのものです。
これにより、どのようなディレクトリ名でも安心して開発を始めることができます。
