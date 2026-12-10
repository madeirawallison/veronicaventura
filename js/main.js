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
