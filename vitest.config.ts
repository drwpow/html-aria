import { playwright } from '@vitest/browser-playwright';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    projects: [
      {
        test: {
          environment: 'node',
          include: ['./test/node/**/*.test.ts'],
          name: 'node',
        },
      },
      {
        test: {
          environment: 'jsdom',
          exclude: ['./test/dom/get-acc-name.test.ts'], // this doesn’t have full browser APIs
          include: ['./test/dom/**/*.test.ts'],
          name: 'jsdom',
        },
      },
      {
        test: {
          environment: 'happy-dom',
          exclude: ['./test/dom/get-acc-name.test.ts'], // this doesn’t have full browser APIs
          include: ['./test/dom/**/*.test.ts'],
          name: 'happy-dom',
        },
      },
      {
        test: {
          browser: {
            enabled: true,
            instances: [{ browser: 'chromium' }],
            provider: playwright(),
          },
          include: ['./test/dom/**/*.test.ts'],
          name: 'browser',
        },
      },
    ],
  },
});
