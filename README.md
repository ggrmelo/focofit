# Foco Fit

App web instalável (PWA) de acompanhamento de dieta, água, peso e treinos, para amigos e família.

- Cadastro com objetivo (perder gordura, manter, ganhar massa), cálculo de calorias e proteína (Mifflin-St Jeor) e cardápio com porções ajustadas.
- Abas: Dia a dia, Treinos, Compras, Meu plano.
- Ciclos: ao terminar um objetivo, começa um novo com o resultado do anterior guardado no histórico.
- Dados salvos só no aparelho (localStorage), com backup em arquivo .json.
- Funciona offline depois da primeira visita (service worker).

## Arquivos

- `index.html`: o app inteiro (HTML, CSS e JavaScript)
- `manifest.webmanifest`: nome, cores e ícones para instalar no celular
- `sw.js`: cache para funcionar offline
- `icons/`: ícones do app

## Publicar

Qualquer hospedagem de site estático serve (Vercel, Netlify, GitHub Pages). Não precisa de build: publique a pasta como está.

## Aviso

Ferramenta de acompanhamento com cardápio de exemplo. Não substitui nutricionista ou médico.
