import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: "node",
          include: ["./test/node/**/*.test.ts"],
          environment: "node",
        },
      },
      {
        test: {
          name: "jsdom",
          include: ["./test/dom/**/*.test.ts"],
          exclude: ["./test/dom/get-acc-name.test.ts"], // this doesn’t have full browser APIs
          environment: "jsdom",
        },
      },
      {
        test: {
          name: "happy-dom",
          include: ["./test/dom/**/*.test.ts"],
          exclude: ["./test/dom/get-acc-name.test.ts"], // this doesn’t have full browser APIs
          environment: "happy-dom",
        },
      },
      {
        test: {
          name: "browser",
          include: ["./test/dom/**/*.test.ts"],
          browser: {
            provider: playwright(),
            enabled: true,
            instances: [{ browser: "chromium" }],
          },
        },
      },
    ],
  },
});
