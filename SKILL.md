---
name: funil-vsl-ascensao
description: Método de funil perpétuo com VSL e ascensões, da aula 'Como lucramos 100k/dia no tráfego direto' (Lucas Ramos). Cobre escada de produtos (front de R$197-297, upsell imediato, back-end e high-end), roteiro de VSL (lead, mecanismo do problema, história, mecanismo da solução e oferta), VSL de upsell, workshop e time comercial de ascensão, criativos em volume, teste, escala e desescala no Meta Ads e diagnóstico de métricas (CAC, LTV, ROI, retenção). Use SEMPRE que for criar, revisar ou planejar oferta, funil de vendas, VSL ou vídeo de vendas, upsell, downsell, order bump, webinário ou workshop de venda, criativos e anúncios de resposta direta, campanhas de teste e escala, preço de produto, ou para aplicar esse método a um produto nosso ou de cliente (Órbita, loja FiveM, curso, mentoria, coprodução), mesmo que o pedido não cite VSL. Não serve para identidade visual (na página, use junto a lapidacao-premium) nem para conteúdo orgânico sem venda.
---

# Funil VSL + Ascensões

O método da aula, transformado em processo de trabalho. A ideia central cabe numa frase: **comprar o cliente barato com uma VSL e fazer esse mesmo cliente valer mais com ascensões**. Um funil de aquisição excelente derruba o CAC; vários funis de ascensão sobem o LTV; o lucro vem nas duas pontas, todo dia, sem depender de lançamento nem de audiência grande.

Não é complexo. Não é fácil, mas é simples: são cinco pilares, olhados e melhorados todo dia.

## Arquivos (leia só o que a tarefa pede)

| Arquivo | Quando ler |
|---|---|
| `references/modelo-de-negocio.md` | Escada de produtos, escolha de ticket, metas de ROI, calendário, time e sociedade. Leia em todo funil novo. |
| `references/vsl.md` | Pilar 1. Estrutura completa da VSL, ângulos de lead, provas, oferta, briefing, modelo de roteiro e checklist. |
| `references/upsell-e-ascensao.md` | Pilares 2 e 3. Oferta de upsell, VSL de upsell, order bump e downsell, workshop, transição para o pitch, time comercial. |
| `references/criativos.md` | Pilar 4. Pesquisa, volume, regra 70/30, copy × formato, matriz de anúncios. |
| `references/trafego.md` | Pilar 5. Teste, escala, "perfuminho", desescala e otimização, com as regras de decisão. |
| `references/diagnostico.md` | Raio-x do funil: métricas, números de referência da aula e onde mexer primeiro. |
| `references/adaptacao.md` | Produto que não é curso (software, loja, serviço, físico). É extrapolação nossa, não está na aula. |
| `references/mapa-da-aula.md` | Em que minuto do vídeo está cada assunto, para reassistir. |
| `scripts/funil.mjs` | Calculadora: ROI imediato e final, contribuição do upsell, LTV do workshop, CAC máximo, plano de teste. |
| `assets/raio-x-do-funil.csv` | Planilha das métricas (30, 15 e 7 dias) para o usuário preencher. |

Rode o script com Node 18+: `node scripts/funil.mjs --ticket 297 --cac 140 --upsell 497 --take 8 --back 997 --presenca 45 --conv-pico 22`. Sem argumentos, ele mostra a ajuda.

Outras skills (se estiverem instaladas): o visual da página fica com uma skill de design, como a `lapidacao-premium`; a edição de vídeo, com a `hyperframes`. Esta skill cuida da estratégia, da oferta, dos roteiros e dos números.

## Regra zero: 100% white

A aula é explícita: nada de escassez mentirosa, depoimento comprado, mecanismo duvidoso, produto ruim ou "promessinha". A skill segue a mesma linha, por três motivos práticos: o lucro do modelo vem da ascensão, e ninguém compra o segundo produto de quem mentiu no primeiro; reembolso e reclamação derrubam o ROI; e conta de anúncio bloqueada para o funil inteiro.

- **Prova real ou marcador.** Depoimento, número, print, estudo e conquista do expert só entram se existirem. Enquanto não vierem, escreva `[PROVA NECESSÁRIA: ...]` ou `[DEPOIMENTO REAL: nome, resultado, autorização]` e liste as pendências no fim.
- **Urgência e escassez verdadeiras.** Bônus por tempo limitado só se o prazo for cumprido. Motivo do preço baixo só se for o motivo de verdade.
- **Mecanismo é embalagem, não invenção.** O "nome chiclete" batiza um método que existe e funciona como descrito.
- **Compare categorias, não concorrentes.** O mecanismo do problema critica métodos (lançamento, low ticket), nunca uma pessoa ou marca.
- **Lei e plataforma.** Publicidade enganosa (CDC art. 37), arrependimento de 7 dias em compra online (CDC art. 49, então "garantia de 7 dias" é só a lei), regras do Meta para anúncios (atributos pessoais, saúde, antes e depois, promessa de renda) e da API do WhatsApp.

## O funil em uma tela

```
Anúncio para público frio → página fechada só com a VSL → checkout do FRONT
  → VSL de UPSELL (oferta única) logo após a compra
  → convite automático no WhatsApp (depois que a VSL de upsell acaba) → grupo → WORKSHOP ao vivo → BACK-END
  → formulário de matrícula → TIME COMERCIAL (high-end, recuperar upsell e workshop)
```

| Degrau | Ticket da aula | Papel |
|---|---|---|
| Front | R$197-297 (testar 147-397) | "Remédio": resolve uma dor específica. Paga o anúncio e já dá lucro. |
| Upsell imediato | R$497-697 | Facilitador pronto ou personalizado, nunca mais um curso. |
| Back-end | R$700-3.000+ | Produto principal (comunidade, formação, programa), vendido no workshop. |
| High-end (opcional) | R$6.000-10.000 | Mentoria ou acompanhamento, vendido pelo time comercial. |

Metas: **ROI imediato** (front + upsell) perto de **2**; **ROI final** perto de **3** depois das ascensões. Na aula, ROI é receita ÷ investimento em anúncio (o que lá fora chamam de ROAS). Mostre também o líquido, depois de taxas, impostos e divisão com sócio.

Os 5 pilares, em ordem de importância (não na ordem do funil):

1. **VSL** (o balde): reduz CAC.
2. **Upsell/downsell**: aumenta LTV.
3. **Funis de ascensão** (workshop, comercial): aumenta LTV.
4. **Criativos** (as mangueiras): reduz CAC.
5. **Tráfego** (o turbo): reduz CAC. É o menos importante.

## Como trabalhar

1. **Briefing.** Descubra o produto e a dor que ele resolve, o público e o nível de consciência, a história real do expert ou fundador, as provas que existem, os preços possíveis e os números atuais, se houver. Faltando algo que muda o resultado, pergunte (no máximo 3 perguntas de uma vez). O resto, assuma e diga o que assumiu.
2. **Encaixe.** Se não for curso ou mentoria, leia `adaptacao.md` e diga com franqueza se o método serve, serve em parte ou não serve.
3. **Siga o fluxo da tarefa:**
   - Funil do zero: modelo de negócio → VSL → upsell → ascensão → criativos → tráfego, e entregue o "Plano do funil" abaixo.
   - VSL: briefing → 5 leads de ângulos diferentes → roteiro completo → checklist (`vsl.md`).
   - Upsell: oferta facilitadora → VSL de upsell em 5 atos (`upsell-e-ascensao.md`).
   - Criativos: pesquisa → matriz ganchos × corpos × formatos → roteiros (`criativos.md`).
   - Tráfego: plano de teste com os valores do ticket (`trafego.md` + script).
   - Diagnóstico: raio-x → gargalo → ações, começando pelo pilar mais importante (`diagnostico.md`).
4. **Faça a conta.** Com preço e custo na mesa, rode `scripts/funil.mjs` e mostre o resultado. Decisão de preço, de upsell e de corte de anúncio sai de número, não de impressão. Sem números reais, não chute CAC e conversões para parecer preciso: o que vale é o teto (CAC máximo para ROI 2 e 1,8, que o script dá só com o ticket e o upsell). Se montar um cenário, rotule cada número como hipótese e diga que o primeiro teste substitui todos.
5. **Critique.** Aponte o elo mais fraco do funil e o que falta provar. Elogio vazio não ajuda a vender.

### Formato do "Plano do funil"

```
# Plano do funil: [produto]
1. Encaixe e premissas (o que foi assumido)
2. Escada de produtos: degrau | produto | ticket | entrega | como vende
3. Conta: saída do funil.mjs e metas (ROI imediato e final, CAC máximo)
4. VSL: as 5 leads (ângulo + primeira frase), mecanismo (nome, o que é, por que funciona),
   provas que existem e que faltam, estrutura da oferta
5. Upsell: oferta facilitadora, preço e a VSL de upsell em 5 atos
6. Ascensão: workshop (fluxo, atraso do convite, roteiro) e time comercial
7. Criativos: pesquisa a fazer e matriz da primeira semana
8. Tráfego: plano de teste com orçamentos e regras de decisão
9. Métricas do raio-x a acompanhar e próximos testes
10. Pendências: provas, depoimentos, dados e decisões que faltam
```

## O que não pode se perder

1. VSL é o balde e criativo é a mangueira: com o balde furado, mais criativo não resolve. Se 15-20 criativos não validam, o problema provável é a VSL.
2. VSL não é aula nem apresentação de produto. É uma sequência de "faz sentido" até o pitch, que sobe o nível de consciência.
3. A lead decide quase tudo: 70% de retenção no primeiro minuto. Teste pelo menos 5 leads e feche cada uma com um loop aberto.
4. Tudo o que a VSL afirma precisa ser provado (lógica, ciência, prova social; no mínimo dois tipos).
5. O mecanismo da solução explica O QUE e POR QUE; o COMO é a deixa para a oferta.
6. Oferta com valor: mais resultado e mais certeza, menos tempo e menos esforço.
7. Upsell imediato é facilitador (pronto ou personalizado), nunca mais um curso. Escolha pela contribuição por comprador (preço × conversão).
8. Sem order bump: o upsell deve ser a segunda compra.
9. Convite do workshop sai depois que a VSL de upsell termina (30 min de VSL → convite aos 40).
10. Antes do pitch, duas perguntas: "valeu o tempo de vocês?" e "posso mostrar o programa?".
11. Criativo é volume: 5% dos anúncios dão 95% do lucro; 70% variação do que funcionou, 30% novo; ganchos × corpos × formatos.
12. Tráfego: um anúncio por campanha, meio ticket por dia, decisão no segundo dia (2+ vendas escala, 1 espera, 0 corta). Escala e desescala de 20-30%. Campanha cansada desce até uns R$20-27/dia em vez de ser desligada.
13. Lucro manda mais que ROI: ROI 2 em escala alta vale mais que ROI 3 pequeno.
14. Olhe os 5 pilares todo dia.

## Fonte e limites

- Aula ao vivo de Lucas Ramos no Google Meet (~450 pessoas), gravada em 25/11/2026 (1h45; a gravação não faz parte deste repositório). A fala foi transcrita por inteiro e o Google Doc mostrado na tela foi lido do começo ao fim.
- A gravação começa com a aula já em andamento (pega a abertura pela metade) e termina no meio do pitch da mentoria. O tira-dúvidas final não foi gravado.
- Os números são relatos do professor, sem auditoria, num contexto de infoproduto com expert, coprodução 50/50 e cerca de R$2 milhões por mês em anúncios. Use como ponto de partida e confirme com teste.
- Os modelos de roteiro, a calculadora, as divisões de tempo sugeridas e `adaptacao.md` são construção nossa a partir da aula.
