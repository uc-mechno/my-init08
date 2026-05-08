# GEMINI.md - プロジェクトコンテキスト

## プロジェクト概要
このプロジェクト（my-init08）は、**Markuplint** を使用して様々なマークアップ形式（HTML, Alpine.js, Astro, PHP）のコード品質を管理するための、堅牢なスターターキットです。
特に、プロジェクトパスにスペースが含まれる環境での Markuplint v4 の動作不良を `patch-package` で解決し、CI 環境（GitHub Actions）とも連携しています。

- **主要技術:** Node.js (ESM), Markuplint v4, patch-package.
- **サポート形式:** HTML, Alpine.js (専用 parser), Astro, PHP.

## ディレクトリ構造
- `project/`: メインのソースコードディレクトリ。
    - `alpine.html`: Alpine.js の構文を含む HTML ファイル。
    - `index.html`: 標準的な HTML ファイル。
    - `index.astro`: Astro コンポーネントファイル。
    - `index.php`: PHP テンプレートファイル。
- `patches/`: `@markuplint/file-resolver` に対する修正パッチ。
- `markuplint.config.js`: 各ファイル形式に対応した parser 設定と推奨ルール（ESM 形式）。
- `package.json`: lint スクリプト、依存関係、`patch-package` の設定。

## ビルドと実行

### コマンド
- **依存関係のインストール:**
  ```bash
  npm install        # patch-package により自動的にパッチが適用されます
  ```
- **リンティング:**
  ```bash
  npm run lint       # 全対象ファイルを markuplint でチェック
  npm run lint:fix   # 自動修正可能な問題を修正
  npm run lint:ci    # CI 向け出力（GitHub Actions 形式、問題のみ表示）
  ```

## 開発規約

### マークアップ品質と実行環境
- **パスのスペース対応:** `patch-package` を使用して `@markuplint/file-resolver` にパッチを適用しています。これにより、ディレクトリパスにスペースが含まれていても JSON プリセットが正しく読み込まれます。
- **設定ファイル:** `markuplint.config.js`（ESM `export default`）でルールとパーサーを管理します。
    - `extends: ['markuplint:recommended']`: 推奨ルールセットを適用。
    - `rules`: `attr-value-quotes`（ダブルクォート強制）、`id-duplication`（重複 ID 禁止）。
    - `nodeRules`: `img` 要素に `src`・`alt` を必須化。
- **Parser 設定:**
    - `.astro`: `@markuplint/astro-parser`
    - `.php`: `@markuplint/php-parser`
    - `project/alpine.html`: `@markuplint/alpine-parser`（`overrides` による指定）
- **外部ファイル除外:** `project/test.html` など外部から取得したファイルは `overrides` でルールを無効化しています。
- **CI 連携:** `.github/workflows/markuplint.yml` により、プルリクエストおよび main ブランチへのプッシュ時に自動的に `npm run lint:ci` が実行されます。

### エディタ設定
- **VS Code:** `.vscode/settings.json` に保存時の自動修正や Prettier の設定が含まれています。

## 今後の課題 (TODO)
- 各マークアップファイルの具体的な実装。
- 必要に応じたビルドツール（Vite など）の導入検討。
- プロジェクトで Prettier を厳密に管理する場合は `devDependencies` への追加を検討。
