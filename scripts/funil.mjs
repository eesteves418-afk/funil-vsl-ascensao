#!/usr/bin/env node
// Calculadora do funil VSL + ascensões (skill funil-vsl-ascensao).
// Node 18+, sem dependências. ROI = receita ÷ investimento em anúncio, como na aula.

const AJUDA = `Calculadora do funil VSL + ascensões

Uso:
  node funil.mjs --ticket 297 [opções]

Opções (porcentagem pode ser 8, 8% ou 0.08):
  --ticket N          preço do front (obrigatório)
  --cac N             custo de anúncio por venda do front (também aceita --cpa)
  --upsell N          preço do upsell imediato
  --take P            conversão do upsell sobre quem comprou o front
  --upsells "A:P,..." compara ofertas de upsell, ex.: "500:7,400:10"
  --back N            preço do back-end vendido no workshop
  --presenca P        parte dos compradores que assiste ao vivo (aula: 40-50%)
  --conv-pico P       conversão do workshop sobre o pico (aula: 20-25%)
  --ltv-extra N       outras ascensões por comprador, em R$ (comercial, downsell)
  --taxas P           taxas da plataforma + impostos (e outros custos) sobre a receita
  --divisao P         sua parte do lucro (ex.: 50 numa coprodução 50/50)

Exemplos:
  node funil.mjs --ticket 297 --cac 140 --upsell 497 --take 8 --back 997 --presenca 45 --conv-pico 22
  node funil.mjs --ticket 197 --upsells "497:10,697:6,297:15"
`;

function lerArgs(argv) {
  const a = {};
  for (let i = 0; i < argv.length; i++) {
    const t = argv[i];
    if (!t.startsWith("--")) continue;
    const eq = t.indexOf("=");
    if (eq > -1) {
      a[t.slice(2, eq)] = t.slice(eq + 1);
      continue;
    }
    const prox = argv[i + 1];
    if (prox !== undefined && !prox.startsWith("--")) {
      a[t.slice(2)] = prox;
      i++;
    } else a[t.slice(2)] = "true";
  }
  return a;
}

function falha(msg) {
  console.error(msg);
  process.exit(1);
}

function num(v, nome) {
  if (v === undefined) return undefined;
  const n = Number(String(v).replace("%", "").replace(",", ".").trim());
  if (!Number.isFinite(n) || n < 0) falha(`Valor inválido em --${nome}: ${v}`);
  return n;
}

// 8, "8%" e 0.08 viram 0.08. Valores a partir de 1 são lidos como porcentagem.
function pct(v, nome) {
  const n = num(v, nome);
  if (n === undefined) return undefined;
  return String(v).includes("%") || n >= 1 ? n / 100 : n;
}

const brl = (n) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const pc = (f) => (f * 100).toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + "%";
const dec = (n) => n.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const args = lerArgs(process.argv.slice(2));
if (args.help || args.ajuda || !args.ticket) {
  console.log(AJUDA);
  process.exit(args.help || args.ajuda || Object.keys(args).length === 0 ? 0 : 1);
}

const ticket = num(args.ticket, "ticket");
if (!ticket) falha("--ticket precisa ser maior que zero.");
const cac = num(args.cac ?? args.cpa, "cac");
const upsell = num(args.upsell, "upsell");
const take = pct(args.take, "take");
const back = num(args.back, "back");
const presenca = pct(args.presenca, "presenca");
const convPico = pct(args["conv-pico"], "conv-pico");
const extra = num(args["ltv-extra"], "ltv-extra") ?? 0;
const taxas = pct(args.taxas, "taxas") ?? 0;
const divisao = pct(args.divisao, "divisao");

if ((upsell === undefined) !== (take === undefined)) falha("Para o upsell, informe --upsell e --take juntos.");
const camposWorkshop = [back, presenca, convPico].filter((v) => v !== undefined).length;
if (camposWorkshop > 0 && camposWorkshop < 3) falha("Para o workshop, informe --back, --presenca e --conv-pico juntos.");

const contribUp = upsell !== undefined ? upsell * take : 0;
const ltvWork = camposWorkshop === 3 ? back * presenca * convPico : 0;
const imediato = ticket + contribUp;
const total = imediato + ltvWork + extra;

const L = [];
const out = (s = "") => L.push(s);

out("== Por comprador do front ==");
out(`Front: ${brl(ticket)}`);
out(
  upsell !== undefined
    ? `Upsell imediato: ${brl(upsell)} × ${pc(take)} = ${brl(contribUp)}`
    : "Upsell imediato: não informado (use --upsell e --take)"
);
if (camposWorkshop === 3)
  out(
    `Workshop: ${brl(back)} × ${pc(presenca)} ao vivo × ${pc(convPico)} sobre o pico = ${brl(ltvWork)} ` +
      `(${pc(presenca * convPico)} dos compradores; aula: ~10-12%)`
  );
if (extra) out(`Outras ascensões: ${brl(extra)}`);
out(`Receita imediata (front + upsell): ${brl(imediato)}`);
out(`Receita total por comprador (LTV estimado): ${brl(total)}`);

out();
out("== ROI (receita ÷ investimento em anúncio) ==");
if (cac) {
  const roiI = imediato / cac;
  const roiF = total / cac;
  let nota;
  if (roiI >= 2) nota = "na meta da aula (~2)";
  else if (roiI >= 1.8) nota = "no alvo do professor para escala alta (1,8)";
  else if (roiI >= 1.5) nota = "só se sustenta com workshop forte (aula: 1,5 imediato virando ~2,3)";
  else nota = "abaixo do que a aula aceita: revise VSL, oferta, preço ou upsell";
  out(`CAC (custo de anúncio por venda do front): ${brl(cac)}`);
  out(`ROI imediato: ${dec(roiI)} → ${nota}`);
  if (total > imediato) out(`ROI final: ${dec(roiF)} → ${roiF >= 3 ? "no patamar da aula (~3)" : "abaixo do ~3 da aula"}`);
} else {
  out("Informe --cac para calcular o ROI.");
}
const tetos = [`ROI imediato 2,0: ${brl(imediato / 2)}`, `1,8: ${brl(imediato / 1.8)}`];
if (total > imediato) tetos.push(`ROI final 3,0: ${brl(total / 3)}`);
out(`CAC máximo para ${tetos.join(" | ")}`);

if (cac) {
  out();
  out("== Líquido ==");
  out(`Taxas e impostos: ${pc(taxas)} da receita${taxas ? "" : " (informe --taxas para ver o valor real)"}`);
  const lucroImediato = imediato * (1 - taxas) - cac;
  const lucroTotal = total * (1 - taxas) - cac;
  out(`Lucro por comprador só com front + upsell: ${brl(lucroImediato)}`);
  if (total > imediato) out(`Lucro por comprador com as ascensões: ${brl(lucroTotal)}`);
  if (divisao !== undefined) out(`Sua parte (${pc(divisao)}): ${brl(lucroTotal * divisao)}`);
}

out();
out("== Plano de teste (fase 01) ==");
const dia = ticket / 2;
const escada = [dia, dia * 1.2, dia * 1.44, dia * 1.728].map(brl).join(" → ");
out(`Um anúncio por campanha CBO (1-3-1), ${brl(dia)}/dia (meio ticket) por 2 dias ≈ ${brl(ticket)} gastos.`);
out("No fim do 2º dia:");
out(`  2+ vendas (ROI ≥ 2): escala +20-30% ao dia (${escada}) e entra numa CBO de escala`);
out("  1 venda (empate): mais 1 dia; vendeu, segue; não vendeu, corta");
out(`  0 venda: corta (perda máxima ≈ ${brl(ticket)} por anúncio)`);
out("Com a VSL boa, ~30-40% dos anúncios validam. Desescala: -20-30% por vez até ~R$20-27/dia, sem desligar.");

if (args.upsells) {
  const ops = String(args.upsells)
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => {
      const [preco, conv] = s.split(":");
      if (conv === undefined) falha(`Use preço:conversão em --upsells (recebi "${s}").`);
      const pr = num(preco, "upsells");
      const cv = pct(conv, "upsells");
      return { pr, cv, c: pr * cv };
    })
    .sort((a, b) => b.c - a.c);
  out();
  out("== Ofertas de upsell (contribuição por comprador = preço × conversão) ==");
  ops.forEach((o, i) => out(`${brl(o.pr)} × ${pc(o.cv)} = ${brl(o.c)}${i === 0 ? "  ← melhor" : ""}`));
}

out();
out("Referências: relatos da aula (Lucas Ramos, 25/11/2026). Confirme com os seus testes.");
console.log(L.join("\n"));
