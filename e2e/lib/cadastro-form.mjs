/**
 * Preenche o formulário `#formCadastro` na home.
 * @param {import('@playwright/test').Page} page
 * @param {ReturnType<import('./test-user.mjs').buildTestUser>} user
 */
export async function fillCadastroForm(page, user) {
  await page.getByRole("textbox", { name: "Nome completo *" }).fill(user.nome);
  await page.getByRole("textbox", { name: "CPF *" }).fill(user.cpf);
  await page.getByRole("textbox", { name: "RG" }).fill(user.rg);
  await page.getByRole("textbox", { name: "Data de nascimento *" }).fill(user.nascimento);
  await page.getByLabel("Plano desejado *").selectOption(user.plano);
  await page.getByRole("textbox", { name: "E-mail *" }).fill(user.email);
  await page.getByRole("textbox", { name: "Telefone / WhatsApp *" }).fill(user.telefone);
  await page.locator("#senha").fill(user.password);
  await page.locator("#confirmarSenha").fill(user.password);
  await page.getByRole("textbox", { name: "CEP *" }).fill(user.cep);
  await page.getByRole("textbox", { name: "Rua / Avenida *" }).fill(user.rua);
  await page.getByRole("textbox", { name: "Número *" }).fill(user.numero);
  await page.getByRole("textbox", { name: "Complemento" }).fill(user.complemento);
  await page.getByRole("textbox", { name: "Bairro *" }).fill(user.bairro);
  await page.getByRole("textbox", { name: "Cidade *" }).fill(user.cidade);
  await page.getByLabel("UF *").selectOption(user.estado);
  await page.getByRole("textbox", { name: "Observações" }).fill(user.observacoes);
  await page
    .getByRole("checkbox", { name: /Política de Privacidade/i })
    .check();
}