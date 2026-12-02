/* ==========================================================================
   MODELOS — comportamento compartilhado
   - Barra "Modelo demonstrativo" e botões [data-want] → WhatsApp da CYBER DEEP CORE
   - Botões [data-demo] (agendar, encomendar…) → aviso explicando o que fariam
   - Animações [data-reveal] e menu mobile
   O nome do modelo vem de <body data-model="...">.
   ========================================================================== */
(function () {
  "use strict";
  var CFG = window.CDC_CONFIG || {};
  var model = document.body.getAttribute("data-model") || "este modelo";

  function waUrl(text) {
    var n = String(CFG.whatsapp || "").replace(/\D/g, "");
    return n ? "https://wa.me/" + n + "?text=" + encodeURIComponent(text) : "../../index.html#contato";
  }
  var wantMsg = "Olá! Vi o modelo de site \"" + model + "\" no catálogo da CYBER DEEP CORE e quero um site assim para o meu negócio.";

  // Barra de demonstração (inserida no topo)
  var bar = document.createElement("div");
  bar.className = "demo-bar";
  bar.innerHTML =
    '<a class="demo-bar__back" href="../../catalogo.html">← Catálogo de modelos</a>' +
    '<span class="demo-bar__label">Modelo demonstrativo · <b></b> · nomes e preços fictícios</span>' +
    '<a class="demo-bar__cta" data-want target="_blank" rel="noopener noreferrer">Quero um site assim</a>';
  bar.querySelector("b").textContent = model;
  document.body.insertBefore(bar, document.body.firstChild);

  document.querySelectorAll("[data-want]").forEach(function (a) {
    a.href = waUrl(wantMsg);
    if (!a.target) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
  });

  // Aviso para ações de demonstração
  var toast = document.createElement("div");
  toast.className = "demo-toast";
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");
  toast.innerHTML = '<strong></strong><span></span><div class="demo-toast__row"><a target="_blank" rel="noopener noreferrer">Quero um site assim</a><button type="button">Continuar vendo</button></div>';
  document.body.appendChild(toast);
  toast.querySelector("a").href = waUrl(wantMsg);
  var timer;
  toast.querySelector("button").addEventListener("click", function () { toast.classList.remove("is-on"); });
  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-demo]");
    if (!el) return;
    e.preventDefault();
    toast.querySelector("strong").textContent = "Este é um modelo demonstrativo";
    toast.querySelector("span").textContent = el.getAttribute("data-demo") || "No seu site, este botão funcionaria de verdade.";
    toast.classList.add("is-on");
    clearTimeout(timer);
    timer = setTimeout(function () { toast.classList.remove("is-on"); }, 7000);
  });

  // Revelação ao rolar
  var els = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (el) { io.observe(el); });
  } else els.forEach(function (el) { el.classList.add("is-in"); });

  // Menu mobile
  var toggle = document.querySelector(".nav-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = document.body.classList.toggle("is-menu-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    document.querySelectorAll(".nav a").forEach(function (a) {
      a.addEventListener("click", function () { document.body.classList.remove("is-menu-open"); toggle.setAttribute("aria-expanded", "false"); });
    });
  }

  // Ano
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
