import { randomInt } from "node:crypto";
import { buildValidCpf, formatCpf } from "./cpf.mjs";

const PLANOS = ["Empresarial", "Bronze", "Prata", "Ouro", "Diamante", "Platinum"];

/**
 * Usuário único para testes de integração (Platform API).
 * @returns {object}
 */
export function buildTestUser() {
  const suffix = `${Date.now()}-${randomInt(1000, 9999)}`;
  const nine = String(randomInt(100_000_000, 999_999_999));
  const cpf = buildValidCpf(nine);

  return {
    nome: `E2E Playwright ${suffix}`,
    cpf: formatCpf(cpf),
    cpfRaw: cpf,
    rg: "12.345.678-9",
    nascimento: "15/01/1990",
    plano: PLANOS[randomInt(0, PLANOS.length)],
    email: `e2e-${suffix}@example.test`,
    telefone: "11987654321",
    password: "SenhaE2e123!",
    cep: "01310-100",
    rua: "Avenida Paulista",
    numero: "1000",
    complemento: "E2E",
    bairro: "Bela Vista",
    cidade: "São Paulo",
    estado: "SP",
    observacoes: `Teste integração ${suffix}`,
  };
}