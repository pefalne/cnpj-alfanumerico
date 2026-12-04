import { analisar, formatar, gerar, PESOS1, PESOS2 } from './cnpj.js';

const $ = (s) => document.querySelector(s);
const campo = $('#cnpj');
const resultado = $('#resultado');
const conta = $('#conta');
const tabelas = $('#tabelas');
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function tabela(titulo, passo, pesos) {
  const cel = (f) => passo.linhas.map((l) => f(l)).join('');
  return `<div class="tabela-dv"><h3>${titulo}</h3><div class="rolagem"><table>
    <tr><th scope="row">caractere</th>${cel((l) => `<td class="${/[A-Z]/.test(l.caractere) ? 'letra' : ''}">${esc(l.caractere)}</td>`)}</tr>
    <tr><th scope="row">valor</th>${cel((l) => `<td>${l.valor}</td>`)}</tr>
    <tr><th scope="row">× peso</th>${pesos.map((p) => `<td>${p}</td>`).join('')}</tr>
    <tr><th scope="row">produto</th>${cel((l) => `<td>${l.produto}</td>`)}</tr>
  </table></div>
  <p class="fim">soma ${passo.soma} · ${passo.soma} ÷ 11 deixa resto ${passo.resto} · dígito = ${passo.resto < 2 ? '0' : `11 − ${passo.resto}`} = <b>${passo.dv}</b></p></div>`;
}

function atualizar() {
  const v = campo.value;
  if (!v.trim()) { resultado.innerHTML = ''; conta.hidden = true; return; }
  const r = analisar(v);
  const tag = r.alfanumerico ? '<span class="tag">alfanumérico</span>' : (r.base ? '<span class="tag">só números</span>' : '');
  resultado.innerHTML = r.valido
    ? `<div class="caixa ok"><span class="icone" aria-hidden="true">✓</span><div><strong>CNPJ válido ${tag}</strong><span class="detalhe">${esc(r.formatado)}</span></div></div>`
    : `<div class="caixa erro"><span class="icone" aria-hidden="true">!</span><div><strong>Não é válido ${tag}</strong><span class="detalhe">${esc(r.motivo)}</span></div></div>`;
  if (r.passos) {
    tabelas.innerHTML = tabela('1º dígito verificador (12 caracteres)', r.passos[0], PESOS1) + tabela('2º dígito verificador (12 caracteres + 1º dígito)', r.passos[1], PESOS2);
    conta.hidden = false;
  } else {
    conta.hidden = true;
  }
}

campo.addEventListener('input', atualizar);
$('#exemplo').addEventListener('click', () => { campo.value = '12.ABC.345/01DE-35'; atualizar(); conta.open = true; campo.focus(); });

const gerado = $('#gerado');
const mascara = $('#mascara');
let atual = '';
const mostrar = () => { gerado.textContent = mascara.checked ? formatar(atual) : atual; };
const novo = () => {
  const rnd = () => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32;
  atual = gerar(rnd);
  mostrar();
};
$('#gerar').addEventListener('click', novo);
mascara.addEventListener('change', mostrar);
$('#copiar').addEventListener('click', async (e) => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText(gerado.textContent); b.textContent = 'Copiado'; }
  catch { b.textContent = 'Selecione e copie'; }
  setTimeout(() => { b.textContent = 'Copiar'; }, 1600);
});
novo();

const q = new URLSearchParams(location.search).get('cnpj');
if (q) { campo.value = q; atualizar(); }
