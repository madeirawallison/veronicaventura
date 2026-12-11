/* Verônica Ventura · comportamento do site (5 páginas). Dados em js/config.js. */
(function () {
  "use strict";
  var C = window.SITE_CONFIG || {};
  document.documentElement.classList.add("js");

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function el(tag, cls, texto) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (texto != null) e.textContent = texto;
    return e;
  }

  /* ---------- WhatsApp e Instagram ---------- */
  var msgs = C.mensagens || {};
  function linkWa(texto) {
    return "https://wa.me/" + (C.whatsapp || "") + (texto ? "?text=" + encodeURIComponent(texto) : "");
  }
  function telefoneLegivel(n) {
    var d = String(n || "").replace(/^55/, "");
    return d.length === 11 ? "(" + d.slice(0, 2) + ") " + d.slice(2, 7) + "-" + d.slice(7) : n;
  }
  $$("[data-wa]").forEach(function (a) {
    a.href = linkWa(msgs[a.getAttribute("data-wa")] || msgs.padrao || "");
    a.target = "_blank";
    a.rel = "noopener";
    if (a.hasAttribute("data-wa-texto")) a.textContent = telefoneLegivel(C.whatsapp);
  });
  if (C.instagram) {
    $$("[data-insta]").forEach(function (a) {
      a.href = "https://www.instagram.com/" + C.instagram + "/";
      if (a.hasAttribute("data-insta-texto")) a.firstChild.textContent = "@" + C.instagram;
    });
  }

  /* ---------- Fotos principais ---------- */
  var imgs = C.imagens || {};
  $$("[data-img]").forEach(function (fig) {
    var src = imgs[fig.getAttribute("data-img")];
    if (!src) return;
    var img = new Image();
    img.alt = fig.getAttribute("data-alt") || "";
    img.decoding = "async";
    img.onload = function () { var p = $(".foto-provisoria", fig); if (p) p.remove(); };
    img.src = src;
    fig.insertBefore(img, fig.firstChild);
  });

  /* ---------- Eventos ---------- */
  $$('[data-lista="eventos"]').forEach(function (lista) {
    (C.eventos || []).forEach(function (ev) {
      var li = el("li", "evento revelar");
      var foto = el("div", "evento-foto");
      if (ev.foto) {
        var img = new Image();
        img.src = ev.foto; img.loading = "lazy";
        img.alt = ev.alt || ("Verônica Ventura no " + ev.nome);
        foto.appendChild(img);
      } else {
        var sig = el("span", "evento-sigla", ev.sigla || "");
        sig.setAttribute("aria-hidden", "true");
        foto.appendChild(sig);
      }
      var corpo = el("div", "evento-corpo");
      corpo.appendChild(el("h" + (lista.getAttribute("data-nivel") || "3"), null, ev.nome));
      if (ev.texto) corpo.appendChild(el("p", null, ev.texto));
      li.appendChild(foto); li.appendChild(corpo);
      lista.appendChild(li);
    });
  });

  function linkInsta(usuario, texto) {
    var a = el("a", null, texto);
    a.href = "https://www.instagram.com/" + String(usuario).replace(/^@/, "") + "/";
    a.target = "_blank"; a.rel = "noopener";
    a.appendChild(el("span", "sr-only", " (abre em nova aba)"));
    return a;
  }
  function mostrarBloco(nome) {
    $$('[data-bloco="' + nome + '"]').forEach(function (b) { b.hidden = false; });
  }

  /* ---------- Números da trajetória ---------- */
  var nums = C.numeros || [];
  if (nums.length) {
    $$('[data-lista="numeros"]').forEach(function (dl) {
      nums.forEach(function (n) {
        var d = el("div", "numero");
        d.appendChild(el("dt", null, n.rotulo));
        d.appendChild(el("dd", null, n.valor));
        dl.appendChild(d);
      });
      dl.hidden = false;
    });
  }

  /* ---------- Marcas que confiam ---------- */
  var marcas = C.marcas || [];
  if (marcas.length) {
    $$('[data-lista="marcas"]').forEach(function (ul) {
      marcas.forEach(function (m) {
        var li = el("li", "marca-item");
        if (m.logo) {
          var im = new Image(); im.src = m.logo; im.alt = m.nome || ""; im.loading = "lazy";
          li.appendChild(im);
        } else li.appendChild(el("span", "marca-texto", m.nome));
        ul.appendChild(li);
      });
    });
    mostrarBloco("marcas");
  }

  /* ---------- Portfólio: perfis ---------- */
  var perfis = C.perfis || [];
  if (perfis.length) {
    $$('[data-lista="perfis"]').forEach(function (ul) {
      perfis.forEach(function (p) {
        var li = el("li", "perfil revelar");
        var cab = el("div", "perfil-cabeca");
        var av = el("div", "perfil-avatar");
        if (p.avatar) { var im = new Image(); im.src = p.avatar; im.alt = ""; im.loading = "lazy"; av.appendChild(im); }
        else { av.textContent = (p.nome || p.usuario || "?").charAt(0); av.setAttribute("aria-hidden", "true"); }
        cab.appendChild(av);
        var id = el("div", "perfil-id");
        id.appendChild(el("h4", null, "@" + p.usuario));
        if (p.seguidores) {
          var seg = el("p", "perfil-seg");
          seg.appendChild(el("strong", null, p.seguidores));
          seg.appendChild(document.createTextNode(" seguidores"));
          id.appendChild(seg);
        }
        cab.appendChild(id);
        li.appendChild(cab);
        if (p.nicho) li.appendChild(el("p", "perfil-nicho", p.nicho));
        if (p.nome) li.appendChild(el("p", "perfil-nome", p.nome));
        if (p.bio) li.appendChild(el("p", "perfil-bio", p.bio));
        var posts = (p.posts || []).slice(0, 3);
        if (posts.length) {
          var g = el("div", "perfil-posts");
          posts.forEach(function (src) {
            var im = new Image(); im.src = src; im.alt = ""; im.loading = "lazy"; g.appendChild(im);
          });
          li.appendChild(g);
        }
        var a = linkInsta(p.usuario, "Ver perfil");
        a.className = "link-seta perfil-link";
        a.insertBefore(el("span", "sr-only", "@" + p.usuario + ": "), a.firstChild);
        li.appendChild(a);
        ul.appendChild(li);
      });
    });
    mostrarBloco("perfis");
    mostrarBloco("portfolio");
  }

  /* ---------- Portfólio: vídeos por nicho ---------- */
  var videos = (C.videos || []).filter(function (v) { return v && (v.arquivo || v.link); });
  var vdlg = $("#video-dialog"), vOrigem = null;
  if (videos.length) {
    $$('[data-lista="videos"]').forEach(function (ul) {
      videos.forEach(function (v) {
        var li = el("li", "revelar");
        var rotulo = [v.nicho, v.titulo].filter(Boolean).join(": ");
        var alvo;
        if (v.arquivo && vdlg && vdlg.showModal) {
          alvo = el("button", "video-item"); alvo.type = "button";
          alvo.setAttribute("aria-label", "Assistir vídeo: " + rotulo);
          alvo.addEventListener("click", function () {
            vOrigem = alvo;
            var vid = $("video", vdlg);
            vid.src = v.arquivo;
            $("figcaption", vdlg).textContent = rotulo;
            vdlg.showModal();
            var pr = vid.play(); if (pr && pr.catch) pr.catch(function () {});
          });
        } else {
          alvo = el("a", "video-item");
          alvo.href = v.link || v.arquivo; alvo.target = "_blank"; alvo.rel = "noopener";
          alvo.setAttribute("aria-label", "Assistir vídeo no Instagram: " + rotulo + " (abre em nova aba)");
        }
        if (v.capa) { var im = new Image(); im.src = v.capa; im.alt = ""; im.loading = "lazy"; alvo.appendChild(im); }
        else { var q = el("span", "video-provisorio", "Vê"); q.setAttribute("aria-hidden", "true"); alvo.appendChild(q); }
        var play = el("span", "video-play"); play.setAttribute("aria-hidden", "true");
        alvo.appendChild(play);
        var leg = el("span", "video-legenda"); leg.setAttribute("aria-hidden", "true");
        if (v.nicho) leg.appendChild(el("strong", null, v.nicho));
        if (v.titulo) leg.appendChild(el("span", null, v.titulo));
        alvo.appendChild(leg);
        li.appendChild(alvo); ul.appendChild(li);
      });
    });
    mostrarBloco("videos");
    mostrarBloco("portfolio");
  }
  if (vdlg) {
    // Para o vídeo e devolve o foco. Chamado no botão, no clique fora e no Esc (evento close).
    var limparVideo = function () {
      var vid = $("video", vdlg);
      if (vid.getAttribute("src")) { vid.pause(); vid.removeAttribute("src"); vid.load(); }
      if (vOrigem) { vOrigem.focus(); vOrigem = null; }
    };
    var fecharVideo = function () { if (vdlg.open) vdlg.close(); limparVideo(); };
    $(".lightbox-fechar", vdlg).addEventListener("click", fecharVideo);
    vdlg.addEventListener("click", function (e) { if (e.target === vdlg) fecharVideo(); });
    vdlg.addEventListener("close", limparVideo);
  }

  /* ---------- Perguntas extras (Contato) ---------- */
  var pergs = C.perguntas || [];
  $$('[data-lista="perguntas"]').forEach(function (faq) {
    pergs.forEach(function (q) {
      if (!q || !q.pergunta) return;
      var d = el("details");
      d.appendChild(el("summary", null, q.pergunta));
      d.appendChild(el("p", null, q.resposta || ""));
      faq.appendChild(d);
    });
  });

  /* ---------- Resultados ---------- */
  var res = C.resultados || [];
  if (res.length) {
    $$('[data-lista="resultados"]').forEach(function (lista) {
      res.forEach(function (r) {
        var f = el("figure", "resultado revelar");
        f.appendChild(el("blockquote", null, r.texto));
        var cap = el("figcaption");
        if (r.foto) { var im = new Image(); im.src = r.foto; im.alt = ""; im.loading = "lazy"; cap.appendChild(im); }
        var quem = el("span");
        quem.appendChild(el("strong", null, r.nome));
        var extra = [r.negocio, r.cidade].filter(Boolean).join(", ");
        if (extra) quem.appendChild(document.createTextNode(" · " + extra));
        if (r.instagram) {
          quem.appendChild(document.createTextNode(" · "));
          quem.appendChild(linkInsta(r.instagram, "@" + r.instagram));
        }
        cap.appendChild(quem); f.appendChild(cap); lista.appendChild(f);
      });
    });
    $$('[data-bloco="resultados"]').forEach(function (b) { b.hidden = false; });
  }

  /* ---------- Galeria + lightbox ---------- */
  var listaGal = $('[data-lista="galeria"]');
  var fotos = (C.galeria || []).filter(function (g) { return g && g.foto; });
  var dlg = $("#lightbox");
  var atual = 0, origem = null;

  function mostrar(i) {
    atual = (i + fotos.length) % fotos.length;
    var g = fotos[atual];
    var img = $("img", dlg);
    img.src = g.foto; img.alt = g.alt || "";
    $("figcaption", dlg).textContent = g.legenda || "";
  }
  if (listaGal) {
    if (fotos.length) {
      fotos.forEach(function (g, i) {
        var li = el("li", "revelar");
        var b = el("button", "galeria-item");
        b.type = "button";
        b.setAttribute("aria-label", "Ampliar foto: " + (g.alt || g.legenda || "foto " + (i + 1)));
        var im = new Image(); im.src = g.foto; im.alt = ""; im.loading = "lazy";
        b.appendChild(im);
        b.addEventListener("click", function () {
          if (!dlg || !dlg.showModal) { window.open(g.foto, "_blank"); return; }
          origem = b; mostrar(i); dlg.showModal();
        });
        li.appendChild(b); listaGal.appendChild(li);
      });
    } else {
      (C.galeriaProvisoria || []).forEach(function (rotulo) {
        var li = el("li", "revelar");
        var q = el("div", "galeria-provisoria");
        q.setAttribute("aria-hidden", "true");
        q.appendChild(el("span", "galeria-mono", "Vê"));
        q.appendChild(el("span", "foto-legenda", rotulo));
        li.appendChild(q); listaGal.appendChild(li);
      });
    }
  }
  if (dlg) {
    $(".lightbox-fechar", dlg).addEventListener("click", function () { dlg.close(); });
    $(".lightbox-ant", dlg).addEventListener("click", function () { mostrar(atual - 1); });
    $(".lightbox-prox", dlg).addEventListener("click", function () { mostrar(atual + 1); });
    dlg.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") mostrar(atual - 1);
      if (e.key === "ArrowRight") mostrar(atual + 1);
    });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("close", function () { if (origem) origem.focus(); });
  }

  /* ---------- Raio-x (início) ---------- */
  var raiox = $("#raiox-form");
  if (raiox) {
    var saida = $("#raiox-texto"), cta = $("#raiox-cta");
    raiox.addEventListener("change", function () {
      var marcados = $$("input:checked", raiox).map(function (i) { return i.value; });
      var n = marcados.length;
      if (!n) {
        saida.textContent = "Marque pelo menos um ponto para ver o seu resultado.";
        cta.href = linkWa(msgs.analise);
        return;
      }
      if (n <= 2) saida.textContent = n + (n === 1 ? " ponto marcado." : " pontos marcados.") + " São ajustes que uma análise resolve rápido. Vamos olhar juntas?";
      else if (n <= 4) saida.textContent = n + " pontos marcados. O seu perfil está escondendo parte do valor do seu negócio.";
      else saida.textContent = n + " pontos marcados. O seu Instagram está trabalhando contra você. Dá para virar esse jogo.";
      cta.href = linkWa((msgs.raioX || msgs.analise) + "\n- " + marcados.join("\n- ") + "\nMeu Instagram é: @");
    });
  }

  /* ---------- Formulário de contato ---------- */
  var form = $("#formulario");
  if (form) {
    var status = $("#form-status");
    // Serviço vindo do link "Quero este serviço" (contato.html?servico=...)
    var pedido = new URLSearchParams(location.search).get("servico");
    if (pedido) {
      $$("#f-servico option").forEach(function (o) { if (o.value === pedido) o.selected = true; });
    }
    var obrigatorios = [
      { campo: $("#f-nome"), erro: $("#f-nome-erro") },
      { campo: $("#f-insta"), erro: $("#f-insta-erro") }
    ];
    obrigatorios.forEach(function (o) {
      o.campo.addEventListener("input", function () {
        if (o.campo.value.trim()) { o.erro.hidden = true; o.campo.removeAttribute("aria-invalid"); }
      });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var primeiroErro = null;
      obrigatorios.forEach(function (o) {
        var vazio = !o.campo.value.trim();
        o.erro.hidden = !vazio;
        if (vazio) { o.campo.setAttribute("aria-invalid", "true"); primeiroErro = primeiroErro || o.campo; }
        else o.campo.removeAttribute("aria-invalid");
      });
      if (primeiroErro) {
        status.textContent = "Confira os campos marcados.";
        primeiroErro.focus();
        return;
      }
      var insta = $("#f-insta").value.trim().replace(/^https?:\/\/(www\.)?instagram\.com\//i, "").replace(/\/.*$/, "").replace(/^@?/, "@");
      var linhas = [
        msgs.formulario || msgs.padrao,
        "Nome: " + $("#f-nome").value.trim(),
        "Instagram: " + insta
      ];
      if ($("#f-area").value) linhas.push("Área: " + $("#f-area").value);
      linhas.push("Interesse: " + $("#f-servico").value);
      if ($("#f-msg").value.trim()) linhas.push("Mensagem: " + $("#f-msg").value.trim());
      var link = linkWa(linhas.join("\n"));
      window.open(link, "_blank", "noopener");
      status.textContent = "";
      var p = el("span", null, "Abrimos o WhatsApp com a sua mensagem. Se não abriu, ");
      var a = el("a", null, "toque aqui para enviar");
      a.href = link; a.target = "_blank"; a.rel = "noopener";
      status.appendChild(p); status.appendChild(a); status.appendChild(document.createTextNode("."));
      if (window.fbq) window.fbq("track", "Lead");
    });
  }

  /* ---------- Menu mobile ---------- */
  var btn = $(".menu-btn"), menu = $("#menu");
  var mq = window.matchMedia("(min-width: 1024px)");
  function fecharMenu(focar) {
    btn.setAttribute("aria-expanded", "false");
    $(".menu-btn-texto", btn).textContent = "Menu";
    menu.classList.remove("aberto");
    document.body.classList.remove("menu-aberto");
    if (focar) btn.focus();
  }
  function abrirMenu() {
    btn.setAttribute("aria-expanded", "true");
    $(".menu-btn-texto", btn).textContent = "Fechar";
    menu.classList.add("aberto");
    document.body.classList.add("menu-aberto");
    var primeiro = $("a", menu); if (primeiro) primeiro.focus();
  }
  if (btn && menu) {
    btn.addEventListener("click", function () {
      if (btn.getAttribute("aria-expanded") === "true") fecharMenu(false); else abrirMenu();
    });
    document.addEventListener("keydown", function (e) {
      if (!menu.classList.contains("aberto")) return;
      if (e.key === "Escape") fecharMenu(true);
      if (e.key === "Tab") {
        var focaveis = [btn].concat($$("a", menu));
        var ini = focaveis[0], fim = focaveis[focaveis.length - 1];
        if (e.shiftKey && document.activeElement === ini) { e.preventDefault(); fim.focus(); }
        else if (!e.shiftKey && document.activeElement === fim) { e.preventDefault(); ini.focus(); }
      }
    });
    var aoMudar = function () { if (mq.matches) fecharMenu(false); };
    if (mq.addEventListener) mq.addEventListener("change", aoMudar); else mq.addListener(aoMudar);
  }

  /* ---------- Botão flutuante (aparece depois do topo da página) ---------- */
  var flut = $(".wa-flutuante");
  var topoPagina = $("main > section");
  if (flut && topoPagina && "IntersectionObserver" in window) {
    new IntersectionObserver(function (ents) {
      flut.classList.toggle("visivel", !ents[0].isIntersecting);
    }).observe(topoPagina);
  } else if (flut) flut.classList.add("visivel");

  /* ---------- Revelar ao rolar ---------- */
  var reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var alvos = $$(".cabeca-secao, .servico, .etapa, .etapa-d, .passos li, .frases li, .nicho, .faq, .resumo-servicos li, .revelar");
  if (!reduz && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("visto"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    alvos.forEach(function (a) { a.classList.add("revelar"); io.observe(a); });
  } else {
    alvos.forEach(function (a) { a.classList.add("visto"); });
  }

  /* ---------- Ano ---------- */
  var ano = $("#ano");
  if (ano) ano.textContent = new Date().getFullYear();

  /* ---------- Meta Pixel (opcional) ---------- */
  if (C.metaPixelId) {
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", C.metaPixelId);
    window.fbq("track", "PageView");
    $$("[data-wa]").forEach(function (a) { a.addEventListener("click", function () { window.fbq("track", "Contact"); }); });
  }
})();
