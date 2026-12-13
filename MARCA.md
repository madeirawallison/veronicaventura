# Agência Vê.R · Identidade no site

Base: apresentação "Construção de Marca Agência Vê.R" (dezembro de 2026, projeto de identidade por terceiros). Este arquivo registra como a identidade foi aplicada no site.

## Conceito

**"Onde sua essência ganha luz."** A Vê.R existe para clarear o que está confuso e potencializar o que já existe. Toda empresa carrega uma potência que nem sempre consegue enxergar sozinha: primeiro é preciso enxergar, depois transformar a percepção em movimento.

Frases da marca usadas no site: "Enxergar além muda tudo.", "Além do visível.", "Onde sua essência ganha luz."

## Nome e assinatura

- Nome: **Agência Vê.R** (logotipo "agência vê.r"; assinatura completa "vê.r Agência de Marketing" + símbolo).
- Arquivos em `img/marca/` (extraídos da apresentação, PNG transparente): `logo-agencia-*`, `logo-ver-*`, `simbolo-*`, nas versões azul e creme.
- **Pedir à agência de design os arquivos vetoriais (SVG ou PDF) do logo e do símbolo** para trocar os PNG.

## Paleta (oficial)

| Nome | Hex | Uso no site |
| --- | --- | --- |
| Eletric Azul | `#001960` | Topo, hero, "Como funciona", rodapé, títulos dos serviços |
| Off-white amarelado | `#FFFCE9` | Fundo principal e texto sobre azul e café |
| Demitasse | `#2D201C` | "Se você se identifica", contato final, texto corrido |

Apoio: `#F5EFD6` (creme mais fechado, para alternar seções), `#5E5550` (texto suave sobre creme, contraste AA), `#2E4BFF` só no brilho decorativo.

## Tipografia

- Oficiais: **Argento** (sem serifa, estrutura) e **Brenco** (serifada, personalidade).
- No site, enquanto não houver licença web das oficiais: **Urbanist** (no lugar da Argento) e **Instrument Serif** (no lugar da Brenco), ambas do Google Fonts. Para trocar, basta mudar `--f-sans` e `--f-serif` em `css/style.css`.
- Títulos: serifada em caixa alta + palavra em itálico (ex.: "ENXERGAR ALÉM / *muda tudo.*").

## Elemento assinatura: a luz

O brilho azul desfocado da apresentação virou a classe `.luz` (gradiente radial com desfoque) no topo, em "Como funciona" e no contato final. É decorativo (`aria-hidden`).

## Tom de voz

Direto, próximo e seguro. Frases curtas. "A gente" no lugar de "nós". Sem travessão. A agência fala no coletivo; a Verônica aparece como fundadora.

## Acessibilidade

Contraste AA em todas as combinações de texto, foco visível azul claro (`#6F86FF`), alvos de 44 px, menu mobile com Esc e foco preso, `prefers-reduced-motion`.
