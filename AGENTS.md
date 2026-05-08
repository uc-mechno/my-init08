# Repository Guidelines

## プロジェクト構成とモジュール構造
このリポジトリは、ESM（`"type": "module"`）を利用した小規模なマルチテンプレート向けフロントエンドスターターです。`project/` 配下の各ファイルを markuplint で検証します。

- `project/index.html`: 通常の HTML エントリ。
- `project/alpine.html`: Alpine.js サンプル。
- `project/index.astro`: Astro エントリ。
- `project/index.php`: PHP エントリ。
- `markuplint.config.js`: ルール・パーサー・overrides 設定（ESM 形式）。
- `patches/@markuplint+file-resolver+4.18.1.patch`: markuplint のパス空白バグ修正パッチ。

新しい実行ファイルは `project/` に追加してください。特殊構文を使う場合は `markuplint.config.js` の `parser` または `overrides` に対応パーサー設定を追加します。

## ビルド・テスト・開発コマンド
まず依存関係をインストールします（`postinstall` で patch-package が自動適用されます）。

```bash
npm install
```

品質チェック:

- `npm run lint`: 全 HTML/Astro/PHP ファイルを lint。
- `npm run lint:fix`: 自動修正可能な問題を修正。
- `npm run lint:ci`: CI 向け出力で lint 実行。
- `npm run lint:html`: `project/**/*.{html,astro,php}` を markuplint で検証。

単一ファイル確認:

```bash
npx markuplint project/index.html
```

## 設定ファイルについて
`markuplint.config.js` を使用します（`.markuplintrc` から移行済み）。ESM 形式で `export default` を使います。

主な設定:
- `extends: ['markuplint:recommended']` で推奨ルールを適用。
- `parser`: 拡張子ごとに専用パーサーを割り当て（Astro, PHP）。
- `rules`: `attr-value-quotes`（ダブルクォート強制）、`id-duplication`（重複 ID 禁止）。
- `nodeRules`: `img` 要素に `src`・`alt` を必須化。
- `overrides`: Alpine.js ファイルへのパーサー設定、外部テストファイルの除外。

## コーディングスタイルと命名規則
- JavaScript では ESM の `import` / `export` を使用。
- `.editorconfig` に従い UTF-8 / LF / 2 スペースを維持。
- `.prettierrc` に従いシングルクォート・セミコロンあり・末尾カンマ（`es5`）・最大 100 文字。
- 変数・関数は `camelCase`、クラスは `PascalCase`。
- ファイル名は、フレームワーク要件がない限り小文字を使用。

## テスト方針
現時点では自動テストフレームワークは未導入です。最低品質ゲートは lint 実行です。

テスト導入時は、次のどちらか 1 つに統一してください。

- `project/__tests__/*.test.js`
- `project/**/*.spec.js`

あわせて `package.json` に `test` スクリプトを追加し、`README.md` に実行方法を追記してください。

## コミットとプルリクエスト方針
コミットメッセージは Conventional Commits を推奨します。

- `feat: add astro page layout`
- `fix: handle missing template variable`
- `chore: update lint config`

PR では目的・主要変更点・関連 Issue（`Closes #123`）を明記し、UI 変更時はスクリーンショットを添付してください。PR 作成前に `npm run lint` を実行してください。

## パスにスペースが含まれる環境での注意
markuplint v4 では、プロジェクトパスにスペースが含まれると JSON プリセット読み込みが失敗する既知問題があります。このリポジトリは `patch-package` で `@markuplint/file-resolver` にパッチを適用して回避しています。`npm install` 実行時に自動適用される前提で運用してください。
