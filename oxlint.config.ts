import { defineConfig } from 'oxlint';

export default defineConfig({
  categories: {
    correctness: 'error',
    pedantic: 'error',
    perf: 'error',
    // restriction: 'off', // don’t enable restrictions category, half of these are conditional on unique cases
    style: 'error',
    suspicious: 'error',
  },

  ignorePatterns: [
    '**/dist/**',
    '**/scripts/**/*.css',
    '**/scripts/**/*.html',
    '**/scripts/wpt/**',
  ],

  options: {
    reportUnusedDisableDirectives: 'error',
  },

  overrides: [
    // test overrides
    {
      files: ['test/**', '*.test.*'],
      rules: {
        'no-console': 'off', // tests can print to console
      },
    },

    // script overrides
    {
      files: ['scripts/**'],
      rules: {
        'no-console': 'off', // scripts can print to console
        'no-implicit-globals': 'off', // good callout for libraries, overkill for scripts
      },
    },
  ],

  rules: {
    'capitalized-comments': 'off',
    'consistent-generic-constructors': 'off', // mostly noise
    'consistent-type-imports': [
      'error',
      { fixStyle: 'inline-type-imports', prefer: 'type-imports' },
    ],
    'default-param-last': 'off',
    'func-style': ['error', 'declaration'],
    'id-length': 'off',
    'init-declarations': 'off',
    'max-classes-per-file': 'off',
    'max-depth': 'off',
    'max-lines': 'off',
    'max-lines-per-function': 'off',
    'max-nested-callbacks': 'off',
    'max-nested-calls': 'off',
    'max-statements': 'off',
    'method-signature-style': 'off',
    'no-array-sort': 'off', // good Node support, but browser support isn’t there yet for our wide target range
    'no-console': 'error',
    'no-continue': 'off',
    'no-cycle': 'error',
    'no-empty': 'error',
    'no-empty-function': 'error',
    'no-empty-object-type': 'error',
    'no-eq-null': 'error',
    'no-explicit-any': 'warn',
    'no-implicit-coercion': 'off',
    'no-implicit-globals': 'error',
    'no-import-type-side-effects': 'error',
    'no-inline-comments': 'off',
    'no-invalid-void-type': 'off',
    'no-magic-numbers': 'off', // good idea in theory, hard to enforce in practice
    'no-namespace': 'error',
    'no-non-null-assertion': 'warn',
    'no-null': 'off', // good idea in theory, hard to enforce in practice
    'no-param-reassign': 'error',
    'no-require-imports': 'error',
    'no-shadow': 'error',
    'no-ternary': 'off',
    'no-underscore-dangle': 'off',
    'no-unused-expressions': 'off', // side effects are real
    'no-useless-undefined': 'off', // TS needs this
    'no-var': 'error',
    'no-warning-comments': 'off', // I will die before I stop this
    'one-var': 'off', // this is a stupid rule
    'prefer-destructuring': 'off', // TODO: enable when "let" bug is fixed
    'prefer-for-of': 'off',
    'prefer-named-capture-group': 'off',
    'prefer-number-coercion': 'off', // this produces incorrect behavior
    'prefer-query-selector': 'off', // no
    'prefer-set-has': 'off',
    'prefer-template': 'error',
    'require-unicode-regexp': 'off',
    'sort-imports': ['error', { ignoreCase: true, ignoreDeclarationSort: true }],
  },
});
