/* Agência Vê.R · comportamento do site (página única). Dados em js/config.js. */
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
  function img(src, alt) {
    var i = new Image(); i.src = src; i.alt = alt || ""; i.loading = "lazy"; i.decoding = "async";
    return i;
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
  function abrirFora(a) { a.target = "_blank"; a.rel = "noopener"; }
  $$("[data-wa]").forEach(function (a) {
    a.href = linkWa(msgs[a.getAttribute("data-wa")] || msgs.padrao || "");
    abrirFora(a);
    if (a.hasAttribute("data-wa-texto")) a.textContent = telefoneLegivel(C.whatsapp);
  });
  $$("[data-servico]").forEach(function (a) {
    var s = a.getAttribute("data-servico");
    a.href = linkWa((msgs.servico || msgs.padrao || "").replace("{servico}", s));
    abrirFora(a);
    a.appendChild(el("span", "sr-only", ": " + s + " (abre o WhatsApp)"));
  });
  if (C.instagram) {
    $$("[data-insta]").forEach(function (a) {
      a.href = "https://www.instagram.com/" + C.instagram + "/";
      if (a.hasAttribute("data-insta-texto")) a.firstChild.textContent = "@" + C.instagram;
    });
  }
  function linkInsta(usuario, texto) {
    var a = el("a", null, texto);
    a.href = "https://www.instagram.com/" + String(usuario).replace(/^@/, "") + "/";
    abrirFora(a);
    a.appendChild(el("span", "sr-only", " (abre em nova aba)"));
    return a;
  }

  /* ---------- Fotos ---------- */
  var imgs = C.imagens || {};
  $$("[data-img]").forEach(function (fig) {
    var src = imgs[fig.getAttribute("data-img")];
    if (!src) return;
    var i = img(src, fig.getAttribute("data-alt"));
    i.loading = "eager";
    i.onload = function () { var p = $(".foto-provisoria", fig); if (p) p.remove(); };
    fig.insertBefore(i, fig.firstChild);
  });

  /* ---------- Eventos (etiquetas) ---------- */
  $$('[data-lista="eventos"]').forEach(function (ul) {
    (C.eventos || []).forEach(function (ev) { ul.appendChild(el("li", null, typeof ev === "string" ? ev : ev.nome)); });
  });

  /* ---------- Modo rascunho ----------
     Com SITE_CONFIG.rascunho = true, cada bloco sem dados mostra um exemplo
     apagado e o aviso "Espaço reservado". Com false, bloco sem dados some. */
  var RASC = !!C.rascunho;
  var AMOSTRAS = {
    numeros: [
      { valor: "00", rotulo: "anos de marketing" },
      { valor: "+00", rotulo: "marcas atendidas" },
      { valor: "00", rotulo: "estados atendidos" }
    ],
    marcas: [{ nome: "Logo 1" }, { nome: "Logo 2" }, { nome: "Logo 3" }, { nome: "Logo 4" }, { nome: "Logo 5" }],
    perfis: [
      { usuario: "perfil.da.cliente", nome: "Nome da cliente", nicho: "Estética", seguidores: "00 mil",
        bio: "Aqui aparece a bio do perfil\ne o que mudou com o trabalho da agência." },
      { usuario: "perfil.da.cliente", nome: "Nome da cliente", nicho: "Serviços", seguidores: "00 mil",
        bio: "Foto, @, seguidores e até 3 posts\nde cada cliente atendida." },
      { usuario: "perfil.da.cliente", nome: "Nome da cliente", nicho: "Negócio local", seguidores: "00 mil",
        bio: "Cada card leva direto\npara o Instagram da cliente." }
    ],
    videos: [
      { nicho: "Estética", titulo: "Reel produzido" }, { nicho: "Serviços", titulo: "Reel produzido" },
      { nicho: "Gastronomia", titulo: "Reel produzido" }, { nicho: "Moda", titulo: "Reel produzido" }
    ],
    resultados: [
      { nome: "Nome da cliente", negocio: "Negócio", cidade: "Cidade",
        texto: "Aqui entra o depoimento de uma cliente, contando como estava a marca antes e o que mudou com a Vê.R." },
      { nome: "Nome da cliente", negocio: "Negócio", cidade: "Cidade",
        texto: "Pode ser um print de conversa, um áudio transcrito ou um resultado com número." }
    ],
    perguntas: [
      { pergunta: "Tem fidelidade ou contrato mínimo?", resposta: "Resposta da Vê.R em breve." },
      { pergunta: "Qual o horário de atendimento?", resposta: "Resposta da Vê.R em breve." },
      { pergunta: "Como eu acompanho as entregas e aprovo os posts?", resposta: "Resposta da Vê.R em breve." }
    ]
  };
  var AVISOS = {
    numeros: "Números reais da trajetória da agência.",
    marcas: "Logos das marcas atendidas, com autorização.",
    perfis: "Perfis de clientes que a agência cuida, com autorização.",
    videos: "Reels produzidos pela agência, separados por nicho.",
    resultados: "Depoimentos reais de clientes.",
    perguntas: "Respostas comerciais que a Vê.R vai enviar."
  };
  function dados(nome, filtro) {
    var l = (C[nome] || []).filter(filtro || Boolean);
    if (l.length) return { lista: l, amostra: false };
    return { lista: RASC ? AMOSTRAS[nome] : [], amostra: RASC };
  }
  function avisar(nome, alvo, antesDe) {
    var p = el("p", "rascunho-aviso");
    p.appendChild(el("strong", null, "Espaço reservado. "));
    p.appendChild(document.createTextNode(AVISOS[nome]));
    (antesDe || alvo).parentNode.insertBefore(p, antesDe || alvo);
    alvo.classList.add("rascunho");
  }
  function mostrarBloco(nome) {
    $$('[data-bloco="' + nome + '"]').forEach(function (b) { b.hidden = false; });
  }

  /* ---------- Números ---------- */
  var dNums = dados("numeros");
  if (dNums.lista.length) {
    $$('[data-lista="numeros"]').forEach(function (dl) {
      if (dNums.amostra) avisar("numeros", dl);
      dNums.lista.forEach(function (n) {
        var d = el("div", "numero");
        d.appendChild(el("dt", null, n.rotulo));
        d.appendChild(el("dd", null, n.valor));
        dl.appendChild(d);
      });
      dl.hidden = false;
    });
  }

  /* ---------- Marcas ---------- */
  var dMarcas = dados("marcas");
  if (dMarcas.lista.length) {
    $$('[data-lista="marcas"]').forEach(function (ul) {
      if (dMarcas.amostra) avisar("marcas", ul);
      dMarcas.lista.forEach(function (m) {
        var li = el("li", "marca-item");
        if (m.logo) li.appendChild(img(m.logo, m.nome));
        else li.appendChild(el("span", "marca-texto", m.nome));
        ul.appendChild(li);
      });
    });
    mostrarBloco("marcas");
  }

  /* ---------- Portfólio: perfis ---------- */
  var dPerfis = dados("perfis");
  if (dPerfis.lista.length) {
    $$('[data-lista="perfis"]').forEach(function (ul) {
      if (dPerfis.amostra) avisar("perfis", ul);
      dPerfis.lista.forEach(function (p) {
        var li = el("li", "perfil revelar");
        var cab = el("div", "perfil-cabeca");
        var av = el("div", "perfil-avatar");
        if (p.avatar) av.appendChild(img(p.avatar));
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
          posts.forEach(function (src) { g.appendChild(img(src)); });
          li.appendChild(g);
        }
        if (dPerfis.amostra) li.appendChild(el("span", "link-seta perfil-link", "Ver perfil"));
        else {
          var a = linkInsta(p.usuario, "Ver perfil");
          a.className = "link-seta perfil-link";
          a.insertBefore(el("span", "sr-only", "@" + p.usuario + ": "), a.firstChild);
          li.appendChild(a);
        }
        ul.appendChild(li);
      });
    });
    mostrarBloco("perfis"); mostrarBloco("portfolio");
  }

  /* ---------- Portfólio: vídeos ---------- */
  var dVideos = dados("videos", function (v) { return v && (v.arquivo || v.link); });
  var vdlg = $("#video-dialog"), vOrigem = null;
  if (dVideos.lista.length) {
    $$('[data-lista="videos"]').forEach(function (ul) {
      if (dVideos.amostra) avisar("videos", ul);
      dVideos.lista.forEach(function (v) {
        var li = el("li", "revelar");
        var rotulo = [v.nicho, v.titulo].filter(Boolean).join(": ");
        var alvo;
        if (dVideos.amostra) {
          alvo = el("div", "video-item");
        } else if (v.arquivo && vdlg && vdlg.showModal) {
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
          alvo.href = v.link || v.arquivo; abrirFora(alvo);
          alvo.setAttribute("aria-label", "Assistir vídeo no Instagram: " + rotulo + " (abre em nova aba)");
        }
        if (v.capa) alvo.appendChild(img(v.capa));
        else { var q = el("span", "video-provisorio"); q.setAttribute("aria-hidden", "true"); alvo.appendChild(q); }
        var play = el("span", "video-play"); play.setAttribute("aria-hidden", "true");
        alvo.appendChild(play);
        var leg = el("span", "video-legenda"); leg.setAttribute("aria-hidden", "true");
        if (v.nicho) leg.appendChild(el("strong", null, v.nicho));
        if (v.titulo) leg.appendChild(el("span", null, v.titulo));
        alvo.appendChild(leg);
        li.appendChild(alvo); ul.appendChild(li);
      });
    });
    mostrarBloco("videos"); mostrarBloco("portfolio");
  }
  if (vdlg) {
    // Para o vídeo e devolve o foco (botão, clique fora e Esc).
    var limparVideo = function () {
      var vid = $("video", vdlg);
      if (vid.getAttribute("src")) { vid.pause(); vid.removeAttribute("src"); vid.load(); }
      if (vOrigem) { vOrigem.focus(); vOrigem = null; }
    };
    var fecharVideo = function () { if (vdlg.open) vdlg.close(); limparVideo(); };
    $(".video-fechar", vdlg).addEventListener("click", fecharVideo);
    vdlg.addEventListener("click", function (e) { if (e.target === vdlg) fecharVideo(); });
    vdlg.addEventListener("close", limparVideo);
  }

  /* ---------- Depoimentos ---------- */
  var dRes = dados("resultados");
  if (dRes.lista.length) {
    $$('[data-lista="resultados"]').forEach(function (lista) {
      if (dRes.amostra) avisar("resultados", lista);
      dRes.lista.forEach(function (r) {
        var f = el("figure", "resultado revelar");
        f.appendChild(el("blockquote", null, r.texto));
        var cap = el("figcaption");
        if (r.foto) cap.appendChild(img(r.foto));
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
    mostrarBloco("resultados"); mostrarBloco("portfolio");
  }

  /* ---------- Perguntas extras ---------- */
  var dPergs = dados("perguntas");
  $$('[data-lista="perguntas"]').forEach(function (faq) {
    if (dPergs.amostra) {
      var marca = el("span"); faq.appendChild(marca);
      avisar("perguntas", faq, marca); marca.remove();
      faq.classList.remove("rascunho");
    }
    dPergs.lista.forEach(function (q) {
      if (!q || !q.pergunta) return;
      var d = el("details", dPergs.amostra ? "rascunho" : null);
      d.appendChild(el("summary", null, q.pergunta));
      d.appendChild(el("p", null, q.resposta || ""));
      faq.appendChild(d);
    });
  });

  /* ---------- Se você se identifica ---------- */
  var raiox = $("#raiox-form");
  if (raiox) {
    var saida = $("#raiox-texto"), cta = $("#raiox-cta");
    raiox.addEventListener("change", function () {
      var marcados = $$("input:checked", raiox).map(function (i) { return i.value; });
      var n = marcados.length;
      if (!n) {
        saida.textContent = "Marque pelo menos um ponto.";
        cta.href = linkWa(msgs.analise);
        return;
      }
      saida.textContent = n === 1 ? "1 ponto marcado. Vamos olhar juntas?" :
        n + " pontos marcados. Tem muito mais no seu negócio do que o perfil mostra hoje.";
      cta.href = linkWa((msgs.raioX || msgs.analise) + "\n- " + marcados.join("\n- ") + "\nMeu Instagram é: @");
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
    // Link de âncora fecha o menu
    $$("a", menu).forEach(function (a) {
      a.addEventListener("click", function () { if (!mq.matches) fecharMenu(false); });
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

  /* ---------- Botão flutuante (depois do topo) ---------- */
  var flut = $(".wa-flutuante"), hero = $(".hero");
  if (flut && hero && "IntersectionObserver" in window) {
    new IntersectionObserver(function (ents) {
      flut.classList.toggle("visivel", !ents[0].isIntersecting);
    }).observe(hero);
  } else if (flut) flut.classList.add("visivel");

  /* ---------- Revelar ao rolar ---------- */
  var reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var alvos = $$(".servico, .passos li, .faq details, .revelar");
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
    $$("[data-wa], [data-servico], #raiox-cta").forEach(function (a) { a.addEventListener("click", function () { window.fbq("track", "Contact"); }); });
  }
})();
