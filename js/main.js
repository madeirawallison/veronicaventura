/* Verônica Ventura · comportamento do site. Dados em js/config.js. */
(function () {
  "use strict";
  var C = window.SITE_CONFIG || {};
  var doc = document.documentElement;
  doc.classList.add("js");

  /* ---------- WhatsApp e Instagram ---------- */
  function linkWa(texto) {
    return "https://wa.me/" + (C.whatsapp || "") + (texto ? "?text=" + encodeURIComponent(texto) : "");
  }
  var msgs = C.mensagens || {};
  document.querySelectorAll("[data-wa]").forEach(function (a) {
    var chave = a.getAttribute("data-wa");
    a.href = linkWa(msgs[chave] || msgs.padrao || "");
    a.target = "_blank";
    a.rel = "noopener";
  });
  if (C.instagram) {
    document.querySelectorAll("[data-insta]").forEach(function (a) {
      a.href = "https://www.instagram.com/" + C.instagram + "/";
    });
  }

  /* ---------- Fotos ---------- */
  var imgs = C.imagens || {};
  document.querySelectorAll("[data-img]").forEach(function (fig) {
    var src = imgs[fig.getAttribute("data-img")];
    if (!src) return;
    var img = new Image();
    img.alt = fig.getAttribute("data-alt") || "";
    img.decoding = "async";
    img.onload = function () {
      var p = fig.querySelector(".foto-provisoria");
      if (p) p.remove();
    };
    img.src = src;
    fig.insertBefore(img, fig.firstChild);
  });

  /* ---------- Provas ---------- */
  function el(tag, cls, texto) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (texto != null) e.textContent = texto;
    return e;
  }

  var listaEventos = document.getElementById("lista-eventos");
  (C.eventos || []).forEach(function (ev) {
    var li = el("li", "evento revelar");
    var foto = el("div", "evento-foto");
    if (ev.foto) {
      var img = new Image();
      img.src = ev.foto;
      img.alt = ev.alt || ("Verônica Ventura no " + ev.nome);
      img.loading = "lazy";
      foto.appendChild(img);
    } else {
      var sig = el("span", "evento-sigla", ev.sigla || "");
      sig.setAttribute("aria-hidden", "true");
      foto.appendChild(sig);
    }
    var corpo = el("div", "evento-corpo");
    corpo.appendChild(el("h4", null, ev.nome));
    if (ev.texto) corpo.appendChild(el("p", null, ev.texto));
    li.appendChild(foto);
    li.appendChild(corpo);
    listaEventos.appendChild(li);
  });

  var res = C.resultados || [];
  if (res.length) {
    var listaRes = document.getElementById("lista-resultados");
    res.forEach(function (r) {
      var f = el("figure", "resultado revelar");
      f.appendChild(el("blockquote", null, r.texto));
      var cap = el("figcaption");
      if (r.foto) {
        var im = new Image();
        im.src = r.foto; im.alt = ""; im.loading = "lazy";
        cap.appendChild(im);
      }
      var quem = el("span");
      quem.appendChild(el("strong", null, r.nome));
      var extra = [r.negocio, r.cidade].filter(Boolean).join(", ");
      if (extra) quem.appendChild(document.createTextNode(" · " + extra));
      cap.appendChild(quem);
      f.appendChild(cap);
      listaRes.appendChild(f);
    });
    document.getElementById("bloco-resultados").hidden = false;
  }

  var bast = C.bastidores || [];
  if (bast.length) {
    var listaB = document.getElementById("lista-bastidores");
    bast.forEach(function (b) {
      var li = el("li", "revelar");
      var im = new Image();
      im.src = b.foto; im.alt = b.alt || ""; im.loading = "lazy";
      li.appendChild(im);
      listaB.appendChild(li);
    });
    document.getElementById("bloco-bastidores").hidden = false;
  }

  /* ---------- Raio-x ---------- */
  var form = document.getElementById("raiox-form");
  if (form) {
    var saida = document.getElementById("raiox-texto");
    var cta = document.getElementById("raiox-cta");
    var atualizar = function () {
      var marcados = Array.prototype.slice.call(form.querySelectorAll("input:checked")).map(function (i) { return i.value; });
      var n = marcados.length;
      if (n === 0) {
        saida.textContent = "Marque pelo menos um ponto para ver o seu resultado.";
        cta.href = linkWa(msgs.analise);
        return;
      }
      if (n <= 2) saida.textContent = n + (n === 1 ? " ponto marcado." : " pontos marcados.") + " São ajustes que uma análise resolve rápido. Vamos olhar juntas?";
      else if (n <= 4) saida.textContent = n + " pontos marcados. O seu perfil está escondendo parte do valor do seu negócio.";
      else saida.textContent = n + " pontos marcados. O seu Instagram está trabalhando contra você. Dá para virar esse jogo.";
      var texto = (msgs.raioX || msgs.analise) + "\n- " + marcados.join("\n- ") + "\nMeu Instagram é: @";
      cta.href = linkWa(texto);
    };
    form.addEventListener("change", atualizar);
  }

  /* ---------- Menu mobile ---------- */
  var btn = document.querySelector(".menu-btn");
  var menu = document.getElementById("menu");
  var mq = window.matchMedia("(min-width: 1024px)");
  function fecharMenu(focarBotao) {
    btn.setAttribute("aria-expanded", "false");
    btn.querySelector(".menu-btn-texto").textContent = "Menu";
    menu.classList.remove("aberto");
    document.body.classList.remove("menu-aberto");
    if (focarBotao) btn.focus();
  }
  function abrirMenu() {
    btn.setAttribute("aria-expanded", "true");
    btn.querySelector(".menu-btn-texto").textContent = "Fechar";
    menu.classList.add("aberto");
    document.body.classList.add("menu-aberto");
    var primeiro = menu.querySelector("a");
    if (primeiro) primeiro.focus();
  }
  if (btn && menu) {
    btn.addEventListener("click", function () {
      if (btn.getAttribute("aria-expanded") === "true") fecharMenu(false); else abrirMenu();
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a") && !mq.matches) fecharMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("aberto")) fecharMenu(true);
      // Mantém o foco dentro do menu aberto (botão + links)
      if (e.key === "Tab" && menu.classList.contains("aberto")) {
        var focaveis = [btn].concat(Array.prototype.slice.call(menu.querySelectorAll("a")));
        var primeiro = focaveis[0], ultimo = focaveis[focaveis.length - 1];
        if (e.shiftKey && document.activeElement === primeiro) { e.preventDefault(); ultimo.focus(); }
        else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primeiro.focus(); }
      }
    });
    var aoMudar = function () { if (mq.matches) fecharMenu(false); };
    if (mq.addEventListener) mq.addEventListener("change", aoMudar); else mq.addListener(aoMudar);
  }

  /* ---------- Botão flutuante ---------- */
  var flut = document.querySelector(".wa-flutuante");
  var hero = document.getElementById("inicio");
  if (flut && hero && "IntersectionObserver" in window) {
    new IntersectionObserver(function (ents) {
      flut.classList.toggle("visivel", !ents[0].isIntersecting);
    }).observe(hero);
  } else if (flut) {
    flut.classList.add("visivel");
  }

  /* ---------- Revelar ao rolar ---------- */
  var reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var alvos = document.querySelectorAll(".cabeca-secao, .servico, .etapa, .frases li, .nicho, .faq, .sobre-texto, .revelar");
  if (!reduz && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("visto"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    alvos.forEach(function (a) { a.classList.add("revelar"); io.observe(a); });
  } else {
    alvos.forEach(function (a) { a.classList.add("visto"); });
  }

  /* ---------- Ano ---------- */
  var ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();

  /* ---------- Meta Pixel (opcional) ---------- */
  if (C.metaPixelId) {
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", C.metaPixelId);
    window.fbq("track", "PageView");
    document.querySelectorAll("[data-wa]").forEach(function (a) {
      a.addEventListener("click", function () { window.fbq("track", "Contact"); });
    });
  }
})();
