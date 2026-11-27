# Funil VSL + Ascensão

**Skill para o Claude** que monta e opera um funil perpétuo: uma VSL que compra o cliente barato e ascensões que fazem esse mesmo cliente valer mais. O método vem da aula "Como lucramos 100k/dia no tráfego direto", de Lucas Ramos (25/11/2026).

Com ela instalada, é só pedir ("monta o funil do meu produto") e o Claude entrega a escada de produtos, os roteiros, o plano de anúncios e de tráfego e a conta, sem inventar prova nem depoimento.

## O que a skill faz

- **Escada de produtos:** front, upsell imediato, back-end e high-end, com preços e metas de ROI.
- **VSL em 5 atos:** abertura (lead) com 7 ângulos e loop aberto, mecanismo do problema, história, mecanismo da solução com provas e oferta; também a VSL de upsell.
- **Ascensões:** workshop ao vivo e time comercial, incluindo o convite atrasado e as duas perguntas antes do pitch.
- **Criativos em volume:** pesquisa, regra 70/30 e a matriz de 20 roteiros × 3 ganchos × 2 formatos = 120 anúncios.
- **Tráfego:** teste com meio ticket por dia por 2 dias (2 vendas escala, 1 espera, 0 corta), escala e desescala de 20-30%.
- **A conta:** calculadora de ROI imediato e final, CAC máximo, contribuição do upsell e plano de teste.
- **Diagnóstico:** raio-x das métricas de 30, 15 e 7 dias para achar o gargalo.
- **Regra zero, 100% white:** sem escassez falsa, depoimento comprado ou número inventado; o que falta vira pendência marcada.

## Instalação

### Jeito mais fácil: pedir ao Claude

No Claude Code (ou em qualquer Claude que consiga rodar comandos no seu computador), cole:

> Instale a skill do repositório https://github.com/eesteves418-afk/funil-vsl-ascensao. Clone o repositório na pasta de skills do Claude, em `~/.claude/skills/funil-vsl-ascensao` (no Windows, `%USERPROFILE%\.claude\skills\funil-vsl-ascensao`), e confirme que o arquivo `SKILL.md` ficou dentro dessa pasta.

Depois, abra uma sessão nova para a skill aparecer.

### Claude Code, manualmente

Windows (PowerShell):

```powershell
git clone https://github.com/eesteves418-afk/funil-vsl-ascensao.git "$env:USERPROFILE\.claude\skills\funil-vsl-ascensao"
```

macOS ou Linux:

```bash
git clone https://github.com/eesteves418-afk/funil-vsl-ascensao.git ~/.claude/skills/funil-vsl-ascensao
```

Abra uma sessão nova do Claude Code. A skill entra sozinha quando o assunto for oferta, funil, VSL, upsell, criativos, tráfego ou preço. Para atualizar depois, rode `git pull` dentro dessa pasta.

Sem git: baixe o `funil-vsl-ascensao.zip` na página de [Releases](https://github.com/eesteves418-afk/funil-vsl-ascensao/releases/latest) e descompacte dentro de `~/.claude/skills/`.

### claude.ai (site ou app)

1. Baixe o `funil-vsl-ascensao.zip` na página de [Releases](https://github.com/eesteves418-afk/funil-vsl-ascensao/releases/latest).
2. No claude.ai, em Configurações, abra a área de Skills (Capacidades) e envie o `.zip`.

### Em qualquer conversa, sem instalar

Baixe o `funil-vsl-ascensao-completa.md` em [Releases](https://github.com/eesteves418-afk/funil-vsl-ascensao/releases/latest): é a skill inteira num arquivo só. Anexe ou cole na conversa e peça para o Claude seguir o método.

## Exemplos de pedidos

- "Monta o funil completo do meu produto X." Entrega o plano do funil em 10 partes.
- "Escreve 5 aberturas diferentes para a VSL do curso Y."
- "Qual upsell eu ofereço para quem acabou de comprar o pack Z?"
- "Meu anúncio gastou R$300 e vendeu 1. Corto ou espero mais um dia?"
- "Minha VSL segura 52% no primeiro minuto. O que eu mudo?"
- "Calcula: ticket 197, CAC 90, upsell de 297 com 8% de conversão."

## Calculadora

Precisa de Node 18 ou mais novo:

```bash
node scripts/funil.mjs --ticket 297 --cac 140 --upsell 497 --take 8 --back 997 --presenca 45 --conv-pico 22
```

Sem argumentos, mostra a ajuda. Para comparar ofertas de upsell: `node scripts/funil.mjs --ticket 197 --upsells "497:10,697:6,297:15"`.

## Estrutura

```
SKILL.md                    o método numa tela, as regras e o fluxo de trabalho
references/                 modelo de negócio, VSL, upsell e ascensão, criativos,
                            tráfego, diagnóstico, adaptação e mapa da aula
scripts/funil.mjs           calculadora do funil (Node)
assets/raio-x-do-funil.csv  planilha das métricas para preencher
evals/                      caso de teste (formato do claude plugin eval)
```

## Créditos e aviso

Resumo independente, escrito com palavras próprias, da aula ao vivo e gratuita "Como lucramos 100k/dia no tráfego direto", de Lucas Ramos. Não há afiliação com o autor, e a aula e o material original pertencem a ele. Os números citados são relatos da aula, não garantia de resultado: use como ponto de partida e confirme com os seus testes.
