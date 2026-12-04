# Foco Fit: notas para o Claude Code

App web instalável (PWA), sem build e sem dependências. Tudo roda a partir de `index.html`.

- Idioma: português do Brasil, em textos, rótulos e mensagens.
- Dados: só `localStorage` (chave `focofit`). A função `norm()` valida e normaliza tudo que é lido; mantenha-a atualizada ao mudar a estrutura de dados.
- Cálculo do plano: função `calc()` (Mifflin-St Jeor, objetivos em `GOALS`). Cardápio: `meals()`.
- Segurança do cadastro: bloqueia grávidas/lactantes, menores de 18, diabetes, doença renal/cardíaca, histórico de transtorno alimentar e IMC < 20 para perder gordura. Pisos de 1.500 kcal (homens) e 1.200 kcal (mulheres). Não remova essas proteções.
- Ao mudar arquivos que o app usa offline, suba a versão do cache em `sw.js` (`focofit-v1` → `v2`...).
- Testar: abrir com um servidor local (ex.: `npx serve .` ou `python -m http.server`), nunca direto do arquivo, por causa do service worker.
