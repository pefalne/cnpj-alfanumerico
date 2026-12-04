# cnpj-alfanumerico

[![CI](https://img.shields.io/github/actions/workflow/status/pefalne/cnpj-alfanumerico/ci.yml?branch=main&label=CI)](https://github.com/pefalne/cnpj-alfanumerico/actions/workflows/ci.yml)

Página para **validar, entender e testar o CNPJ alfanumérico**, que a Receita Federal emite a partir de julho de 2026.

**Abrir:** https://cnpj-alfanumerico-tau.vercel.app

- **Validar** com ou sem pontuação. Quando está errado, diz o motivo: dígito que não confere (e qual seria o certo), letra no lugar do dígito verificador, caractere faltando.
- **Ver a conta** do dígito verificador passo a passo: valor de cada caractere (ASCII − 48), peso, produto, soma e resto.
- **Gerar CNPJ de teste** aleatório e válido, para testar formulário, banco e integração.
- **Checklist** do que costuma quebrar: regex que apaga letra, coluna numérica, máscara do formulário, busca e integrações.

Dá para abrir já com um CNPJ no endereço: `?cnpj=12.ABC.345/01DE-35`.

![Página do CNPJ alfanumérico](docs/print.png)

## Como funciona

HTML, CSS e JavaScript puros, sem dependências e sem build. Publicado na Vercel. Tudo roda no navegador e nada é enviado para servidor.

O cálculo fica em [`cnpj.js`](cnpj.js) e tem testes:

```
npm test
```

Para usar a validação no seu código Node, veja o pacote [validadores-br](https://github.com/pefalne/validadores-br).

## Fonte

[Página do CNPJ alfanumérico na Receita Federal](https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/programas-e-atividades/cnpj-alfanumerico). O exemplo oficial `12.ABC.345/01DE-35` está nos testes.

## Licença

MIT
