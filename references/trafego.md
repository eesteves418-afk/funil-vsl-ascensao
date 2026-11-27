# Pilar 5: Tráfego (o turbo)

O menos importante "de longe". Tráfego só acelera o que o funil já faz: o criativo leva para a VSL, que leva para o upsell, que leva às ascensões. Quem só aperta botão fica para trás; o papel agora é de gestor de funil. Há gente que escala de muitos jeitos (bid cap, cost cap...); a "escala baiana" (aumentos enormes e duplicações) ele nunca viu durar. Abaixo, os princípios que funcionam para ele.

## Fase 01: Testes

- **Tudo em CBO, um anúncio por campanha**, na estrutura **1-3-1** (1 campanha, 3 conjuntos, 1 anúncio). Conjunto ruim, pausa.
- **Orçamento: meio ticket por dia** (ticket de R$300 → R$150/dia), por **2 dias**. No fim, o anúncio gastou ~1 ticket.
- **Decisão no fim do 2º dia:**
  - **2 ou mais vendas** (ROI ≥ 2): escala.
  - **1 venda** (empatou): mais um dia. Vendeu, segue; não vendeu, corta.
  - **0 venda**: corta. Perda máxima de ~1 ticket por anúncio.
- Em **~3 dias** já dá para saber se o anúncio validou no ROI 2.
- Com a VSL certa, **valida ~30-40%** dos anúncios (3-4 de 10).
- Com os validados, faça as duas coisas:
  1. **Escale na própria campanha de teste**, +20-30% ao dia enquanto o resultado se mantiver (ex.: 150 → 180 → 220 → 260).
  2. **Junte-os numa campanha de escala.**

## Fase 02: Escala

- **CBO de escala** com os validados (3-4 anúncios por campanha), começando com ~1 ticket de orçamento.
- A lógica: no teste, você controlou onde o dinheiro ia (cada anúncio na sua campanha); agora dá autonomia ao Meta para gastar onde rende mais.
- Ele prefere **muitas campanhas com menos orçamento** a poucas campanhas com muitos anúncios: dá mais estabilidade. Na conta dele: ~120 campanhas ativas (boa parte é teste), uma de escala com R$20 mil/dia e uma de teste que cresceu até ~R$10 mil/dia. As duas formas escalam.

## Fase 03: "Perfuminho" (avançado)

- Os mesmos anúncios validados em campanhas com **meta de custo (cost cap)** ou **bid cap**.
- **Internacionalizar:** levar para outros países, traduzindo (preço em dólar ≈ real ÷ 6).

## Fase 04: Desescala

- Nenhuma campanha dura para sempre: sobe, chega ao platô e começa a cair.
- No declínio, **corte o orçamento aos poucos** (20-30% por vez) para manter a performance, até **~R$20-27/dia**, e deixe ligada. Muitas vezes, depois de semanas ou meses, ela volta a performar e você reescala.
- Não desligue de uma vez uma campanha que foi boa: esprema até o fim.

## Otimização

- **Sem escala maluca:** sobe ou desce **20-30%** por vez. +50% ou dobrar, só com orçamento pequeno.
- **Leia a tendência:** o mês, os últimos 15, 7 e 3 dias. Ele montou um rastreamento interno que mostra essas janelas por campanha, para saber se ela está melhorando, no platô ou caindo.
- **Decida por lucro, não só por ROI:** ROI 2 em escala alta vale mais que ROI 3 em escala baixa.
- Criativo que só empata por muito tempo: desligue.

## Tabela de decisão

| Situação | Ação |
|---|---|
| Anúncio novo | CBO própria (1-3-1), meio ticket/dia, 2 dias |
| 2+ vendas em 2 dias | +20-30%/dia na campanha de teste e entra numa CBO de escala |
| 1 venda em 2 dias | Mais 1 dia; sem venda, corta |
| 0 venda em 2 dias | Corta |
| Campanha no platô | Segura o orçamento e observa 7d e 3d |
| Campanha caindo | Corta 20-30% por vez até ~R$20-27/dia e deixa |
| Campanha que voltou | Reescala 20-30% por vez |
| Escala estável e lucrativa | Cost cap, bid cap, outros países |

Para os valores do seu ticket: `node scripts/funil.mjs --ticket 297`.
