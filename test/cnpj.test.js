import test from 'node:test';
import assert from 'node:assert/strict';
import { analisar, formatar, gerar, normalizar, passosDv, PESOS1 } from '../cnpj.js';

test('exemplo oficial da Receita', () => {
  const r = analisar('12.ABC.345/01DE-35');
  assert.equal(r.valido, true);
  assert.equal(r.alfanumerico, true);
  assert.equal(r.formatado, '12.ABC.345/01DE-35');
  assert.equal(analisar('12abc34501de35').valido, true);
});

test('CNPJ só com números continua valendo', () => {
  const r = analisar('11.222.333/0001-81');
  assert.equal(r.valido, true);
  assert.equal(r.alfanumerico, false);
});

test('explica o erro', () => {
  assert.match(analisar('12.ABC.345/01DE-36').motivo, /veio 36, a conta dá 35/);
  assert.match(analisar('12.ABC.345/01DE-3A').motivo, /sempre números/);
  assert.match(analisar('12ABC34501DE').motivo, /são 35/);
  assert.match(analisar('12ABC').motivo, /Faltam caracteres/);
  assert.match(analisar('12.ABC.345/01DE-35!').motivo, /caractere que não pode/);
  assert.match(analisar('00000000000000').motivo, /iguais/);
  assert.equal(analisar('').valido, false);
});

test('passos da conta batem com o DV', () => {
  const p = passosDv('12ABC34501DE', PESOS1);
  assert.equal(p.linhas[2].valor, 17); // 'A' = 65 - 48
  assert.equal(p.linhas.length, 12);
  assert.equal(p.dv, 3);
});

test('normaliza e formata', () => {
  assert.equal(normalizar(' 12.abc.345/01de-35 '), '12ABC34501DE35');
  assert.equal(formatar('12abc34501de35'), '12.ABC.345/01DE-35');
});

test('gerador sempre produz CNPJ válido', () => {
  for (let i = 0; i < 500; i++) {
    const c = gerar();
    assert.equal(analisar(c).valido, true, c);
    assert.match(c, /[A-Z]/);
  }
  assert.match(gerar(Math.random, false), /^\d{14}$/);
});
