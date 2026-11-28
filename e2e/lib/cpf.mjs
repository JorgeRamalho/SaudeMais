/**
 * Gera CPF válido (11 dígitos) a partir de 9 dígitos base.
 * @param {string} nineDigits
 * @returns {string}
 */
export function buildValidCpf(nineDigits) {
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
 * @param {string} cpf — 11 dígitos
 * @returns {string}
 */
export function formatCpf(cpf) {
  return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
}