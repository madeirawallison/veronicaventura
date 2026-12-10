# Site Verônica Ventura

Site institucional de uma página da Verônica Ventura (@veronicaventura.mkt). HTML, CSS e JS puros, sem build.

- `index.html`: estrutura e textos longos (procure os comentários `EDITAR`).
- `js/config.js`: WhatsApp, Instagram, mensagens, fotos, eventos, resultados e bastidores. **Comece por aqui.**
- `css/style.css`: estilos e tokens (paleta, tipografia, espaçamento base 4).
- `MARCA.md`: identidade visual e tom de voz.
- `PROPOSTA.md`: ideia, estrutura e o que falta a cliente mandar.
- `og/og-card.html`: fonte da imagem de compartilhamento `img/og.png`.
- `capturas/`: capturas do site em 1440, 1024, 768 e 600 px.

## Regerar a imagem de compartilhamento

```powershell
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --disable-gpu --hide-scrollbars --virtual-time-budget=5000 --window-size=1200,630 --screenshot="$PWD\img\og.png" "file:///$PWD/og/og-card.html"
```

Layout e desenvolvimento por @twestrategiadigital.
