/* ==========================================================================
   CYBER DEEP CORE — Interações do site
   --------------------------------------------------------------------------
   01. Utilidades e configuração
   02. Contatos (WhatsApp / e-mail / redes) a partir de config.js
   03. Cabeçalho, seção ativa e menu mobile
   04. Revelação ao rolar ([data-reveal])
   05. Spotlight nos cards
   06. Timeline da abordagem
   07. Ecossistema interativo
   08. Projetos (abas)
   09. Manifesto (palavras + batidas)
   10. Formulário de contato
   11. Ano no rodapé
   ========================================================================== */
(function () {
  "use strict";

  /* 01. Utilidades -------------------------------------------------------- */
  var CFG = window.CDC_CONFIG || {};
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.remove("no-js");

  function whatsappUrl(message) {
    var number = String(CFG.whatsapp || "").replace(/\D/g, "");
    if (!number) return null;
    return "https://wa.me/" + number + "?text=" + encodeURIComponent(message || CFG.whatsappMessage || "");
  }

  /* 02. Contatos ---------------------------------------------------------- */
  // Botões de WhatsApp: [data-whatsapp] recebe o link; some se não houver número.
  $$("[data-whatsapp]").forEach(function (el) {
    var url = whatsappUrl();
    if (!url) { el.remove(); return; }
    el.href = url;
  });
  // E-mail: [data-email] recebe mailto e texto; [data-email-block] some se vazio.
  $$("[data-email]").forEach(function (el) {
    if (!CFG.email) return;
    el.href = "mailto:" + CFG.email;
    el.textContent = CFG.email;
  });
  if (!CFG.email) $$("[data-email-block]").forEach(function (el) { el.remove(); });
  // Redes sociais no rodapé
  var socialBox = $("#footer-social");
  if (socialBox) {
    var entries = Object.keys(CFG.social || {}).filter(function (k) { return CFG.social[k]; });
    if (!entries.length) socialBox.remove();
    else {
      var ul = $("ul", socialBox);
      entries.forEach(function (k) {
        var li = document.createElement("li");
        li.innerHTML = '<a target="_blank" rel="noopener noreferrer"></a>';
        li.firstChild.href = CFG.social[k];
        li.firstChild.textContent = k;
        ul.appendChild(li);
      });
    }
  }

  /* 03. Cabeçalho --------------------------------------------------------- */
  var header = $(".header");
  if (header) {
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 24); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Seção ativa no menu
    var navLinks = $$(".nav a");
    var sections = navLinks.map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); }).filter(Boolean);
    if ("IntersectionObserver" in window && sections.length) {
      var navIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          navLinks.forEach(function (a) {
            var on = a.getAttribute("href") === "#" + e.target.id;
            a.classList.toggle("is-active", on);
            if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
          });
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      sections.forEach(function (s) { navIO.observe(s); });
    }

    // Menu mobile (ESC fecha, foco preso dentro do menu)
    var toggle = $(".menu-toggle");
    var menu = $("#mobile-menu");
    var setMenu = function (open) {
      header.classList.toggle("is-open", open);
      document.body.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
      menu.setAttribute("aria-hidden", String(!open));
      $$("a", menu).forEach(function (a) { a.tabIndex = open ? 0 : -1; });
      if (open) { var first = $("a", menu); if (first) first.focus(); }
    };
    if (toggle && menu) {
      setMenu(false);
      toggle.addEventListener("click", function () { setMenu(!header.classList.contains("is-open")); });
      $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
      document.addEventListener("keydown", function (e) {
        if (!header.classList.contains("is-open")) return;
        if (e.key === "Escape") { setMenu(false); toggle.focus(); }
        if (e.key === "Tab") {
          var f = [toggle].concat($$("a", menu));
          var first = f[0], last = f[f.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      });
    }
  }

  /* 04. Revelação ao rolar ------------------------------------------------ */
  var revealEls = $$("[data-reveal], .beats li");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); revealIO.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -10% 0px" });
    revealEls.forEach(function (el) { revealIO.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* 05. Spotlight --------------------------------------------------------- */
  $$(".spotlight").forEach(function (el) {
    el.addEventListener("pointermove", function (e) {
      var r = el.getBoundingClientRect();
      el.style.setProperty("--mx", e.clientX - r.left + "px");
      el.style.setProperty("--my", e.clientY - r.top + "px");
    });
  });

  /* 06. Timeline ---------------------------------------------------------- */
  var timeline = $(".timeline");
  if (timeline) {
    var fill = $(".timeline__fill", timeline);
    var steps = $$(".step", timeline);
    var desktop = window.matchMedia("(min-width: 1024px)");
    var updateTimeline = function () {
      var r = timeline.getBoundingClientRect();
      var vh = window.innerHeight;
      // progresso de 0 a 1 entre "topo a 75% da tela" e "base a 55% da tela"
      var start = vh * 0.75, end = vh * 0.55;
      var p = (start - r.top) / (r.height + start - end);
      p = Math.max(0, Math.min(1, p));
      fill.style.transform = desktop.matches ? "scaleX(" + p + ")" : "scaleY(" + p + ")";
      var reached = Math.min(steps.length, Math.floor(p * steps.length + 0.35));
      steps.forEach(function (s, i) { s.classList.toggle("is-on", reached > i); });
    };
    updateTimeline();
    window.addEventListener("scroll", updateTimeline, { passive: true });
    window.addEventListener("resize", updateTimeline);
  }

  /* 07. Ecossistema ------------------------------------------------------- */
  var ECO_NODES = [
    { id: "apps", label: "Aplicações", desc: "Interfaces web e mobile que colocam processos nas mãos de quem opera." },
    { id: "systems", label: "Sistemas", desc: "Núcleos de regra de negócio, cadastros e fluxos centrais da operação." },
    { id: "data", label: "Dados", desc: "Camada única e organizada de informação, origem confiável para decisões." },
    { id: "dashboards", label: "Dashboards", desc: "Leitura visual e estratégica do que acontece, em tempo adequado." },
    { id: "ops", label: "Gestão operacional", desc: "Acompanhamento de rotinas, tarefas, SLAs e responsabilidades." },
    { id: "finance", label: "Inteligência financeira", desc: "Indicadores, fluxo de caixa, resultados e visão de margem." },
    { id: "infra", label: "Infraestrutura", desc: "Servidores, nuvem e ambientes que sustentam tudo com estabilidade." },
    { id: "integrations", label: "Integrações", desc: "APIs e conectores que fazem ferramentas diferentes conversarem." },
    { id: "web", label: "Websites", desc: "Presença digital conectada à operação, não isolada dela." },
    { id: "automation", label: "Automação", desc: "Tarefas repetitivas executadas por regras, com rastreabilidade." },
  ];
  var ECO_LINKS = [
    ["apps", "systems"], ["systems", "data"], ["data", "dashboards"], ["dashboards", "finance"],
    ["finance", "ops"], ["ops", "automation"], ["automation", "integrations"], ["integrations", "systems"],
    ["infra", "systems"], ["infra", "web"], ["web", "apps"], ["integrations", "web"], ["data", "finance"],
  ];
  var ecoMap = $("#eco-map");
  if (ecoMap) {
    var SIZE = 600, C = SIZE / 2, R = 228, NS = "http://www.w3.org/2000/svg";
    var pos = {};
    ECO_NODES.forEach(function (n, i) {
      var a = (-90 + i * (360 / ECO_NODES.length)) * (Math.PI / 180);
      pos[n.id] = { x: C + Math.cos(a) * R, y: C + Math.sin(a) * R, a: a };
    });
    var svgEl = function (tag, attrs, parent) {
      var el = document.createElementNS(NS, tag);
      Object.keys(attrs).forEach(function (k) { el.setAttribute(k, attrs[k]); });
      if (parent) parent.appendChild(el);
      return el;
    };
    var svg = svgEl("svg", { viewBox: "0 0 " + SIZE + " " + SIZE, "aria-hidden": "true" });
    var defs = svgEl("defs", {}, svg);
    var grad = svgEl("radialGradient", { id: "eco-core" }, defs);
    svgEl("stop", { offset: "0%", "stop-color": "#4D8DFF", "stop-opacity": ".45" }, grad);
    svgEl("stop", { offset: "100%", "stop-color": "#4D8DFF", "stop-opacity": "0" }, grad);
    svgEl("circle", { cx: C, cy: C, r: R, fill: "none", stroke: "#F5F7FA", "stroke-opacity": ".07" }, svg);
    svgEl("circle", { cx: C, cy: C, r: R * 0.62, fill: "none", stroke: "#F5F7FA", "stroke-opacity": ".05", "stroke-dasharray": "2 6", class: "spin-slower" }, svg);
    svgEl("circle", { cx: C, cy: C, r: 150, fill: "url(#eco-core)" }, svg);

    var linkEls = ECO_LINKS.map(function (l) {
      var pa = pos[l[0]], pb = pos[l[1]];
      var mx = (pa.x + pb.x) / 2, my = (pa.y + pb.y) / 2;
      var cx = mx + (C - mx) * 0.35, cy = my + (C - my) * 0.35;
      return { a: l[0], b: l[1], el: svgEl("path", { d: "M" + pa.x + " " + pa.y + " Q" + cx + " " + cy + " " + pb.x + " " + pb.y, fill: "none", class: "eco-link" }, svg) };
    });
    var rayEls = {};
    ECO_NODES.forEach(function (n) {
      var p = pos[n.id];
      rayEls[n.id] = svgEl("path", { id: "ray-" + n.id, d: "M" + C + " " + C + " L" + p.x + " " + p.y, "stroke-dasharray": "2 5", class: "eco-ray dash-flow" }, svg);
      var dot = svgEl("circle", { r: "2", fill: "#7FB0FF", class: "data-packet" }, svg);
      var anim = svgEl("animateMotion", {
        dur: (2.6 + (n.label.length % 5) * 0.4) + "s", repeatCount: "indefinite",
        keyPoints: n.id.length % 2 ? "0;1" : "1;0", keyTimes: "0;1", calcMode: "linear",
      }, dot);
      svgEl("mpath", { href: "#ray-" + n.id }, anim);
    });
    var core = svgEl("g", { transform: "translate(" + C + " " + C + ")" }, svg);
    svgEl("rect", { x: -34, y: -34, width: 68, height: 68, transform: "rotate(45)", fill: "#0B0E13", stroke: "#F5F7FA", "stroke-opacity": ".35" }, core);
    svgEl("rect", { x: -22, y: -22, width: 44, height: 44, transform: "rotate(45)", fill: "none", stroke: "#4D8DFF", "stroke-opacity": ".7" }, core);
    svgEl("rect", { x: -8, y: -8, width: 16, height: 16, transform: "rotate(45)", fill: "#4D8DFF" }, core);
    svgEl("circle", { r: 58, fill: "none", stroke: "#4D8DFF", "stroke-opacity": ".25", class: "pulse" }, core);
    ecoMap.appendChild(svg);

    // Nós (botões acessíveis sobre o SVG)
    var nodeBtns = {};
    ECO_NODES.forEach(function (n, i) {
      var p = pos[n.id];
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "eco-node";
      btn.setAttribute("aria-label", n.label);
      btn.style.left = (p.x / SIZE) * 100 + "%";
      btn.style.top = (p.y / SIZE) * 100 + "%";
      var num = String(i + 1).padStart(2, "0");
      btn.innerHTML = '<span class="eco-node__dot">' + num + '</span><span class="eco-node__label"></span>';
      var label = btn.lastChild;
      label.textContent = n.label;
      var cos = Math.cos(p.a);
      if (cos > 0.2) Object.assign(label.style, { left: "100%", top: "50%", transform: "translateY(-50%)" });
      else if (cos < -0.2) Object.assign(label.style, { right: "100%", top: "50%", transform: "translateY(-50%)" });
      else if (p.y < C) Object.assign(label.style, { bottom: "100%", left: "50%", transform: "translateX(-50%)" });
      else Object.assign(label.style, { top: "100%", left: "50%", transform: "translateX(-50%)" });
      ["click", "mouseenter", "focus"].forEach(function (ev) { btn.addEventListener(ev, function () { selectEco(n.id, true); }); });
      ecoMap.appendChild(btn);
      nodeBtns[n.id] = btn;
    });

    // Lista (essencial no mobile)
    var list = $("#eco-list");
    var listBtns = {};
    ECO_NODES.forEach(function (n, i) {
      var li = document.createElement("li");
      li.innerHTML = '<button type="button"><span class="num">' + String(i + 1).padStart(2, "0") + "</span><span></span></button>";
      li.querySelector("span + span").textContent = n.label;
      li.firstChild.addEventListener("click", function () { selectEco(n.id, true); });
      list.appendChild(li);
      listBtns[n.id] = li.firstChild;
    });

    var panelBody = $("#eco-body"), panelTitle = $("#eco-title-node"), panelDesc = $("#eco-desc"), panelChips = $("#eco-chips"), panelCount = $("#eco-count");
    var active = null, interacted = false;

    function selectEco(id, byUser) {
      if (byUser) interacted = true;
      if (id === active) return;
      active = id;
      var linked = {}; linked[id] = true;
      ECO_LINKS.forEach(function (l) { if (l[0] === id) linked[l[1]] = true; if (l[1] === id) linked[l[0]] = true; });
      linkEls.forEach(function (l) {
        var on = l.a === id || l.b === id;
        l.el.setAttribute("stroke", on ? "#4D8DFF" : "#F5F7FA");
        l.el.setAttribute("stroke-opacity", on ? "0.75" : "0.08");
        l.el.setAttribute("stroke-width", on ? "1.2" : "1");
      });
      ECO_NODES.forEach(function (n) {
        var isActive = n.id === id;
        rayEls[n.id].setAttribute("stroke", isActive ? "#7FB0FF" : "#F5F7FA");
        rayEls[n.id].setAttribute("stroke-opacity", isActive ? "0.8" : linked[n.id] ? "0.25" : "0.1");
        nodeBtns[n.id].classList.toggle("is-active", isActive);
        nodeBtns[n.id].classList.toggle("is-linked", !!linked[n.id] && !isActive);
        nodeBtns[n.id].setAttribute("aria-pressed", String(isActive));
        listBtns[n.id].setAttribute("aria-pressed", String(isActive));
      });
      var idx = ECO_NODES.findIndex(function (n) { return n.id === id; });
      var node = ECO_NODES[idx];
      panelBody.classList.add("is-swapping");
      setTimeout(function () {
        panelTitle.textContent = node.label;
        panelDesc.textContent = node.desc;
        panelCount.textContent = String(idx + 1).padStart(2, "0") + " / " + ECO_NODES.length;
        panelChips.innerHTML = "";
        ECO_NODES.forEach(function (n) {
          if (n.id === id || !linked[n.id]) return;
          var li = document.createElement("li"); li.textContent = n.label; panelChips.appendChild(li);
        });
        var coreChip = document.createElement("li"); coreChip.className = "chip--core"; coreChip.textContent = "Núcleo CDC"; panelChips.appendChild(coreChip);
        panelBody.classList.remove("is-swapping");
      }, reduceMotion ? 0 : 200);
    }
    selectEco("data", false);

    // Ciclo automático até o usuário interagir (só com a seção visível)
    var ecoVisible = false;
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) { ecoVisible = e[0].isIntersecting; }, { rootMargin: "-20% 0px -20% 0px" }).observe(ecoMap);
    }
    if (!reduceMotion) {
      setInterval(function () {
        if (interacted || !ecoVisible) return;
        var i = ECO_NODES.findIndex(function (n) { return n.id === active; });
        selectEco(ECO_NODES[(i + 1) % ECO_NODES.length].id, false);
      }, 3200);
    }
  }

  /* 08. Projetos ---------------------------------------------------------- */
  var tabs = $$('[role="tab"]');
  if (tabs.length) {
    var counter = $("#project-counter");
    var current = 0;
    var showProject = function (i, focus) {
      current = (i + tabs.length) % tabs.length;
      tabs.forEach(function (t, k) {
        var on = k === current;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
      });
      if (counter) counter.textContent = "0" + (current + 1);
      if (focus) tabs[current].focus();
    };
    tabs.forEach(function (t, i) { t.addEventListener("click", function () { showProject(i); }); });
    $('[role="tablist"]').addEventListener("keydown", function (e) {
      var map = { ArrowRight: current + 1, ArrowDown: current + 1, ArrowLeft: current - 1, ArrowUp: current - 1, Home: 0, End: tabs.length - 1 };
      if (e.key in map) { e.preventDefault(); showProject(map[e.key], true); }
    });
    var prev = $("#project-prev"), next = $("#project-next");
    if (prev) prev.addEventListener("click", function () { showProject(current - 1); });
    if (next) next.addEventListener("click", function () { showProject(current + 1); });
    showProject(0);
  }

  /* 09. Manifesto --------------------------------------------------------- */
  var manifesto = $("#manifesto-text");
  if (manifesto) {
    // Quebra os parágrafos em palavras que acendem conforme a rolagem
    $$("p", manifesto).forEach(function (p) {
      var words = p.textContent.trim().split(/\s+/);
      p.innerHTML = "";
      words.forEach(function (w) { var s = document.createElement("span"); s.className = "w"; s.textContent = w; p.appendChild(s); p.appendChild(document.createTextNode(" ")); });
    });
    var wordEls = $$(".w", manifesto);
    var updateWords = function () {
      if (reduceMotion) { wordEls.forEach(function (w) { w.style.opacity = 1; }); return; }
      var r = manifesto.getBoundingClientRect(), vh = window.innerHeight;
      var start = vh * 0.7, end = vh * 0.6;
      var p = Math.max(0, Math.min(1, (start - r.top) / (r.height + start - end)));
      wordEls.forEach(function (w, i) {
        var s = (i / wordEls.length) * 0.9;
        var o = Math.max(0, Math.min(1, (p - s) / 0.1));
        w.style.opacity = (0.14 + o * 0.86).toFixed(3);
      });
    };
    updateWords();
    window.addEventListener("scroll", updateWords, { passive: true });
    window.addEventListener("resize", updateWords);
    $$(".beats li").forEach(function (li, i) { li.querySelector("span").style.transitionDelay = i * 0.18 + "s"; });
  }

  /* 10. Formulário -------------------------------------------------------- */
  var form = $("#contact-form");
  if (form) {
    var FIELDS = ["name", "company", "email", "phone", "segment", "solution", "message"];
    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    var touched = {};
    var validateField = function (f, v) {
      v = (v || "").trim();
      switch (f) {
        case "name": return v.length < 2 ? "Informe seu nome." : "";
        case "company": return v.length < 2 ? "Informe o nome da empresa." : "";
        case "email": return !v ? "Informe seu e-mail." : !EMAIL_RE.test(v) ? "E-mail inválido." : "";
        case "phone": var d = v.replace(/\D/g, ""); return d.length < 10 || d.length > 15 ? "Informe um telefone/WhatsApp com DDD." : "";
        case "segment": return !v ? "Selecione o segmento." : "";
        case "solution": return !v ? "Selecione o tipo de solução." : "";
        case "message": return v.length < 20 ? "Descreva o projeto em pelo menos 20 caracteres." : "";
      }
      return "";
    };
    var maskPhone = function (v) {
      var d = v.replace(/\D/g, "").slice(0, 13);
      if (d.length > 11) return "+" + d.slice(0, 2) + " (" + d.slice(2, 4) + ") " + d.slice(4, 9) + "-" + d.slice(9);
      if (d.length <= 2) return d.length ? "(" + d : "";
      if (d.length <= 6) return "(" + d.slice(0, 2) + ") " + d.slice(2);
      if (d.length <= 10) return "(" + d.slice(0, 2) + ") " + d.slice(2, 6) + "-" + d.slice(6);
      return "(" + d.slice(0, 2) + ") " + d.slice(2, 7) + "-" + d.slice(7);
    };
    var showError = function (f, msg) {
      var input = form.elements[f];
      var wrap = input.closest(".field");
      var err = $(".field__error", wrap);
      wrap.classList.toggle("has-error", !!msg);
      input.setAttribute("aria-invalid", String(!!msg));
      if (msg) {
        if (!err) { err = document.createElement("p"); err.className = "field__error"; err.id = "e-" + f; err.setAttribute("role", "alert"); wrap.appendChild(err); }
        err.textContent = msg;
        input.setAttribute("aria-describedby", err.id);
      } else if (err) { err.remove(); input.removeAttribute("aria-describedby"); }
    };
    var values = function () {
      var o = {};
      FIELDS.concat(["website"]).forEach(function (f) { o[f] = (form.elements[f].value || "").trim(); });
      return o;
    };
    FIELDS.forEach(function (f) {
      var input = form.elements[f];
      input.addEventListener("input", function () {
        if (f === "phone") input.value = maskPhone(input.value);
        if (input.tagName === "SELECT") input.classList.toggle("is-empty", !input.value);
        if (touched[f]) showError(f, validateField(f, input.value));
        updateWaLink();
      });
      input.addEventListener("change", function () { if (input.tagName === "SELECT") input.classList.toggle("is-empty", !input.value); });
      input.addEventListener("blur", function () { touched[f] = true; showError(f, validateField(f, input.value)); });
    });

    // "Enviar via WhatsApp" leva os dados já preenchidos
    var waForm = $("#wa-form");
    var updateWaLink = function () {
      if (!waForm) return;
      var d = values();
      var lines = [CFG.whatsappMessage || "", ""];
      if (d.name) lines.push("Nome: " + d.name);
      if (d.company) lines.push("Empresa: " + d.company);
      if (d.segment) lines.push("Segmento: " + d.segment);
      if (d.solution) lines.push("Solução: " + d.solution);
      if (d.message) lines.push("Projeto: " + d.message);
      waForm.href = whatsappUrl(lines.join("\n").trim()) || "#";
    };
    if (waForm && !whatsappUrl()) waForm.remove(); else updateWaLink();

    var alertBox = $("#form-alert");
    var submitBtn = $('button[type="submit"]', form);
    var setAlert = function (msg) {
      if (!msg) { alertBox.hidden = true; return; }
      alertBox.hidden = false;
      alertBox.innerHTML = "<strong></strong><span></span>";
      alertBox.firstChild.textContent = msg;
      alertBox.lastChild.textContent = whatsappUrl() ? "Você também pode enviar as mesmas informações pelo WhatsApp." : CFG.email ? "Ou escreva para " + CFG.email + "." : "";
    };

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var d = values();
      var firstBad = null;
      FIELDS.forEach(function (f) {
        touched[f] = true;
        var msg = validateField(f, d[f]);
        showError(f, msg);
        if (msg && !firstBad) firstBad = f;
      });
      if (firstBad) { form.elements[firstBad].focus(); return; }
      if (d.website) { showSuccess(d.name); return; } // honeypot preenchido → bot

      submitBtn.disabled = true;
      submitBtn.setAttribute("aria-busy", "true");
      $("span", submitBtn).textContent = "Enviando…";
      setAlert("");

      fetch(CFG.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          "Nome": d.name, "Empresa": d.company, "E-mail": d.email, "Telefone/WhatsApp": d.phone,
          "Segmento": d.segment, "Tipo de solução": d.solution, "Descrição do projeto": d.message,
          _replyto: d.email, _subject: "Novo projeto — " + d.company + " (" + d.solution + ")",
          _template: "table", _captcha: "false", _honey: d.website,
        }),
      })
        .then(function (res) { return res.json().catch(function () { return {}; }).then(function (j) { return { ok: res.ok, j: j }; }); })
        .then(function (r) {
          if (r.ok && (r.j.success === true || r.j.success === "true")) showSuccess(d.name);
          else setAlert("Não foi possível enviar agora. Tente novamente em instantes.");
        })
        .catch(function () { setAlert("Falha de conexão. Verifique sua internet e tente novamente."); })
        .then(function () {
          submitBtn.disabled = false;
          submitBtn.removeAttribute("aria-busy");
          $("span", submitBtn).textContent = "Iniciar um projeto";
        });
    });

    var successBox = $("#form-success");
    var showSuccess = function (name) {
      form.hidden = true;
      successBox.hidden = false;
      $("#success-name").textContent = (name || "").split(" ")[0];
      successBox.focus();
    };
    $("#form-reset").addEventListener("click", function () {
      form.reset();
      touched = {};
      FIELDS.forEach(function (f) { showError(f, ""); });
      $$("select", form).forEach(function (s) { s.classList.add("is-empty"); });
      successBox.hidden = true;
      form.hidden = false;
      updateWaLink();
    });

    // "Iniciar um projeto" (fora do formulário) leva ao primeiro campo
    $$("[data-focus-form]").forEach(function (b) {
      b.addEventListener("click", function () {
        form.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
        setTimeout(function () { form.elements.name.focus({ preventScroll: true }); }, 500);
      });
    });
  }

  /* 11. Ano --------------------------------------------------------------- */
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
