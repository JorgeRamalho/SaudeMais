import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, devices } from "@playwright/test";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const siteRoot = path.resolve(__dirname, "..");

const siteUrl = process.env.SAUDEMAIS_SITE_URL || "http://127.0.0.1:4173";
const sitePort = new URL(siteUrl).port || "4173";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: 1,
  timeout: 120_000,
  expect: { timeout: 30_000 },
  reporter: process.env.CI
    ? [["list"], ["github"]]
    : [["list"]],
  use: {
    ...devices["Desktop Chrome"],
    baseURL: siteUrl,
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },
  projects: [
    {
      name: "smoke",
      testMatch: /smoke-pages\.spec\.mjs$/,
    },
    {
      name: "integration",
      testMatch: /cadastro-login-happy\.spec\.mjs$/,
    },
  ],
  webServer: process.env.SKIP_E2E_WEB_SERVER
    ? undefined
    : {
        command: `npx --yes serve "${siteRoot}" -l ${sitePort}`,
        url: `${siteUrl.replace(/\/$/, "")}/html/index.html`,
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
      },
});