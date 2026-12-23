import { defineConfig } from 'oxfmt';

export default defineConfig({
  ignorePatterns: [
    '**/dist/**',
    '**/scripts/**/*.css',
    '**/scripts/**/*.html',
    '**/scripts/wpt/**',
  ],

  overrides: [
    {
      files: ['*.css', '*.md', '*.yml'],
      options: {
        singleQuote: false,
      },
    },
  ],

  semi: true,
  singleQuote: true,
  sortImports: {
    groups: ['builtin', 'external', 'parent', 'sibling', 'index', 'style', 'unknown'],
    newlinesBetween: false,
  },
  tabWidth: 2,
});
