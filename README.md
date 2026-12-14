# Site Agência Vê.R (Verônica Ventura)

Site da Agência Vê.R, agência de marketing da Verônica Ventura, em https://veronicaventura.com.br. HTML, CSS e JS puros, sem build.

- **Raiz (index.html)**: página provisória "em construção" com WhatsApp e Instagram.
- **homologacao/**: o site completo em aprovação, fora do Google (noindex e robots.txt). Ao lançar: mover o conteúdo de homologacao/ para a raiz, tirar o noindex, trocar /homologacao/ por / no head e no 404.html e liberar no robots.txt.

Dentro de homologacao/:

- `index.html`: o site inteiro, em seções (topo com 2 caminhos, marcas, "Se você se identifica", serviços, portfólio, como funciona, fundadora, dúvidas, contato). Procure os comentários `EDITAR`.
  O endereço (`veronicaventura.com.br/homologacao/`) está no `<head>`.
- `js/config.js`: WhatsApp, Instagram, mensagens de cada botão, foto da fundadora, eventos e os blocos de prova: números, marcas, perfis (portfólio), vídeos, depoimentos (resultados) e perguntas extras. Com `rascunho: true` os blocos sem material aparecem como "Espaço reservado"; com `false`, bloco vazio some. **Comece por aqui.**
- `css/style.css`: estilos e tokens (paleta oficial, tipografia, espaçamento base 4).
- `img/marca/`: logo e símbolo (PNG extraídos da apresentação; trocar pelos vetoriais quando chegarem).
- `MARCA.md`: como a identidade foi aplicada.
- `PROPOSTA.md`: estrutura e o que falta a cliente mandar.
- `og/og-card.html`: fonte da imagem de compartilhamento `img/og.png`.
- `capturas/`: captura da página inteira em 1440 px.

## Regerar a imagem de compartilhamento

```powershell
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --disable-gpu --hide-scrollbars --virtual-time-budget=6000 --window-size=1200,630 --screenshot="$PWD\img\og.png" "file:///$PWD/og/og-card.html"
```

Layout e desenvolvimento por @twestrategiadigital.
