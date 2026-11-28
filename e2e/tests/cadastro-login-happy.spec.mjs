import { test, expect } from "@playwright/test";
import { fillCadastroForm } from "../lib/cadastro-form.mjs";
import { isPlatformApiHealthy } from "../lib/api-health.mjs";
import { buildTestUser } from "../lib/test-user.mjs";

const API_BASE = (process.env.SAUDEMAIS_API_URL || "http://localhost:3000").replace(/\/$/, "");

let skipIntegration = false;
let skipReason = "";

test.describe("Integração — cadastro + login (Platform API)", () => {
  test.beforeAll(async () => {
    const healthy = await isPlatformApiHealthy(API_BASE);
    if (!healthy) {
      skipReason =
        "Platform API indisponível. Em dev: `cd platform-api && npm run dev`. Em CI: job integration-api.";
      if (process.env.CI) throw new Error(skipReason);
      skipIntegration = true;
    }
  });

  test.beforeEach(async ({}, testInfo) => {
    if (skipIntegration) testInfo.skip(skipReason);
  });

  test("cadastro com senha, portal e novo login", async ({ page }) => {
    const user = buildTestUser();

    await page.addInitScript((api) => {
      window.SAUDEMAIS_API_BASE = api;
    }, API_BASE);

    await page.goto("/html/index.html#cadastro");

    await fillCadastroForm(page, user);

    const leadResponse = page.waitForResponse(
      (response) =>
        response.url().includes("/api/v1/leads") && response.request().method() === "POST",
      { timeout: 60_000 },
    );

    await page.getByRole("button", { name: "Enviar cadastro" }).click();

    const response = await leadResponse;
    expect(response.status()).toBe(201);

    const body = await response.json();
    expect(body.token).toBeTruthy();
    expect(body.id).toBeTruthy();

    await page.waitForURL(/area-cliente\.html/, { timeout: 60_000 });
    await expect(page.locator("#painelConteudo")).toBeVisible({ timeout: 60_000 });
    await expect(page.locator("#painelEmail")).toHaveText(user.email);

    await page.locator("#painelSair").click();
    await page.waitForURL(/index\.html/, { timeout: 30_000 });
    await expect(page.locator("#formEntrar")).toBeVisible();

    await page.locator("#loginEmail").fill(user.email);
    await page.locator("#loginSenha").fill(user.password);

    const signinResponse = page.waitForResponse(
      (res) =>
        res.url().includes("/api/v1/auth/signin") && res.request().method() === "POST",
      { timeout: 30_000 },
    );

    await page.locator("#formEntrar button[type='submit']").click();

    const loginRes = await signinResponse;
    expect(loginRes.ok()).toBeTruthy();

    await page.waitForURL(/area-cliente\.html/, { timeout: 60_000 });
    await expect(page.locator("#painelConteudo")).toBeVisible({ timeout: 60_000 });
    await expect(page.locator("#painelEmail")).toHaveText(user.email);
  });
});