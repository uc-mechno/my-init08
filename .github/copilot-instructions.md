# Copilot Instructions

## コマンド

```bash
npm install          # 依存関係のインストール（postinstall で patch-package が自動適用される）
npm run lint         # 全 HTML/Astro/PHP ファイルに markuplint を実行
npm run lint:fix     # 自動修正可能な問題を修正
npm run lint:ci      # CI 向け出力（GitHub Actions format、問題のみ表示）
```

単一ファイルをリントする場合:
```bash
npx markuplint project/index.html
```

## アーキテクチャ

HTML リンティングのテンプレートです。`project/` ディレクトリには複数のテンプレート構文に対応したサンプル HTML ファイルが含まれており、それぞれ適切なパーサーで markuplint によりチェックされます。

| ファイル | パーサー | 用途 |
|---|---|---|
| `project/index.html` | （デフォルト） | 通常の HTML |
| `project/alpine.html` | `@markuplint/alpine-parser` | Alpine.js |
| `project/index.astro` | `@markuplint/astro-parser` | Astro |
| `project/index.php` | `@markuplint/php-parser` | PHP |

パーサーの割り当ては `markuplint.config.js` で管理します。基本ルールは `markuplint:recommended` を使用し、`alpine.html` にはファイル単位の `overrides` で別パーサーを指定しています。

## 設定ファイル

`markuplint.config.js` を使用します（ESM 形式 `export default`）。主な設定内容:

- **extends**: `markuplint:recommended` で推奨ルールセットを適用
- **parser**: `.astro` / `.php` の拡張子ごとに専用パーサーを割り当て
- **rules**:
  - `attr-value-quotes`: 属性値をダブルクォートに統一（error）
  - `id-duplication`: 重複 ID を禁止
- **nodeRules**: `img` 要素には `src` / `alt` を必須化
- **overrides**: `alpine.html` に Alpine.js パーサー、`test.html` に外部ファイル向け除外設定

## パスにスペースが含まれる環境での注意

markuplint v4 には、プロジェクトパスにスペースが含まれる場合に JSON プリセットの読み込みが失敗するバグがあります（`%20` デコード漏れ）。このリポジトリでは `patch-package` を使って `@markuplint/file-resolver` にパッチを適用し修正しています。パッチは `patches/@markuplint+file-resolver+4.18.1.patch` にあり、`npm install` 時に自動適用されます。

## 規約

- 新しい HTML ファイルは `project/` に追加します。Alpine.js・Astro・PHP など特殊な構文を使う場合は、`markuplint.config.js` の `parser`（拡張子単位）または `overrides`（ファイル単位）にパーサーを追記してください。
- インデントは 2 スペース、改行は LF、文字コードは UTF-8（`.editorconfig` で統一）。
- Prettier（`.prettierrc`）が設定済み：シングルクォート、セミコロンあり、最大 100 文字、末尾カンマは `es5`。
