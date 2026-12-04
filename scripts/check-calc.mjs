// Confere o cálculo do plano contra perfis de referência.
// Uso: node scripts/check-calc.mjs
// Lê as funções GOALS e calc() direto do index.html, sem navegador.
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const goals = html.match(/const GOALS=.*?;\n/s);
const start = html.indexOf("function calc(p){");
const end = html.indexOf("function meals(");
if (!goals || start < 0 || end < 0) {
  console.error("Não encontrei GOALS ou calc() no index.html. Atualize este script se a estrutura mudou.");
  process.exit(1);
}
const r10 = x => Math.round(x / 10) * 10, r5 = x => Math.round(x / 5) * 5, cl = (x, a, b) => Math.min(b, Math.max(a, x));
const calc = new Function("r10", "r5", "cl", goals[0] + html.slice(start, end) + "\nreturn calc;")(r10, r5, cl);

// sem: 7 listas de atividades (domingo a sábado); lista vazia é descanso
const D = [];
const base = { sem: Array(7).fill(D), job: "s" };
// [descrição, perfil, kcal esperada, proteína esperada (g)]
const CASOS = [
  ["Homem 32a 185cm 96kg, 4 treinos, perder", { ...base, sexo: "m", idade: 32, alt: 185, peso: 96, goal: "perder", sem: [D, ["Beach tennis"], ["Jiu-jitsu / luta"], ["Beach tennis"], ["Jiu-jitsu / luta"], D, D] }, 2030, 166],
  ["Mesmo homem, 6 atividades (2 dias com duas), perder", { ...base, sexo: "m", idade: 32, alt: 185, peso: 96, goal: "perder", sem: [D, ["Beach tennis", "Musculação"], ["Jiu-jitsu / luta"], ["Beach tennis", "Musculação"], ["Jiu-jitsu / luta"], D, D] }, 2160, 166],
  ["Mulher 35a 165cm 72kg, sem treino, perder", { ...base, sexo: "f", idade: 35, alt: 165, peso: 72, goal: "perder" }, 1270, 130],
  ["Mulher 25a 160cm 52kg, sem treino, perder (piso 1.200)", { ...base, sexo: "f", idade: 25, alt: 160, peso: 52, goal: "perder" }, 1200, 94],
  ["Homem 28a 175cm 70kg, 3 musculação, ganhar", { ...base, sexo: "m", idade: 28, alt: 175, peso: 70, goal: "ganhar", sem: [D, ["Musculação"], D, ["Musculação"], D, ["Musculação"], D] }, 2440, 126],
];

let falhas = 0;
for (const [nome, p, kcal, prot] of CASOS) {
  const r = calc(p);
  const ok = r.kcal === kcal && r.prot === prot;
  if (!ok) falhas++;
  console.log(`${ok ? "OK   " : "MUDOU"} ${nome}: ${r.kcal} kcal (esperado ${kcal}), ${r.prot} g prot (esperado ${prot})`);
  const piso = p.sexo === "m" ? 1500 : 1200;
  if (r.kcal < piso) { falhas++; console.log(`ERRO  ${nome}: abaixo do piso de ${piso} kcal`); }
}
if (falhas) {
  console.log(`\n${falhas} diferença(s). Se a mudança no cálculo foi intencional, revise com a skill regras-nutricao e atualize os valores esperados aqui.`);
  process.exit(1);
}
console.log("\nCálculo igual às referências.");
