# Verônica Ventura · Marca

Documento de identidade do site institucional da Verônica Ventura (@veronicaventura.mkt).
Criado pela TW Estratégia Digital em dezembro de 2026.

## 1. Conceito: "A gente faz ver"

A bio dela já carrega a ideia mais forte da marca:

> Sua marca tem algo a mostrar. A gente faz ver.

O problema da cliente da Vê não é falta de qualidade. É falta de visibilidade da qualidade que já existe. A profissional da beleza que atende bem, cobra pouco e posta muito sem retorno não precisa de mais post: precisa ser **vista do jeito certo**.

Por isso o conceito é o **olhar**. Tudo na marca gira em torno de enxergar, focar e revelar:

- **O visor.** O elemento gráfico assinatura são os quatro cantos de enquadramento, como no visor de uma câmera. Eles aparecem em volta das fotos, dos números das etapas e da palavra "ver" no título. A mensagem silenciosa: "a Vê coloca o seu negócio em foco".
- **A palavra "ver" em destaque.** Sempre em itálico e na cor terracota. É o momento de virada de cada frase.
- **Vê = ver.** O apelido dela ("Pode me chamar de Vê") é também o verbo da promessa. A marca assume esse trocadilho com elegância, sem forçar.

### Promessa

Fazer o valor de um negócio ficar visível para quem compra.

### Pilares (vindos da bio)

**Estratégia · Conteúdo · Gestão.** Toda seção do site responde a um deles.

## 2. Tom de voz

A Vê fala como uma estrategista que é também amiga de confiança: direta, calorosa e sem jargão.

| Ela é | Ela não é |
| --- | --- |
| Direta: "Você não precisa postar mais." | Agressiva ou de "guru" |
| Próxima: trata por "você", usa "a gente" | Informal demais ou cheia de gírias |
| Segura: afirma com base em método | Arrogante ou promessa de milagre |
| Humana: fala de fé, bastidor, rotina | Distante ou corporativa |

Regras práticas:

- Frases curtas. Uma ideia por frase.
- Começar pela dor da cliente, terminar no próximo passo.
- Nunca prometer número de seguidores. A métrica é cliente chamando.
- Sem travessão (o dono da TW acha que parece texto de IA). Usar ponto, vírgula ou dois-pontos.
- Sempre em português do Brasil.

Frases âncora da marca (vindas do Instagram dela):

- "Seu Instagram é uma extensão do seu negócio."
- "Número de seguidor não é métrica de sucesso."
- "Não te falta tempo, te falta gestão."
- "Feito é melhor que perfeito."

## 3. Paleta

Tirada das cores que já aparecem nas fotos e posts dela (azul-marinho, terracota, off-white e verde-petróleo) e organizada para passar em contraste WCAG AA.

| Token | Cor | Uso |
| --- | --- | --- |
| `--marinho` | `#0F1B2D` | Texto principal, fundos escuros, autoridade |
| `--marinho-2` | `#17263B` | Cartões sobre fundo marinho |
| `--petroleo` | `#1E5A5C` | Seções de destaque, método |
| `--terracota` | `#A4512F` | A palavra "ver", ênfases, botão secundário |
| `--pessego` | `#E8B38F` | Ênfase sobre fundo escuro (substitui a terracota) |
| `--off` | `#F6F1EA` | Fundo principal claro |
| `--areia` | `#ECE3D6` | Fundo alternado, cartões |
| `--tinta-suave` | `#4A5263` | Texto de apoio sobre claro |

Contrastes conferidos:

- Marinho sobre off-white: 15,3:1
- Texto suave sobre off-white: 7,0:1
- Terracota sobre off-white: 4,9:1 (texto normal AA)
- Terracota sobre areia: 4,4:1 (só para texto grande, como títulos)
- Branco sobre petróleo: 7,9:1
- Pêssego sobre marinho: 9,2:1
- Branco sobre terracota: 5,5:1

O WhatsApp verde não entra na paleta. O botão de WhatsApp usa a cor da marca com o ícone, para o site não parecer genérico.

## 4. Tipografia

- **Títulos: Fraunces** (serifada com itálico expressivo). Elegância editorial, como nos posts dela que misturam serifa fina com itálico ("É o Ambiente", "Mudou").
- **Texto: Manrope** (sem serifa geométrica e humana). Leitura confortável no celular.

Escala fluida com `clamp()`: o título do hero vai de 40 px no celular a 96 px no desktop.

Regras:

- Itálico da Fraunces só para a palavra de virada (normalmente "ver", "mostrar", "você").
- Rótulos pequenos (sobretítulos) em Manrope, caixa alta, espaçamento de 0,14 em.

## 5. Elementos gráficos

- **Cantos de visor** (`.visor`): quatro cantos de 2 px nas bordas de fotos e números.
- **Monograma "Vê"**: em Fraunces itálico, usado no favicon, nos espaços de foto provisórios e no fechamento.
- **Linha de foco**: um sublinhado terracota fino que "acende" em links e no menu.
- **Granulado suave** no fundo marinho para dar textura de fotografia.

## 6. Espaçamento

Base 4 px, nos tokens `--s-1` (4 px) até `--s-32` (128 px). Nenhuma medida solta no CSS fora desses tokens, exceto bordas de 1 a 2 px.

## 7. Fotografia (quando a cliente mandar)

- Ela em ambiente real de trabalho: reunião, evento, notebook, celular na mão.
- Luz natural, tons quentes, roupas em marinho, branco ou terra.
- Evitar fundo de banco de imagens. Bastidor real vale mais.
- Formatos: retrato vertical 4:5 para o hero e o "sobre"; horizontal 3:2 para eventos.
