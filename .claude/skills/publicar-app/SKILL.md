---
name: publicar-app
description: Publica uma nova versão do Foco Fit no GitHub Pages. Use quando o usuário pedir para publicar, colocar no ar, subir, enviar ou atualizar o app.
---

# Publicar o Foco Fit

O app fica no ar em https://ggrmelo.github.io/focofit/ pelo GitHub Pages, servido da branch `main`, pasta raiz. Todo push na `main` publica em 1 a 2 minutos.

## Passos

1. **Ver o que mudou:** `git status` e `git diff --stat`. Se não houver mudanças, avise e pare.
2. **Testar antes de publicar:**
   - Se mexeu em `calc()`, `meals()`, `GOALS` ou no cadastro, rode a skill `regras-nutricao` e `npm run calc`.
   - Sempre rode a skill `testar-no-celular`. Não publique com erro de console ou página mais larga que a tela.
3. **Subir a versão do cache:** se mudou `index.html`, `manifest.webmanifest`, `sw.js` ou `icons/`, troque `const CACHE = "focofit-vN"` em `sw.js` para o próximo número. Sem isso, quem já instalou continua vendo a versão antiga.
4. **Commit:** mensagem curta em português, dizendo o que mudou para quem usa o app (ex.: "Adiciona lembrete de água"). Não inclua `node_modules/` nem `.screenshots/`.
5. **Enviar:** `git push origin main`.
6. **Conferir no ar:** espere cerca de 90 segundos e baixe `https://ggrmelo.github.io/focofit/sw.js`. Confirme que tem a versão nova do cache. Se ainda estiver antiga, espere mais 1 minuto e confira de novo (no máximo 3 vezes).
7. **Avisar o usuário:** em uma ou duas frases, diga o que foi publicado e o link. Lembre que, no celular, o app atualiza ao ser fechado e aberto de novo.

## Não faça

- Não use `git push --force` na `main`.
- Não publique se `npm run calc` falhar e a mudança no cálculo não tiver sido pedida.
- Não remova as proteções de segurança do cadastro para "fazer passar" um teste.
