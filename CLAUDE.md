# Foco Fit: notas para o Claude Code

App web instalável (PWA), sem build. Tudo roda a partir de `index.html`. Publicado em https://ggrmelo.github.io/focofit/ (GitHub Pages, branch `main`).
A única dependência é o Playwright, usado só nos testes (`npm install`).

- Idioma: português do Brasil, em textos, rótulos e mensagens.
- Dados: só `localStorage` (chave `focofit`). A função `norm()` valida e normaliza tudo que é lido; mantenha-a atualizada ao mudar a estrutura de dados.
- Cálculo do plano: função `calc()` (Mifflin-St Jeor, objetivos em `GOALS`). Cardápio: `meals()`.
- Segurança do cadastro: bloqueia grávidas/lactantes, menores de 18, diabetes, doença renal/cardíaca, histórico de transtorno alimentar e IMC < 20 para perder gordura. Pisos de 1.500 kcal (homens) e 1.200 kcal (mulheres). Não remova essas proteções.
- Ao mudar arquivos que o app usa offline, suba a versão do cache em `sw.js` (`focofit-v1` → `v2`...).
- Testar: `npm run serve` e depois `npm run check` (prints em `.screenshots/`). Cálculo: `npm run calc`. Nunca abra o arquivo direto, por causa do service worker.

## Skills do projeto (`.claude/skills/`)

- `testar-no-celular`: rode depois de qualquer mudança no app.
- `regras-nutricao`: rode antes de mexer em cálculo, cardápio, cadastro ou textos de orientação.
- `design-foco-fit`: siga ao criar ou mudar telas.
- `publicar-app`: rode quando o usuário pedir para publicar.
