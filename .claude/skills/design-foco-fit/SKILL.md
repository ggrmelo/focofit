---
name: design-foco-fit
description: Guia visual do Foco Fit (cores, fontes, componentes e regras de layout). Use ao criar ou mudar qualquer tela, botão, card, ícone ou texto da interface, para manter o app com a mesma cara.
---

# Design do Foco Fit

A ideia do app é a de um quadro de geladeira: quadrados para preencher e o prato do dia marcado com um check. O visual é calmo e direto, de app de rotina.

## Cores

Os tokens ficam no `:root` do `index.html`. Use sempre as variáveis, nunca cores soltas. Todas usam `light-dark()`, então cada cor nova também precisa da versão escura.

| Variável | Claro | Escuro | Uso |
|---|---|---|---|
| `--bg` | #ffffff | #0f1511 | fundo |
| `--ink` | #14201a | #e8efe9 | texto |
| `--mut` | #5b6b61 | #9db0a3 | texto secundário |
| `--leaf` | #1f5b3a | #2f8a58 | cor principal: cabeçalho, checks, aba ativa |
| `--leafs` | #e6f0ea | #18251d | fundo suave verde |
| `--tom` | #e8452c | (igual) | destaque e ações: Salvar, alertas, refeição livre |
| `--ban` | #f2c230 | (igual) | progresso: dias preenchidos, foco |
| `--line` | #d9e3dc | #26342b | bordas |
| `--card` | #f6f9f7 | #151e18 | fundo de cards |
| `--sky` | #2f9be0 | #57b8f0 | água (barra do resumo) |

Respeite também `:root[data-theme=light|dark]`.

## Tipografia

- Títulos: **Archivo** 700 ou 800, com `letter-spacing: -.02em`. Tamanhos: h1 de 26 a 44 px, h2 de 22 px, h3 de 17 a 18 px.
- Texto: **Figtree**, 16 px. Notas em 14 px, e nunca abaixo de 12 px.
- Números alinhados em coluna usam a classe `.num` (`tabular-nums`, sem quebra de linha).
- Rótulos e botões com só a primeira letra maiúscula. Nada de TEXTO EM CAIXA ALTA.

## Componentes que já existem (reaproveite)

- `.meal`: refeição marcável (check à esquerda, texto, kcal à direita). `.on` = feito. `.free` = refeição livre, com borda tracejada.
- `.chk`: quadrado de check de 44 × 44.
- `.ex`: exercício com check e campo de carga.
- `.it`: item da lista de compras.
- `.box`: card (fundo `--card`, borda, cantos de 18 px). Título do card em `h3` ou `.sech` (título à esquerda, resumo à direita).
- `.sum` / `.st`: resumo do dia no topo (calorias, proteína, água), cada um com número grande e `.bar`.
- `.tiles`: números principais do plano em cards de 2 colunas.
- `.bar`: barra de progresso fina (`.bar.sky` para água).
- Cada tela começa com um título `h2.pt`. Os números mais importantes ficam no topo; listas e detalhes vêm depois.
- `.warn`: alerta (borda vermelha).
- `.seg`: controle segmentado (2 ou 3 opções curtas, ex.: sexo, duração). Use no lugar de `<select>` quando houver até 3 opções. Os botões têm `data-v` e o grupo, `data-for` com o id de um `<input type=hidden>`.
- `.goals` com `data-for`: opções com título e descrição, com marcador redondo à direita.
- `.list`: lista estilo ajustes do celular (rótulo à esquerda, valor em verde à direita).
- `.opt`: linha com caixa de marcar, em card.
- `.stars`: 3 estrelas do dia (amarelo `--ban` quando ganhas). `.medal`: medalha da aba Conquistas (amarela quando conquistada, cinza com progresso quando não).
- Barra de abas no celular: 5 abas (Dia a dia, Treinos, Compras, Conquistas, Meu plano). Treinos some para quem escolheu só a dieta.
- Cadastro em passos (`.stp`, `.stepbar`, `.stnav`): uma pergunta por tela, botões Voltar e Continuar fixos embaixo no celular.
- `.go`: botão principal (vermelho, ou verde para ações de ciclo). `.ghost`: botão secundário.
- `.tabs`: no celular (abaixo de 820 px) vira barra fixa embaixo, com ícone e rótulo. No computador, fica no topo e sem ícone.
- `.goals`: cards de escolha (radio) do objetivo.

## Ícones

SVG inline, 24 × 24, `fill="none" stroke="currentColor" stroke-width="2"`, pontas arredondadas, com `aria-hidden="true"`. Nada de emojis como ícones.

## Cara de app

- Cabeçalho verde fixo no topo; abas fixas embaixo no celular.
- Campos com aparência própria (`appearance:none`), 50 px de altura, para ficarem iguais no iPhone e no Android.
- Botões encolhem levemente ao toque (`:active`), sem o destaque azul do navegador.
- Nada de rodapé de site: o aviso "Salvo" é só para leitores de tela.

## Regras de layout

- Pensado primeiro para celular (390 px). Nada pode deixar a página mais larga que a tela.
- Toques de pelo menos 44 px de altura. Campos com fonte de 16 px, para o iPhone não dar zoom.
- Conteúdo com largura máxima de 1.100 px, e margens laterais de `max(5vw,16px)`.
- Uma única animação curta por interação, e sempre desligada em `prefers-reduced-motion`.
- Exceção: as animações de execução dos exercícios (`HOW` no `index.html`) repetem enquanto o painel está aberto. São desenhadas em SVG pelo próprio app (boneco nas cores do tema, sem imagens de terceiros). Com `prefers-reduced-motion`, mostram as duas posições paradas, a inicial em transparência.
- Dados digitados pelo usuário entram na tela só por `esc()` ou `textContent`, nunca direto em HTML.

## Depois de mudar a interface

Rode a skill `testar-no-celular` e olhe os prints nos temas claro e escuro.
