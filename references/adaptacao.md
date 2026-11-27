# Adaptação aos nossos produtos (extrapolação nossa, não está na aula)

O método foi provado em infoproduto com expert (curso, mentoria, comunidade). Para outro tipo de produto, mantenha a lógica (aquisição barata com um vídeo persuasivo + ascensão para quem já comprou) e adapte o que depende de "expert + curso". Diga ao usuário, com franqueza, quando o encaixe for fraco.

## Teste de encaixe

1. Existe **uma dor específica** que um produto de R$147-397 resolve bem? (front)
2. Existe um **facilitador** natural, pronto ou personalizado, que corta tempo e esforço? (upsell)
3. Existe um **degrau maior** para quem teve resultado? (back-end e LTV)
4. Existe **história e prova reais**? (VSL)
5. A margem aguenta um **CAC de ~metade do ticket**? (ROI 2)

Com dois "não" ou mais, o funil completo de VSL provavelmente não é o melhor caminho. Considere mini-VSL, vídeo curto com página simples ou outro canal, e diga isso.

Os tickets da aula (front de R$197-297, upsell de R$497-697) são de infoproduto. Em outro tipo de produto, parta da margem e do teto de CAC (`scripts/funil.mjs`), use os tickets da aula só como ponto de partida e teste dois preços. Sem prova ainda, siga "Quando ainda não há prova" em `vsl.md`.

## Software (ex.: Órbita, otimizador de PC)

- **Front:** a ferramenta resolvendo uma dor concreta (ex.: input lag e FPS instável em jogo competitivo). Teste dois preços.
- **Upsell facilitador:** configuração personalizada para o PC e os jogos do cliente (sessão remota ou perfil sob medida), diagnóstico do PC dele, "a gente faz por você".
- **Back-end:** plano anual com atualizações e suporte, ou versão premium. **High-end:** atendimento para times, streamers ou lan houses, pelo comercial.
- **Ascensão:** workshop ao vivo para compradores ("otimizando um PC ao vivo") com pitch do premium.
- **Provas:** medições reais e reproduzíveis (antes e depois na mesma máquina, com as condições anotadas). Nunca prometa ganho fixo de FPS; o resultado varia por hardware. Prova lógica: explicar o que cada ajuste muda.
- **História:** a do fundador, por que criou a ferramenta.
- **Cuidados:** a categoria "otimizador" carrega desconfiança (há muito "booster" milagroso). Honestidade e prova verificável são o diferencial. Se o produto altera configurações sensíveis (segurança, atualizações), a oferta tem de dizer isso com clareza.

## Loja de itens para FiveM (roupas e peds sob encomenda)

- O comprador que paga mais costuma ser o **dono do servidor**, não o jogador.
- **Front:** um pack pronto (roupas ou peds) que resolve uma dor do dono (ex.: identidade visual do servidor). Ticket baixo tende a pedir mini-VSL ou vídeo curto.
- **Upsell facilitador:** personalização do pack (cores, logos e uniformes das facções do servidor).
- **Back-end:** guarda-roupa completo sob medida ou assinatura de itens novos por mês. **High-end:** projeto exclusivo, vendido pelo comercial (WhatsApp, Discord).
- **Canal:** o público é de nicho; comunidades, Discord e criadores de FiveM podem render mais que tráfego frio no Meta. Teste pequeno antes.
- **Cuidados:** confira os termos da Cfx.re e da Rockstar sobre venda de itens, e não use marcas reais (logos de grife) nas roupas.

## Serviço (ex.: produção de vídeo)

Funciona melhor como serviço produtizado: front = diagnóstico ou peça pequena com preço fechado; upsell = "a gente faz por você"; back-end = pacote mensal; high-end = produção completa.

## Produto físico ou de luxo

Para luxo, a VSL longa com copy de resposta direta briga com o posicionamento (contenção, exclusividade). Aproveite a lógica de ascensão (lista de clientes, atendimento VIP), não o formato de VSL. Para produto físico comum, a VSL funciona, mas a conta precisa incluir custo do produto e frete (use `--taxas` no script para descontar esses custos como fração da receita).
