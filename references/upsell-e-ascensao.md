# Pilares 2 e 3: Upsell/downsell e funis de ascensão

Sumário: Pilar 2 (fluxo, a oferta facilitadora, a VSL de upsell, order bump, downsell) · Pilar 3 (workshop, transição para o pitch, condução ao vivo, time comercial, exemplo de oferta de back-end)

## Pilar 2: Upsell imediato

É uma etapa fundamental para escalar, e o professor admite que a negligenciou por muito tempo. Precisa ter. O formato é diferente do da VSL de front.

### Fluxo

Feed do Instagram/Facebook → anúncio → página fechada com a VSL → checkout → compra → página de upsell com a **VSL de upsell** (oferta única).

Duas coisas decidem o upsell: **a oferta** (o que você oferece) e **a VSL de upsell** (como apresenta, que define a retenção).

### A oferta: facilitador, nunca mais um curso

- **Erro 1, mais um curso.** A pessoa acabou de comprar um curso. Se você oferece outro, ela pensa "nem vi o primeiro, depois eu compro", e não compra. (Outro curso cabe no back-end, não no upsell.)
- **Erro 2, "o próximo passo".** Depois do curso de VSL, oferecer um curso de ascensão. Também não.
- **Certo, o facilitador:** algo que dá mais resultado, em menos tempo, com menos esforço e mais certeza (a equação do Hormozi). Em duas palavras: **pronto ou personalizado**. Framework, script, análise, revisão, anamnese com guia de suplementação personalizado, dieta personalizada, loja pronta, um agente de IA.
- Exemplos da aula:
  - Front de VSL → upsell: a pessoa manda a VSL dela e você revisa; ou o framework da sua VSL mais validada; ou uma análise da VSL dela.
  - Front de emagrecimento → upsell: formulário com os dados (ou um exame de sangue) e você monta um guia de suplementação.
  - Front de crescimento no Instagram → upsell: a pessoa manda o perfil e você entrega bio, destaques, foto, calendário editorial e processo comercial.
- Mentoria individual como upsell funciona, mas não escala.
- **Escala da entrega:** eles vendem mais de 100 upsells por dia com pouca gente. O segredo é produtizar: ~99% é uma base comum e o resto é personalizado, com IA ajudando; o trabalho humano vira revisão.
- **Preço pela contribuição por comprador do front** (preço × conversão): R$500 a 7% = R$35; R$400 a 10% = R$40. O de R$400 é melhor. Faixa que mais funciona: R$497-697 (o professor tem R$797 e R$297 validados). Teste. Compare com `node scripts/funil.mjs --ticket 297 --upsells "500:7,400:10"`.
- Use a linguagem de **oferta única** (OTO, one time offer).
- Upsell bem feito não gera reembolso do front, porque não desmerece o front: só traz uma oferta nova.

### A VSL de upsell

- **Engajamento altíssimo: ~90%** (métrica de engajamento do player; ele usa a Vturb).
- **Copy de primeira aula:** fale como se fosse a aula inaugural do curso que ela acabou de comprar. Ensine algo de verdade.
- Duração: depende; ~20-30 min.
- **5 atos**, espelhando a VSL de front:
  1. **Acolhimento** (faz o papel da lead): parabéns, boas-vindas, "você vai fazer parte de quem domina isso".
  2. **Armadilhas** (o mecanismo do problema): as dificuldades que aparecem no caminho que o front abriu. Ligue cada uma a uma alavanca de valor: vai **demorar** (tempo), vai dar **muito trabalho** (esforço), pode dar **prejuízo** ou falhar na primeira tentativa (resultado), vai bater **insegurança** sobre estar no caminho certo (certeza).
  3. **História**: "é normal, eu também passei por isso e cheguei aqui". **Nunca desmereça o produto que ela acabou de comprar.**
  4. **Existe uma forma** (o mecanismo da solução): "na minha época isso não existia; hoje existe um jeito de pular essas armadilhas".
  5. **Oferta de upsell**: o facilitador, que elimina exatamente as armadilhas do ato 2.

Modelo:

```
# VSL de upsell: [front comprado] → [facilitador]
1. Acolhimento: parabéns + por que a decisão foi boa + o que ela vai aprender nesta "primeira aula"
2. Armadilhas: tempo ... | esforço ... | resultado ... | certeza ...
3. História: "é normal; eu também..." (sem desmerecer o front)
4. Existe uma forma: o atalho que hoje existe
5. Oferta única: o que é (pronto/personalizado), o que entrega, preço, garantia, CTA, "só nesta página"
```

### Order bump: não

O professor não usa e já fez teste A/B com e sem. O bump derruba a conversão do checkout e, principalmente, a do upsell: o bump vira a compra 2 e o upsell, a compra 3. Ele quer front → upsell, não front → bump → upsell. Se o usuário quiser bump, proponha um A/B medindo a contribuição total por comprador.

### Downsell

Uma página com desconto em relação ao upsell para quem recusou. Pesa pouco: ~1% das vendas. Opcional.

## Pilar 3: Funis de ascensão

São vários (uns cinco). Os principais: **workshop** (o melhor) e **time comercial**.

### Workshop (webinário de ascensão)

**Fluxo:** comprou o front → convite automático pela API oficial do WhatsApp → grupo da aula → antecipação → ao vivo → inscrições abertas para o back-end. A própria aula analisada usa esse modelo: grupo, antecipação, "amanhã é hoje", "estamos ao vivo", aula, abertura de vagas.

- **Atraso do convite.** Programe o convite para depois do fim da VSL de upsell (VSL de 30 min → convite aos 40 min). Se ele chega dois minutos após a compra, a pessoa troca a VSL de upsell pela mensagem. Tiro no pé, e quase todo mundo erra nisso.
- **API oficial, categoria do template.** Ele usa Utility, cerca de 10 vezes mais barato que Marketing. Cuidado (nota nossa): para o Meta, Utility é mensagem sobre algo que a pessoa já fez (acesso, confirmação, entrega). Conteúdo promocional é Marketing, e o Meta pode reclassificar ou recusar o template. Um convite para a aula que faz parte da compra (boas-vindas, acesso) tende a caber; texto de venda não. Mantenha o template informativo.
- **Não faça tudo pela API.** Ela só convida para o grupo; a antecipação e o "estamos ao vivo" acontecem no grupo.
- Só entra no grupo quem comprou. Não faça webinário todo dia.
- **Estrutura (~2h30):** 1h15 de aula prática + 15 min de pitch + até 1h de tira-dúvidas. A aula é bem prática, com pouca copy e pouco pitch, porque a retenção precisa ser altíssima para as pessoas chegarem ao pitch. O tira-dúvidas pesa na conversão; quem escreve o pitch pode conduzi-lo para poupar o expert.
- **Números dele:** 40-50% dos compradores ao vivo; 20-25% de conversão sobre o pico; ou seja, ~10-12% dos compradores do front. Com back-end de R$1.000, isso soma ~R$100 de LTV por comprador (otimizado, hoje ~R$140).
- Dá para rodar vários workshops com pitches diferentes (avançado).

### Transição da aula para o pitch: duas perguntas

1. "Eu sei que esta aula foi gratuita para vocês, mas me digam: **valeu o tempo de vocês até aqui?**" (o chat responde "sim").
2. **Permissão para vender:** "Vocês querem conhecer o programa que eu tenho para acompanhar vocês de perto e ajudar a implementar o que vimos aqui?" (o chat responde "mostra").

Só então o pitch. Pitch sem essa ponte soa como "ele só quer vender".

### Condução ao vivo (técnicas vistas na própria aula)

- Avise no começo que, no fim, vai abrir uma oportunidade.
- Peça microcompromissos no chat ("manda um ok se está acompanhando"): quem escreve se compromete mais com a aula.
- Feche o chat enquanto ensina, para não perder o foco; pare entre as partes para algumas dúvidas; deixe o grosso para o tira-dúvidas final.
- Peça Stories marcando o expert (alcance e prova social).
- Pitch curto (~10-15 min).

### Time comercial

- Todo comprador do front preenche um **"formulário de matrícula"**. Não chame de "pesquisa": um mentorado dobrou o preenchimento só trocando o nome.
- Inclua perguntas que qualificam (tamanho da empresa no nicho de empreendedorismo, tamanho do perfil no de Instagram etc.).
- O comercial chama os mais qualificados para vender mentoria, high-end ou o back-end.
- Também recupera: quem comprou o front e não o upsell; quem comprou o front e não comprou no workshop.
- Prioridade: o workshop vem primeiro.

### Exemplo de oferta de back-end/mentoria (o pitch da própria aula)

O professor sugeriu estudar a oferta dele como modelo para as ofertas dos experts. Ela tem 4 pilares:
1. **Conhecimento:** formação completa gravada, gravação de todas as calls e transcrição das aulas em .md para usar com IA.
2. **Estruturas:** modelos prontos (VSL com prompt e perguntas, VSL de upsell, webinário, fluxo da API oficial, mensagens do grupo, configurações) e um swipe de criativos e VSLs validadas, incluindo VSLs escritas e nunca rodadas, para modelar sem saturar.
3. **Acompanhamento:** 6 meses de grupo de WhatsApp, hot seat semanal com poucas pessoas e todas respondidas, e o "raio-x do funil" (ver `diagnostico.md`).
4. **Implementações.**

Diferencial vendido: **"nada delegado"** (tudo com ele), em contraste com mentorias em grupo enormes, delegadas e de hot seat infinito.
