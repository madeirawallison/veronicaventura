# Proposta · Site da Verônica Ventura

Preparado pela TW Estratégia Digital em dezembro de 2026. **Plano Profissional** (hospedagem R$ 89/mês, criação e manutenção grátis, domínio incluso): até 5 páginas, formulário de contato e galeria, Google Meu Negócio configurado e 3 atualizações por mês.

No ar (provisório): https://madeirawallison.github.io/veronicaventura/

## A ideia

Hoje a Verônica usa um site no Canva com três blocos (gestão de redes, serviços e análise de perfil), todos apontando para o WhatsApp. Ele funciona como cartão de visita, mas não convence: não explica o método, não mostra provas e não diferencia a Vê de qualquer social media.

O novo site parte da frase que ela já usa na bio:

> Sua marca tem algo a mostrar. A gente faz ver.

A cliente da Vê não tem um problema de qualidade, tem um problema de visibilidade da qualidade. O site leva a visitante a se reconhecer nessa dor, entender que existe um método e dar o primeiro passo mais fácil possível: **pedir uma análise do perfil pelo WhatsApp**.

O conceito visual é o **visor de câmera** (os quatro cantos de enquadramento). Paleta, tipografia e tom de voz em `MARCA.md`.

## As 5 páginas

| Página | Arquivo | Conteúdo | Papel na venda |
| --- | --- | --- | --- |
| Início | `index.html` | Hero, manifesto, raio-x do perfil, resumo dos 6 serviços, método em 4 etapas, eventos, CTA | Gera identificação e leva à análise |
| Serviços | `servicos.html` | 6 serviços com "o que inclui" e "para quem é", nichos atendidos | Mostra o que ela faz e para quem; cada serviço leva ao formulário já preenchido |
| Método | `metodo.html` | Enxergar, Posicionar, Mostrar, Medir e ajustar, com o que a cliente recebe em cada etapa; como funciona a análise | Prova que existe processo, não improviso |
| Sobre a Vê | `sobre.html` | Bio, valores, eventos e palcos, resultados de clientes, **galeria** com ampliação de foto | Autoridade e proximidade |
| Contato | `contato.html` | **Formulário de contato** (nome, Instagram, área, serviço, mensagem), canais, perguntas frequentes | Converte quem ainda tem dúvida |

Recursos de conversão:

- CTA "Quero uma análise do meu perfil" em todas as páginas, com mensagem pronta para o WhatsApp `55 31 99847-1638`.
- Raio-x no início: a visitante marca o que trava o perfil e a mensagem já chega com o diagnóstico.
- Formulário de contato que monta a mensagem e abre o WhatsApp da Vê (não precisa de servidor nem de e-mail).
- Botão flutuante de WhatsApp em todas as páginas.
- Campo para Meta Pixel (`metaPixelId` em `js/config.js`): registra "Contact" nos cliques do WhatsApp e "Lead" no envio do formulário.

Padrões técnicos: celular primeiro, sem rolagem horizontal, WCAG AA (contraste, foco visível, skip link, `<main>`, títulos em ordem, alvos de 44 px, menu mobile com Esc e foco preso, `prefers-reduced-motion`, erros de formulário anunciados), espaçamento em base 4, meta description, Open Graph e canonical por página, `sitemap.xml`.

## O que é provisório e está fácil de trocar

Tudo em `js/config.js`:

- **Fotos:** `imagens.hero`, `imagens.sobre`. Sem foto, aparece o quadro com o monograma "Vê".
- **Galeria:** lista `galeria` com foto, descrição e legenda. Vazia, mostra 6 quadros provisórios.
- **Eventos:** cada evento aceita foto. Sem foto, aparece a sigla.
- **Resultados:** começa vazia e o bloco fica escondido.
- **Mensagens do WhatsApp**, número e Instagram.

Textos longos ficam em cada página, marcados com comentários `EDITAR`.

## O que falta a cliente mandar

1. **Fotos dela** (prioridade): 1 retrato vertical para o início, 1 foto de bastidor para o "Sobre".
2. **Galeria:** de 6 a 12 fotos de bastidores, eventos, gravações e rotina.
3. **Fotos dos eventos** (LBE, Conexão Social Media, Sebrae Play, Emprende BH) e o papel dela em cada um.
4. **Depoimentos e resultados** de 3 a 6 clientes, com autorização para publicar.
5. **Confirmar o método** e a lista de serviços.
6. **Bio:** revisar o "Sobre" (formação, tempo de mercado, cidade).
7. **Logo**, se existir.
8. **Google Meu Negócio:** acesso (ou convite como administrador) ao perfil da empresa no Google, ou os dados para criar: nome, categoria, endereço ou área de atendimento, horário e fotos.

## Domínio

`veronicaventura.com.br` está livre no Registro.br (consulta de 10/12/2026). Precisa ser registrado no CPF ou CNPJ dela. Depois: arquivo `CNAME`, DNS para o GitHub Pages e troca do endereço base nas 5 páginas e no `sitemap.xml`.

## Próximos passos

1. Apresentar o site e as capturas de `capturas/` à Verônica.
2. Registrar o domínio e ligar ao site.
3. Trocar placeholders conforme os materiais chegarem (conta nas 3 atualizações do mês).
4. Configurar o Google Meu Negócio.
5. Ligar o Meta Pixel e testar um anúncio de "análise de perfil" para profissionais da beleza apontando para o raio-x.
