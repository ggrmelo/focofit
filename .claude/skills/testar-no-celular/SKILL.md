---
name: testar-no-celular
description: Testa o Foco Fit em tamanho de celular, nos temas claro e escuro, tirando prints e procurando erros. Use depois de qualquer mudança no app, antes de publicar, ou quando o usuário pedir para testar ou ver como ficou.
---

# Testar o Foco Fit no celular

O script `scripts/check-mobile.mjs` abre o app num navegador sem janela, em 390 × 844 (tamanho de um iPhone). Ele faz um cadastro de teste, marca uma refeição e um copo de água, passa por todas as abas e salva prints em `.screenshots/`, nos temas claro e escuro.

## Primeira vez no computador

```
npm install
npx playwright install chromium
```

## Rodar

1. Suba o servidor local em segundo plano: `npm run serve` (porta 5173). Nunca abra o `index.html` direto do arquivo: o service worker só funciona via servidor.
2. Rode `npm run check`.
3. Pare o servidor.

## Avaliar

- **Erros:** o script termina com "Nenhum erro encontrado" ou lista os problemas (erro de JavaScript, erro no console, página mais larga que a tela). Corrija antes de seguir.
- **Prints:** abra e olhe os prints das telas que você mudou, nos dois temas. Confira:
  - textos cortados ou sobrepostos;
  - botões com menos de 44 px de altura;
  - contraste ruim no tema escuro;
  - conteúdo escondido atrás da barra de abas, embaixo.
- Se criou uma tela ou um fluxo novo, acrescente os passos dele no `check-mobile.mjs`, para que o próximo teste também passe por ali.

## Relatar ao usuário

Uma frase com o resultado. Se ele pediu para ver, mostre os prints relevantes.
