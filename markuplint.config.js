/** @type {import('markuplint').Config} */
export default {
  // 推奨設定を拡張
  extends: ['markuplint:recommended'],

  // パーサー設定（ファイル拡張子ごと）
  parser: {
    '\\.astro$': '@markuplint/astro-parser',
    '\\.php$': '@markuplint/php-parser',
  },

  // ルールのカスタマイズ
  rules: {
    // 属性値はダブルクォートで統一
    'attr-value-quotes': {
      severity: 'error',
      value: 'double',
    },

    // 重複 ID を禁止
    'id-duplication': true,
  },

  // 要素単位のルール設定
  nodeRules: [
    {
      // img 要素には src と alt を必須とする
      selector: 'img',
      rules: {
        'required-attr': {
          severity: 'error',
          value: ['src', 'alt'],
        },
      },
    },
    {
      // script 要素の required-attr（defer 必須）を無効化
      selector: 'script',
      rules: {
        'required-attr': false,
      },
    },
  ],

  // ファイル単位のオーバーライド
  overrides: {
    'project/alpine.html': {
      // Alpine.js 構文を含む HTML には専用パーサーを使用
      parser: {
        '\\.html$': '@markuplint/alpine-parser',
      },
    },
  },
};
