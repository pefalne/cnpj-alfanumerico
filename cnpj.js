// Cálculo do CNPJ alfanumérico (Receita Federal, a partir de julho de 2026).
// Cada caractere das 12 primeiras posições vale (código ASCII - 48). Os 2 DVs continuam numéricos.
export const PESOS1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
export const PESOS2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
const ALFABETO = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export const valorChar = (c) => c.charCodeAt(0) - 48;

/** Tira pontos, barra, traço e espaço; mantém letras e põe em maiúsculo. */
export function normalizar(valor) {
  return String(valor ?? '').toUpperCase().replace(/[.\/\-\s]/g, '');
}

/** Conta de um dígito verificador, com cada passo (para mostrar na tela). */
export function passosDv(base, pesos) {
  const linhas = [...base].map((c, i) => ({ caractere: c, valor: valorChar(c), peso: pesos[i], produto: valorChar(c) * pesos[i] }));
  const soma = linhas.reduce((a, l) => a + l.produto, 0);
  const resto = soma % 11;
  return { linhas, soma, resto, dv: resto < 2 ? 0 : 11 - resto };
}

/** Analisa um CNPJ e devolve o que está errado, se houver. */
export function analisar(valor) {
  const bruto = String(valor ?? '');
  if (/[^0-9A-Za-z.\/\-\s]/.test(bruto)) return { valido: false, motivo: 'Tem caractere que não pode estar num CNPJ.' };
  const c = normalizar(bruto);
  if (c.length === 0) return { valido: false, motivo: 'Digite um CNPJ.' };
  if (c.length < 12) return { valido: false, motivo: `Faltam caracteres: tem ${c.length}, precisa de 14.`, cnpj: c };
  if (c.length > 14) return { valido: false, motivo: `Sobrou caractere: tem ${c.length}, precisa de 14.`, cnpj: c };
  const base = c.slice(0, 12);
  if (!/^[0-9A-Z]{12}$/.test(base)) return { valido: false, motivo: 'As 12 primeiras posições só aceitam letras e números.', cnpj: c };
  const p1 = passosDv(base, PESOS1);
  const p2 = passosDv(base + p1.dv, PESOS2);
  const esperado = `${p1.dv}${p2.dv}`;
  const resposta = { cnpj: c, base, esperado, passos: [p1, p2], alfanumerico: /[A-Z]/.test(base) };
  if (c.length === 12) return { ...resposta, valido: false, motivo: `Faltam os 2 dígitos verificadores. Pela conta, são ${esperado}.` };
  if (c.length === 13) return { ...resposta, valido: false, motivo: `Falta 1 caractere. Os dígitos verificadores seriam ${esperado}.` };
  const dvs = c.slice(12);
  if (!/^\d{2}$/.test(dvs)) return { ...resposta, valido: false, motivo: 'Os 2 últimos caracteres (dígitos verificadores) são sempre números.' };
  if (/^(.)\1{13}$/.test(c)) return { ...resposta, valido: false, motivo: 'Todos os caracteres iguais: não é um CNPJ válido.' };
  if (dvs !== esperado) return { ...resposta, valido: false, motivo: `Dígitos verificadores não conferem: veio ${dvs}, a conta dá ${esperado}.` };
  return { ...resposta, valido: true, formatado: formatar(c) };
}

export function formatar(c) {
  const n = normalizar(c);
  return n.length === 14 ? `${n.slice(0, 2)}.${n.slice(2, 5)}.${n.slice(5, 8)}/${n.slice(8, 12)}-${n.slice(12)}` : n;
}

/** Gera um CNPJ alfanumérico aleatório e válido, só para teste. */
export function gerar(aleatorio = Math.random, comLetras = true) {
  const fonte = comLetras ? ALFABETO : '0123456789';
  let base;
  do {
    base = Array.from({ length: 8 }, () => fonte[Math.floor(aleatorio() * fonte.length)]).join('') + '0001';
  } while (comLetras && !/[A-Z]/.test(base));
  const d1 = passosDv(base, PESOS1).dv;
  const d2 = passosDv(base + d1, PESOS2).dv;
  return base + d1 + d2;
}
