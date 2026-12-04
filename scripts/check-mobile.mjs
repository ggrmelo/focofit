// Abre o app em tamanho de celular, passa pelos 6 passos do cadastro (testando os bloqueios), marca uma refeição,
// passa por todas as abas e salva prints em .screenshots/. Também lista erros do console.
// Uso: com o servidor rodando (npm run serve), rode: node scripts/check-mobile.mjs [url]
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const url = process.argv[2] || "http://localhost:5173/";
const out = join(fileURLToPath(new URL("..", import.meta.url)), ".screenshots");
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
const erros = [];
for (const tema of ["light", "dark"]) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, colorScheme: tema });
  const page = await ctx.newPage();
  page.on("pageerror", e => erros.push(`[${tema}] ${e.message}`));
  page.on("console", m => { if (m.type() === "error" && !/fonts\.g/.test(m.text())) erros.push(`[${tema}] console: ${m.text()}`); });
  await page.goto(url);
  await page.waitForTimeout(600);
  // Cadastro em 6 passos: objetivo, dados, treino, semana, ciclo e saúde.
  await page.screenshot({ path: join(out, `${tema}-0-cadastro-1.png`) });
  await page.click("#fsave");
  await page.click("#fsave"); // sem dados: deve mostrar erro e ficar no passo 2
  if (await page.isHidden("#ferr")) erros.push(`[${tema}] o passo 2 avançou sem idade, altura e peso`);
  await page.fill("#f_nome", "Teste");
  await page.click('[data-for="f_sexo"] [data-v="f"]');
  await page.fill("#f_idade", "35");
  await page.fill("#f_alt", "165");
  await page.fill("#f_peso", "72");
  await page.screenshot({ path: join(out, `${tema}-0-cadastro-2.png`) });
  await page.click("#fsave");
  await page.click('[data-for="f_local"] [data-v="condominio"]');
  await page.screenshot({ path: join(out, `${tema}-0-cadastro-3.png`) });
  await page.click("#fsave");
  await page.click("#fsave"); // com treino e sem dia de musculação: deve mostrar erro
  if (await page.isHidden("#ferr")) erros.push(`[${tema}] pediu treino sem dia de musculação e o cadastro avançou`);
  await page.selectOption('#f_days select[data-wd="1"]', "Musculação");
  await page.selectOption('#f_days select[data-wd="1"]', "Corrida / caminhada"); // segunda atividade no mesmo dia
  await page.selectOption('#f_days select[data-wd="4"]', "Musculação");
  await page.selectOption('#f_days select[data-wd="6"]', "HYROX / funcional");
  await page.click('#f_days .chip[data-wd="6"]'); // tirar a atividade do sábado
  const chips = await page.locator("#f_days .chip").count();
  if (chips !== 3) erros.push(`[${tema}] semana do cadastro: esperava 3 atividades, achei ${chips}`);
  await page.screenshot({ path: join(out, `${tema}-0-cadastro-4.png`) });
  await page.click("#fsave");
  await page.selectOption("#f_ldia", "6");
  await page.screenshot({ path: join(out, `${tema}-0-cadastro-5.png`) });
  await page.click("#fsave");
  await page.click("#f_gest"); // proteção: grávida/lactante não pode criar plano
  await page.click("#fsave");
  if (await page.isHidden("#ferr") || await page.isVisible("#vdia")) erros.push(`[${tema}] o cadastro não bloqueou gravidez/amamentação`);
  await page.click("#f_gest");
  await page.screenshot({ path: join(out, `${tema}-0-cadastro-6.png`) });
  await page.click("#fsave");
  await page.waitForTimeout(400);
  await page.locator("button.meal").first().click();
  await page.click('[data-w="250"]');
  // check-in do dia: com refeição + check-in, o dia deve ganhar 2 estrelas
  await page.locator("button.meal").nth(1).click();
  await page.locator("button.meal").nth(2).click();
  await page.locator("button.meal").nth(3).click();
  await page.click('[data-ck="e"] [data-v="2"]');
  await page.click('[data-ck="f"] [data-v="2"]');
  await page.click('[data-ck="s"] [data-v="0"]');
  if ((await page.locator("#stars i.on").count()) !== 2) erros.push(`[${tema}] o dia não ficou com 2 estrelas após refeições e check-in`);
  await page.click("#ckmal");
  if (!(await page.locator("#cktip .warn").count())) erros.push(`[${tema}] o check-in não mostrou o alerta de mal-estar`);
  await page.locator("#ckbox").screenshot({ path: join(out, `${tema}-1-checkin.png`) });
  await page.click("#ckmal");
  await page.screenshot({ path: join(out, `${tema}-1-dia.png`) });
  for (const [i, t] of [[2, "treinos"], [3, "compras"], [4, "conq"], [5, "plano"]]) {
    await page.click(`#tabs button[data-t="${t}"]`);
    await page.waitForTimeout(300);
    await page.screenshot({ path: join(out, `${tema}-${i}-${t}.png`) });
    if (t === "treinos") {
      await page.locator(".howb").first().click(); // abre a animação do primeiro exercício
      await page.waitForTimeout(500);
      if (!(await page.locator(".how svg circle").count())) erros.push(`[${tema}] a animação do exercício não apareceu`);
      await page.locator(".ex").first().screenshot({ path: join(out, `${tema}-2-treinos-animacao.png`) });
    }
  }
  const larg = await page.evaluate(() => document.documentElement.scrollWidth);
  if (larg > 390) erros.push(`[${tema}] a página ficou mais larga que a tela (${larg}px)`);
  await ctx.close();
}
await browser.close();
console.log(`Prints salvos em ${out}`);
if (erros.length) { console.log("Problemas encontrados:\n- " + erros.join("\n- ")); process.exit(1); }
console.log("Nenhum erro encontrado.");
