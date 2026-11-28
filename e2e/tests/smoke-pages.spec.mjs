import { test, expect } from "@playwright/test";

const PUBLIC_PAGES = [
  { path: "/html/index.html", title: /Saúde Mais/, sectionId: "cadastro" },
  { path: "/html/privacidade.html", title: /Privacidade/, sectionId: null },
];

test.describe("Smoke — páginas estáticas", () => {
  for (const pageDef of PUBLIC_PAGES) {
    test(`${pageDef.path} carrega (HTTP 200)`, async ({ page }) => {
      const response = await page.goto(pageDef.path, { waitUntil: "domcontentloaded" });
      expect(response?.status()).toBe(200);
      await expect(page).toHaveTitle(pageDef.title);
      if (pageDef.sectionId) {
        await expect(page.locator(`#${pageDef.sectionId}`)).toBeVisible();
      }
    });
  }

  test("home — carrossel e formulário de cadastro presentes", async ({ page }) => {
    await page.goto("/html/index.html");
    await expect(page.locator("#heroCarousel")).toBeVisible();
    await expect(page.locator("#formCadastro")).toBeVisible();
    const slideCount = await page.locator(".hero-slide").count();
    expect(slideCount).toBeGreaterThanOrEqual(1);
  });

  test("área do cliente sem token exibe aviso", async ({ page }) => {
    await page.goto("/html/area-cliente.html");
    await expect(page.locator("#painelAviso")).toContainText(/Entre pelo site/i);
    await expect(page.locator("#painelConteudo")).toBeHidden();
  });
});