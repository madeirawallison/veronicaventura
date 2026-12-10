# Proposta · Site da Verônica Ventura

Preparado pela TW Estratégia Digital em dezembro de 2026.

## A ideia

Hoje a Verônica usa um site no Canva com três blocos (gestão de redes, serviços e análise de perfil), todos apontando para o WhatsApp. Ele funciona como cartão de visita, mas não convence: não explica o método, não mostra provas e não diferencia a Vê de qualquer social media.

O novo site parte da frase que ela já usa na bio:

> Sua marca tem algo a mostrar. A gente faz ver.

A cliente da Vê não tem um problema de qualidade, tem um problema de visibilidade da qualidade. O site inteiro é construído para a visitante se reconhecer nessa dor, entender que existe um método para resolvê-la e dar o primeiro passo mais fácil possível: **pedir uma análise do perfil pelo WhatsApp**.

O conceito visual é o **visor de câmera** (os quatro cantos de enquadramento), que aparece nas fotos, nos números do método e na palavra "ver". Detalhes completos de paleta, tipografia e tom de voz em `MARCA.md`.

## Estrutura da página (uma página, com âncoras)

| Âncora | Seção | Papel na venda |
| --- | --- | --- |
| `#inicio` | Hero | Promessa da marca + CTA "Quero uma análise do meu perfil" |
| `#manifesto` | Manifesto | Gera identificação: "Você não precisa postar mais" |
| `#raio-x` | Raio-x rápido | Checklist interativo: a visitante marca o que trava o perfil e a mensagem do WhatsApp já vai com o diagnóstico |
| `#servicos` | Serviços | Seis serviços com "o que inclui" e "para quem é" |
| `#metodo` | Método | Quatro etapas: Enxergar, Posicionar, Mostrar, Medir e ajustar |
| `#provas` | Provas | Eventos (LBE, Conexão Social Media, Sebrae Play, Emprende BH), resultados, bastidores e frases da Vê |
| `#sobre` | Sobre a Vê | "Pode me chamar de Vê", bio e valores |
| `#nichos` | Para quem | Beleza em destaque, depois empreendedoras, negócios locais e marcas pessoais |
| `#perguntas` | Perguntas frequentes | Quebra objeções (preço, prazo, aparecer em vídeo, atendimento online) |
| `#contato` | CTA final | "Vamos fazer o mundo ver?" |

Recursos de conversão:

- CTA principal repetido em 6 pontos, sempre com mensagem pronta para o WhatsApp `55 31 99847-1638`.
- Botão flutuante de WhatsApp que aparece depois do hero.
- Raio-x que já entrega à Vê a dor da cliente na primeira mensagem.
- Campo opcional para Meta Pixel (`metaPixelId` em `js/config.js`), que registra "Contact" a cada clique no WhatsApp.

Padrões técnicos atendidos: celular primeiro, sem rolagem horizontal, WCAG AA (contraste, foco visível, skip link, `<main>`, títulos em ordem, alvos de 44 px, menu mobile com Esc e foco preso, `prefers-reduced-motion`), espaçamento em base 4, meta description e Open Graph com imagem própria (`img/og.png`).

## O que é provisório e está fácil de trocar

Tudo fica em `js/config.js`:

- **Fotos:** `imagens.hero`, `imagens.sobre`. Sem foto, o site mostra um quadro com o monograma "Vê" que já está no padrão da marca.
- **Eventos:** cada evento aceita uma foto. Sem foto, aparece a sigla do evento.
- **Resultados e bastidores:** as listas começam vazias e os blocos ficam escondidos. Basta preencher para aparecerem.
- **Mensagens do WhatsApp**, número e Instagram.

Textos longos (serviços, método, bio, perguntas) estão no `index.html`, marcados com comentários `EDITAR`.

Não usamos as imagens do site do Canva: não dá para confirmar quais são fotos dela e quais são elementos do Canva, e as fotos novas que ela vai mandar devem ter qualidade melhor. Se o Wallison quiser, dá para baixar as duas fotos dela do Canva e usar como provisórias.

## O que falta a cliente mandar

1. **Fotos dela** (prioridade): 1 retrato vertical para o topo, 1 foto de bastidor para o "Sobre", de preferência em alta resolução.
2. **Fotos dos eventos** (LBE, Conexão Social Media, Sebrae Play, Emprende BH) e o papel dela em cada um (palestrante, premiada, convidada, participante).
3. **Depoimentos e resultados** de 3 a 6 clientes, com nome, negócio, cidade e autorização para publicar. Prints de antes e depois ajudam muito.
4. **Confirmar o método:** ela tem um destaque "Método" no Instagram. Se o método dela tem outro nome ou outras etapas, trocamos.
5. **Confirmar a lista de serviços** e se algum deve sair (por exemplo, identidade visual ou mentoria).
6. **Bio:** revisar o texto do "Sobre", incluir formação, tempo de mercado e cidade, se ela quiser.
7. **Logo**, se existir. Hoje o site usa o monograma "Vê" criado pela TW.
8. **Domínio** (por exemplo `veronicaventura.com.br`) e quem vai registrar.

## Próximos passos sugeridos

1. Wallison apresenta o site à Verônica com as capturas em `capturas/`.
2. Com o OK, criar o repositório no GitHub (madeirawallison/veronicaventura) e publicar no GitHub Pages para ela navegar no celular.
3. Trocar placeholders conforme os materiais chegarem.
4. Registrar o domínio, apontar para o GitHub Pages e atualizar `og:url` e a imagem OG com o endereço completo.
5. Ligar o Meta Pixel e criar um anúncio simples de "análise de perfil gratuita" para profissionais da beleza em BH, apontando para o `#raio-x`.
6. Depois de 30 dias, medir cliques no WhatsApp por seção e ajustar.
