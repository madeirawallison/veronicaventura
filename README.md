# Site Verônica Ventura

Site institucional da Verônica Ventura (@veronicaventura.mkt), plano Profissional: 5 páginas. HTML, CSS e JS puros, sem build.

- `index.html`, `servicos.html`, `metodo.html`, `sobre.html`, `contato.html`: as 5 páginas (procure os comentários `EDITAR`).
  O cabeçalho e o rodapé se repetem nas 5: ao mudar o menu ou o rodapé, mude em todas.
  O endereço base (`madeirawallison.github.io/veronicaventura`) está no `<head>` de cada página e no `sitemap.xml`.
- `js/config.js`: WhatsApp, Instagram, mensagens, fotos, eventos, depoimentos (resultados), galeria e os blocos de prova: números, marcas, perfis (portfólio), vídeos por nicho e perguntas extras. Bloco com lista vazia não aparece no site. **Comece por aqui.**
- `css/style.css`: estilos e tokens (paleta, tipografia, espaçamento base 4).
- `MARCA.md`: identidade visual e tom de voz.
- `PROPOSTA.md`: ideia, estrutura e o que falta a cliente mandar.
- `og/og-card.html`: fonte da imagem de compartilhamento `img/og.png`.
- `capturas/`: capturas das 5 páginas em 1440 e 600 px.

## Regerar a imagem de compartilhamento

```powershell
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --disable-gpu --hide-scrollbars --virtual-time-budget=5000 --window-size=1200,630 --screenshot="$PWD\img\og.png" "file:///$PWD/og/og-card.html"
```

Layout e desenvolvimento por @twestrategiadigital.
