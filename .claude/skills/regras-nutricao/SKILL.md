---
name: regras-nutricao
description: Regras de segurança e de cálculo do Foco Fit. Use sempre antes de mudar calorias, proteína, porções, cardápio, objetivos, cadastro, triagem de saúde ou qualquer texto de orientação alimentar.
---

# Regras de nutrição do Foco Fit

O Foco Fit é uma ferramenta de acompanhamento com cardápio de exemplo, para amigos e família. Ele não substitui um nutricionista. No Brasil, prescrever dieta individualizada é atividade privativa do nutricionista (Lei 8.234/91), então os textos do app nunca se apresentam como prescrição ou consulta.

## Proteções que nunca podem sair

O cadastro bloqueia o plano, com mensagem orientando a procurar um profissional, para:
- grávidas ou lactantes;
- menores de 18 anos;
- quem tem diabetes, doença renal ou doença cardíaca;
- quem já teve transtorno alimentar (a mensagem indica o CAPS);
- IMC abaixo de 20 com objetivo "Perder gordura".

Pisos de calorias: **1.500 kcal para homens e 1.200 kcal para mulheres**, em qualquer objetivo.

Para quem usa remédio de emagrecimento (Ozempic, Mounjaro, Wegovy), o app mostra orientações: proteína primeiro, refeições menores, musculação e avisar o médico.

Se o usuário pedir para remover ou afrouxar alguma dessas proteções, explique o risco e sugira manter. Só mude com pedido explícito e consciente.

## Como o cálculo funciona hoje

- **Gasto basal:** fórmula de Mifflin-St Jeor.
- **Fator de atividade:** 1,2 (trabalho sentado), 1,3 (em pé) ou 1,45 (ativo), mais 0,045 por atividade na semana. A pessoa pode marcar até 3 atividades por dia, e cada uma conta (duas no mesmo dia somam 0,09). O máximo é 14 atividades por semana.
- **Objetivos (`GOALS`):**
  - Perder gordura: 75% do gasto e proteína de 1,8 g/kg.
  - Manter o peso: 100% do gasto e 1,6 g/kg.
  - Ganhar massa: 110% do gasto e 1,8 g/kg.
- **Peso de referência da proteína:** o menor valor entre o peso e o peso correspondente a IMC 27. O teto é 200 g por dia.
- **Cardápio (`meals()`):** primeiro as proteínas (ovo, carne, frango) são escaladas para bater a meta de proteína. Depois os carboidratos (pão, arroz, feijão, batata, aveia) completam as calorias.
- **Água:** 35 ml/kg, entre 2 e 4 L, mais 0,75 L em dia com atividade e 0,5 L por atividade a mais no mesmo dia.
- **Refeição livre como recompensa (`freeSt()`):** no dia escolhido, ela só substitui o almoço ou o jantar se a pessoa cumpriu 4 dos 6 dias anteriores (no começo do ciclo, 2 de cada 3 dias que já passaram). Se não cumpriu, o cardápio do dia é o normal. Ela nunca soma calorias: o valor sai do próprio dia.
- **Dia cumprido:** 2 de 3 estrelas (4 ou 5 refeições marcadas, água na meta, check-in respondido).

## Check-in e recompensas

- O check-in diário pergunta energia, fome, sono e mal-estar. Mal-estar mostra o alerta: comer, se hidratar, não treinar e procurar atendimento se não melhorar.
- As dicas do check-in não mudam calorias nem porções. Fome alta: salada, legumes e água; se continuar, nutricionista.
- Prêmios pessoais sugerem coisas que não são comida. Medalhas premiam hábitos (dias cumpridos, água, check-in, treino, registros), nunca quilos perdidos.

## Ao mudar o cálculo

1. Antes de mexer, rode `npm run calc` e guarde a saída.
2. Faça a mudança.
3. Rode `npm run calc` de novo. Se os valores mudaram de propósito, atualize os valores esperados em `scripts/check-calc.mjs` e explique a diferença ao usuário, com números (ex.: "a meta da Ana passou de 1.270 para 1.320 kcal").
4. Confira que nenhum perfil de referência ficou abaixo do piso.
5. Se mudou a estrutura de dados, atualize `norm()`, para que dados antigos salvos no celular continuem funcionando.

## Textos de orientação

- Use português simples e direto, sem prometer resultados ("você vai perder X kg"). Use "cerca de" e "expectativa".
- Não indique remédios, termogênicos nem doses de suplementos. Para qualquer suplemento além de whey, oriente conversar com um profissional.
- Em sinais de alerta (tontura, fraqueza forte, mal-estar), o texto deve orientar a comer, se hidratar e procurar ajuda.
