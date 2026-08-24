import { chromium } from "playwright";
import { execSync } from "node:child_process";

const BASE_URL = process.env.SAUDEMAIS_URL || "http://localhost:5501/html/#cadastro";
const TOTAL_USERS = Number(process.env.TOTAL_USERS) || 50;
const CONCURRENCY = Number(process.env.CONCURRENCY) || 50;
const EMAIL_PREFIX = "usuario-paralelo-";
const EMAIL_DOMAIN = "@email.com";

const DB_CONTAINER = process.env.DB_CONTAINER || "filhao-db";
const DB_USER = process.env.DB_USER || "filhao";
const DB_NAME = process.env.DB_NAME || "filhao_projetos";
const DB_SCHEMA = process.env.DB_SCHEMA || "saudemais";

const PLANOS = ["Empresarial", "Bronze", "Prata", "Ouro", "Diamante", "Platinum"];

/**
 * Calcula os dígitos verificadores de um CPF a partir de 9 dígitos base.
 * @param {string} nineDigits - Nove primeiros dígitos do CPF.
 * @returns {string} CPF completo com 11 dígitos.
 */
function buildValidCpf(nineDigits) {
  const calcDigit = (digits, factor) => {
    let sum = 0;
    for (let i = 0; i < digits.length; i += 1) {
      sum += Number(digits[i]) * (factor - i);
    }
    const rest = (sum * 10) % 11;
    return rest === 10 ? 0 : rest;
  };

  const d1 = calcDigit(nineDigits, 10);
  const d2 = calcDigit(`${nineDigits}${d1}`, 11);
  return `${nineDigits}${d1}${d2}`;
}

/**
 * Formata um CPF de 11 dígitos para o padrão com máscara.
 * @param {string} cpf - CPF sem formatação.
 * @returns {string} CPF formatado (000.000.000-00).
 */
function formatCpf(cpf) {
  return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
}

/**
 * Monta os dados de um usuário de teste com identificadores únicos.
 * @param {number} index - Índice sequencial do usuário (1 a N).
 * @returns {object} Dados do formulário de cadastro.
 */
function buildUserData(index) {
  const baseNine = String(100_000_000 + index * 17_371).padStart(9, "0").slice(-9);
  const cpf = buildValidCpf(baseNine);
  const plano = PLANOS[(index - 1) % PLANOS.length];

  return {
    nome: `Usuario Paralelo ${String(index).padStart(2, "0")}`,
    cpf: formatCpf(cpf),
    cpfRaw: cpf,
    rg: `${String(index).padStart(2, "0")}.345.678-9`,
    nascimento: "1990-01-15",
    plano,
    email: `${EMAIL_PREFIX}${String(index).padStart(2, "0")}${EMAIL_DOMAIN}`,
    telefone: `119${String(8_000_000 + index).slice(-8)}`,
    cep: "01310-100",
    rua: "Avenida Paulista",
    numero: String(100 + index),
    complemento: `Sala ${index}`,
    bairro: "Bela Vista",
    cidade: "São Paulo",
    estado: "SP",
    observacoes: `Cadastro paralelo headless #${index}`,
  };
}

/**
 * Executa uma query SQL no PostgreSQL via container Docker.
 * @param {string} sql - Comando SQL a executar.
 * @returns {string} Saída do psql.
 */
function queryDatabase(sql) {
  const fullSql = sql.replace(/\bcadastros\b/g, `${DB_SCHEMA}.cadastros`);
  const escaped = fullSql.replace(/"/g, '\\"');
  const output = execSync(
    `docker exec ${DB_CONTAINER} psql -U ${DB_USER} -d ${DB_NAME} -t -A -c "${escaped}"`,
    { encoding: "utf8" }
  ).trim();

  const lines = output.split("\n").map((line) => line.trim()).filter(Boolean);
  return lines.at(-1) ?? "";
}

/**
 * Verifica se API e banco estão disponíveis antes do teste.
 */
function assertServicesReady() {
  try {
    execSync(`docker inspect -f "{{.State.Running}}" ${DB_CONTAINER}`, {
      encoding: "utf8",
      stdio: ["pipe", "pipe", "pipe"],
    });
  } catch {
    throw new Error(
      `Container ${DB_CONTAINER} não está em execução. Execute: npm run db:up (na pasta Saudemais)`
    );
  }

  queryDatabase("SELECT 1");
}

/**
 * Preenche e envia o formulário de cadastro em uma página Playwright.
 * @param {import('playwright').Page} page - Página do navegador.
 * @param {object} user - Dados do usuário de teste.
 * @returns {Promise<{ ok: boolean, status: number, email: string, protocolo?: string, error?: string }>}
 */
async function submitCadastro(page, user) {
  page.on("dialog", async (dialog) => {
    await dialog.dismiss();
  });

  await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });

  await page.getByRole("textbox", { name: "Nome completo *" }).fill(user.nome);
  await page.getByRole("textbox", { name: "CPF *" }).fill(user.cpf);
  await page.getByRole("textbox", { name: "RG" }).fill(user.rg);
  await page.getByRole("textbox", { name: "Data de nascimento *" }).fill(user.nascimento);
  await page.getByLabel("Plano desejado *").selectOption(user.plano);
  await page.getByRole("textbox", { name: "E-mail *" }).fill(user.email);
  await page.getByRole("textbox", { name: "Telefone / WhatsApp *" }).fill(user.telefone);
  await page.getByRole("textbox", { name: "CEP *" }).fill(user.cep);
  await page.getByRole("textbox", { name: "Rua / Avenida *" }).fill(user.rua);
  await page.getByRole("textbox", { name: "Número *" }).fill(user.numero);
  await page.getByRole("textbox", { name: "Complemento" }).fill(user.complemento);
  await page.getByRole("textbox", { name: "Bairro *" }).fill(user.bairro);
  await page.getByRole("textbox", { name: "Cidade *" }).fill(user.cidade);
  await page.getByLabel("UF *").selectOption(user.estado);
  await page.getByRole("textbox", { name: "Observações" }).fill(user.observacoes);
  await page.getByRole("checkbox", { name: /Política de Privacidade/i }).check();

  const responsePromise = page.waitForResponse(
    (response) =>
      response.url().includes("/api/cadastros") &&
      response.request().method() === "POST",
    { timeout: 90_000 }
  );

  await page.getByRole("button", { name: "Enviar cadastro" }).click();

  let response;
  try {
    response = await responsePromise;
  } catch (error) {
    const validationErrors = await page
      .locator(".form-error")
      .allTextContents()
      .then((items) => items.map((item) => item.trim()).filter(Boolean));

    return {
      ok: false,
      status: 0,
      email: user.email,
      error:
        validationErrors.length > 0
          ? validationErrors.join(" | ")
          : error instanceof Error
            ? error.message
            : String(error),
    };
  }

  const body = await response.json().catch(() => ({}));

  if (!response.ok()) {
    return {
      ok: false,
      status: response.status(),
      email: user.email,
      error: body.message || `HTTP ${response.status()}`,
    };
  }

  await page.getByText("Cadastro enviado com sucesso!").waitFor({ timeout: 15_000 });

  return {
    ok: true,
    status: response.status(),
    email: user.email,
    protocolo: body.protocolo,
  };
}

/**
 * Executa tarefas com limite de concorrência.
 * @param {number} concurrency - Máximo de tarefas simultâneas.
 * @param {Array} items - Itens a processar.
 * @param {(item: unknown, index: number) => Promise<unknown>} worker - Função de processamento.
 * @returns {Promise<unknown[]>} Resultados na ordem original.
 */
async function runWithConcurrency(concurrency, items, worker) {
  const results = new Array(items.length);
  let nextIndex = 0;

  async function runWorker() {
    while (nextIndex < items.length) {
      const current = nextIndex;
      nextIndex += 1;
      results[current] = await worker(items[current], current);
    }
  }

  const workers = Array.from(
    { length: Math.min(concurrency, items.length) },
    () => runWorker()
  );

  await Promise.all(workers);
  return results;
}

/**
 * Valida no banco os cadastros criados pelo teste paralelo.
 * @param {string[]} emails - E-mails esperados no banco.
 * @returns {object} Resultado da validação.
 */
function validateInDatabase(emails) {
  const emailList = emails.map((email) => `'${email.replace(/'/g, "''")}'`).join(", ");

  const foundCount = Number(
    queryDatabase(
      `SELECT COUNT(DISTINCT email) FROM cadastros WHERE email IN (${emailList});`
    )
  );

  const totalRows = Number(
    queryDatabase(`SELECT COUNT(*) FROM cadastros WHERE email IN (${emailList});`)
  );

  const lgpdCount = Number(
    queryDatabase(
      `SELECT COUNT(*) FROM cadastros WHERE email IN (${emailList}) AND lgpd_aceito = true;`
    )
  );

  const distinctCpf = Number(
    queryDatabase(
      `SELECT COUNT(DISTINCT cpf) FROM cadastros WHERE email IN (${emailList});`
    )
  );

  const sample = queryDatabase(
    `SELECT protocolo, nome, email, plano FROM cadastros WHERE email IN (${emailList}) ORDER BY email LIMIT 3;`
  );

  return { foundCount, totalRows, lgpdCount, distinctCpf, sample };
}

async function main() {
  assertServicesReady();

  const users = Array.from({ length: TOTAL_USERS }, (_, i) => buildUserData(i + 1));
  const emails = users.map((user) => user.email);

  console.log(`\nIniciando teste paralelo: ${TOTAL_USERS} cadastros (headless)`);
  console.log(`Concorrência: ${CONCURRENCY}`);
  console.log(`URL: ${BASE_URL}`);
  console.log(`Banco: ${DB_CONTAINER}/${DB_NAME} (schema ${DB_SCHEMA})\n`);

  const beforeCount = Number(
    queryDatabase(
      `SELECT COUNT(*) FROM cadastros WHERE email LIKE '${EMAIL_PREFIX}%${EMAIL_DOMAIN}';`
    )
  );

  const browser = await chromium.launch({ headless: true });
  const startedAt = Date.now();

  const results = await runWithConcurrency(CONCURRENCY, users, async (user) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    try {
      return await submitCadastro(page, user);
    } catch (error) {
      return {
        ok: false,
        status: 0,
        email: user.email,
        error: error instanceof Error ? error.message : String(error),
      };
    } finally {
      await context.close();
    }
  });

  await browser.close();

  const elapsedSec = ((Date.now() - startedAt) / 1000).toFixed(1);
  const successes = results.filter((result) => result.ok);
  const failures = results.filter((result) => !result.ok);

  console.log(`Tempo total: ${elapsedSec}s`);
  console.log(`Sucesso na UI/API: ${successes.length}/${TOTAL_USERS}`);
  console.log(`Falhas na UI/API: ${failures.length}`);

  if (failures.length > 0) {
    console.log("\nFalhas:");
    failures.slice(0, 10).forEach((failure) => {
      console.log(`  - ${failure.email}: ${failure.error} (status ${failure.status})`);
    });
    if (failures.length > 10) {
      console.log(`  ... e mais ${failures.length - 10} falha(s)`);
    }
  }

  const db = validateInDatabase(emails);
  const afterCount = Number(
    queryDatabase(
      `SELECT COUNT(*) FROM cadastros WHERE email LIKE '${EMAIL_PREFIX}%${EMAIL_DOMAIN}';`
    )
  );
  const insertedNow = afterCount - beforeCount;

  console.log("\nValidação no banco (PostgreSQL):");
  console.log(`  Registros antes do teste: ${beforeCount}`);
  console.log(`  Registros após o teste:  ${afterCount}`);
  console.log(`  Inseridos nesta execução:  ${insertedNow}`);
  console.log(`  Encontrados por e-mail:    ${db.foundCount}/${TOTAL_USERS} (linhas: ${db.totalRows})`);
  console.log(`  CPFs distintos:          ${db.distinctCpf}/${TOTAL_USERS}`);
  console.log(`  LGPD aceito:             ${db.lgpdCount}/${TOTAL_USERS}`);

  if (db.sample) {
    console.log("\nAmostra no banco:");
    db.sample.split("\n").forEach((line) => {
      if (line.trim()) console.log(`  ${line}`);
    });
  }

  const passed =
    successes.length === TOTAL_USERS &&
    db.foundCount === TOTAL_USERS &&
    db.distinctCpf === TOTAL_USERS &&
    db.lgpdCount === TOTAL_USERS &&
    insertedNow === TOTAL_USERS;

  console.log(`\nResultado final: ${passed ? "PASSOU" : "FALHOU"}\n`);
  process.exit(passed ? 0 : 1);
}

main().catch((error) => {
  console.error("Erro fatal no teste:", error.message || error);
  process.exit(1);
});
