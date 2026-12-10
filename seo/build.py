import re, json, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from content import PAGES, REGION
ROOT = sys.argv[1]
SITE = "https://cyberdeepcore.com.br"
idx = open(os.path.join(ROOT, "index.html")).read()
H = idx[idx.index('  <!-- ===================================================== CABEÇALHO -->'):idx.index('  <main id="conteudo">')]
F = idx[idx.index('  <!-- ===================================================== RODAPÉ -->'):idx.index('  <!-- Botão flutuante de WhatsApp -->')]
WAF = idx[idx.index('  <!-- Botão flutuante de WhatsApp -->'):idx.index('  <!-- Scripts -->')]

def absolutize(s):
    s = re.sub(r'href="#(top|sobre|solucoes|abordagem|projetos|contato|modelos)"', r'href="/#\1"', s)
    s = re.sub(r'(href|src)="(assets/|catalogo\.html|privacidade\.html|index\.html)', r'\1="/\2', s)
    s = re.sub(r'href="((?:criacao-de-sites|sistemas-sob-medida|dashboards-e-bi|site-para-[a-z-]+)/)"', r'href="/\1"', s)
    s = s.replace('srcset="assets/', 'srcset="/assets/').replace(', assets/', ', /assets/')
    return s
H = absolutize(H); F = absolutize(F)
ARROW = '<span class="arrow" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M1 6h10M7 2l4 4-4 4" stroke="currentColor" stroke-width="1.2" fill="none"/></svg><svg viewBox="0 0 12 12"><path d="M1 6h10M7 2l4 4-4 4" stroke="currentColor" stroke-width="1.2" fill="none"/></svg></span>'
by_slug = {p["slug"]: p for p in PAGES}
strip = lambda h: re.sub(r"<[^>]+>", "", h)

for p in PAGES:
    url = f"{SITE}/{p['slug']}/"
    h1_txt = strip(p["h1"])
    feats = "\n".join(f'          <li class="feat" data-reveal style="--delay:{(i%3)*0.06:.2f}s"><span class="feat__n">{i+1:02d}</span><h3>{t}</h3><p>{d}</p></li>' for i,(t,d) in enumerate(p["features"]))
    types = "".join(f"<li>{t}</li>" for t in p["types"])
    faq = "\n".join(f'          <details><summary>{q}</summary><p>{a}</p></details>' for q,a in p["faq"])
    rel = "\n".join(f'          <li><a href="/{r}/"><span class="eyebrow">{by_slug[r]["kicker"]}</span><b>{strip(by_slug[r]["h1"])}</b><span class="go">Ver página →</span></a></li>' for r in p["related"])
    model_block = ""
    if p.get("model"):
        m = p["model"]
        model_block = f'''
    <section class="section" aria-labelledby="modelo-title">
      <div class="container">
        <div class="teaser" data-reveal>
          <div>
            <div class="section-label"><span class="section-label__index">DEMO</span><span class="section-label__line" aria-hidden="true"></span><span class="eyebrow">Modelo navegável</span></div>
            <h2 id="modelo-title">Veja um exemplo <span class="accent">funcionando.</span></h2>
            <p>Abra o modelo demonstrativo e teste como se fosse o site da sua empresa. Personalizamos tudo com a sua marca, cores, fotos e produtos.</p>
            <div class="btn-group"><a href="/modelos/{m}/" class="btn btn--primary"><span>Abrir o modelo</span>{ARROW}</a><a href="/catalogo.html" class="btn btn--outline"><span>Ver catálogo</span>{ARROW}</a></div>
          </div>
          <a href="/modelos/{m}/" class="svc-shot" aria-label="Abrir modelo demonstrativo">
            <img src="/assets/modelos/{m}.jpg" alt="Modelo demonstrativo de {p['kicker'].lower()}" loading="lazy" width="1280" height="800" />
          </a>
        </div>
      </div>
    </section>
'''
    ld = {"@context": "https://schema.org", "@graph": [
        {"@type": "Service", "@id": url + "#service", "name": p["service"], "serviceType": p["service"],
         "description": p["desc"], "url": url,
         "provider": {"@id": SITE + "/#organization"},
         "areaServed": {"@type": "Country", "name": "Brasil"}},
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Início", "item": SITE + "/"},
            {"@type": "ListItem", "position": 2, "name": p["kicker"], "item": url}]},
        {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q,a in p["faq"]]},
        {"@type": "Organization", "@id": SITE + "/#organization", "name": "CYBER DEEP CORE", "url": SITE + "/", "logo": SITE + "/assets/logo.png", "address": {"@type": "PostalAddress", "addressLocality": "Campinas", "addressRegion": "SP", "addressCountry": "BR"}},
    ]}
    wa_msg = f"Olá! Vim pela página \"{p['kicker']}\" do site da CYBER DEEP CORE e quero um orçamento."
    html = f'''<!DOCTYPE html>
<html lang="pt-BR" class="no-js">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>{p["title"]}</title>
  <meta name="description" content="{p["desc"]}" />
  <meta name="theme-color" content="#08090C" />
  <meta name="color-scheme" content="dark" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <link rel="canonical" href="{url}" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="pt_BR" />
  <meta property="og:site_name" content="CYBER DEEP CORE" />
  <meta property="og:url" content="{url}" />
  <meta property="og:title" content="{p["title"]}" />
  <meta property="og:description" content="{p["desc"]}" />
  <meta property="og:image" content="{SITE}/assets/{('modelos/' + p['model'] + '.jpg') if p.get('model') else 'og-image.png'}" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="icon" href="/assets/favicon-48.png" type="image/png" sizes="48x48" />
  <link rel="icon" href="/assets/favicon-32.png" type="image/png" sizes="32x32" />
  <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png" />
  <link rel="preload" href="/assets/fonts/space-grotesk.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="stylesheet" href="/css/style.css" />
  <script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
</head>
<body>
  <a href="#conteudo" class="skip-link">Pular para o conteúdo</a>
{H}  <main id="conteudo">
    <!-- Página de serviço: {p["kicker"]} — textos em /seo (gerador) ou edite aqui direto -->
    <section class="cat-hero svc-hero">
      <div class="bg-grid" aria-hidden="true"></div>
      <div class="cat-hero__glow" aria-hidden="true"></div>
      <div class="container" style="position:relative">
        <nav class="crumbs" aria-label="Você está em"><a href="/">Início</a><span aria-hidden="true">›</span><span>Serviços</span><span aria-hidden="true">›</span><span aria-current="page">{p["kicker"]}</span></nav>
        <h1 data-reveal style="--delay:.06s">{p["h1"]}</h1>
        <p data-reveal style="--delay:.12s">{p["lead"]}</p>
        <div class="btn-group" data-reveal style="--delay:.18s" style="margin-top:2rem">
          <a class="btn btn--primary" data-wa-msg="{wa_msg}" href="/#contato" target="_blank" rel="noopener noreferrer"><span>Pedir orçamento</span>{ARROW}</a>
          <a class="btn btn--outline" href="/#contato"><span>Formulário de contato</span>{ARROW}</a>
        </div>
        <ul class="cat-hero__chips" data-reveal style="--delay:.24s" aria-label="Atendimento"><li>Atendimento em todo o Brasil</li><li>Sede em Campinas-SP</li><li>WhatsApp integrado</li></ul>
      </div>
    </section>

    <section class="section" style="padding-top:2rem;border-top:0" aria-labelledby="intro-title">
      <div class="container svc-intro">
        <h2 id="intro-title" class="h2" data-reveal>{p["intro_h"]}</h2>
        <div class="svc-intro__text">{"".join(f'<p data-reveal style="--delay:{0.06*(i+1):.2f}s">{t}</p>' for i,t in enumerate(p["intro"]))}</div>
      </div>
    </section>

    <section class="section section--alt" aria-labelledby="feat-title">
      <div class="container">
        <div data-reveal><div class="section-label"><span class="section-label__index">01</span><span class="section-label__line" aria-hidden="true"></span><span class="eyebrow">O que está incluso</span></div></div>
        <h2 id="feat-title" class="h2" data-reveal style="--delay:.06s">Tudo o que o seu projeto <span class="muted">precisa.</span></h2>
        <ul class="feats">
{feats}
        </ul>
        <h3 class="svc-types__title" data-reveal>{p["types_h"]}</h3>
        <ul class="cat-hero__chips svc-types" data-reveal>{types}</ul>
      </div>
    </section>
{model_block}
    <section class="section" aria-labelledby="como-title">
      <div class="container">
        <div data-reveal><div class="section-label"><span class="section-label__index">02</span><span class="section-label__line" aria-hidden="true"></span><span class="eyebrow">Como funciona</span></div></div>
        <h2 id="como-title" class="h2" data-reveal style="--delay:.06s">Do primeiro contato <span class="muted">ao projeto no ar.</span></h2>
        <ol class="how">
          <li data-reveal><span>01</span><h3>Conversa e diagnóstico</h3><p>Entendemos o seu negócio, os objetivos e o que precisa ser resolvido.</p></li>
          <li data-reveal style="--delay:.06s"><span>02</span><h3>Proposta e projeto</h3><p>Escopo, prazo e investimento claros. Depois, desenho da solução com você.</p></li>
          <li data-reveal style="--delay:.12s"><span>03</span><h3>Entrega e evolução</h3><p>Publicamos, testamos e seguimos ao seu lado para evoluir quando precisar.</p></li>
        </ol>
      </div>
    </section>

    <section class="section section--alt" aria-labelledby="faq-title">
      <div class="container">
        <div data-reveal><div class="section-label"><span class="section-label__index">03</span><span class="section-label__line" aria-hidden="true"></span><span class="eyebrow">Perguntas frequentes</span></div></div>
        <h2 id="faq-title" class="h2" data-reveal style="--delay:.06s">Dúvidas sobre {p["kicker"].lower()}.</h2>
        <div class="faq-list">
{faq}
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="rel-title">
      <div class="container">
        <h2 id="rel-title" class="eyebrow" style="margin-bottom:1.5rem">Veja também</h2>
        <ul class="related">
{rel}
        </ul>
        <div class="cat-cta" data-reveal>
          <div><h2>Vamos conversar sobre o seu projeto?</h2><p>Atendemos empresas de todo o Brasil, com sede em Campinas-SP. Resposta rápida pelo WhatsApp.</p></div>
          <div class="btn-group"><a class="btn btn--primary" data-wa-msg="{wa_msg}" href="/#contato" target="_blank" rel="noopener noreferrer"><span>Falar no WhatsApp</span>{ARROW}</a></div>
        </div>
      </div>
    </section>
  </main>

{F}{WAF}  <script src="/js/config.js"></script>
  <script src="/js/main.js" defer></script>
  <script>
    (function () {{
      var n = String((window.CDC_CONFIG || {{}}).whatsapp || "").replace(/\\D/g, "");
      if (!n) return;
      document.querySelectorAll("[data-wa-msg]").forEach(function (a) {{ a.href = "https://wa.me/" + n + "?text=" + encodeURIComponent(a.getAttribute("data-wa-msg")); }});
    }})();
  </script>
</body>
</html>
'''
    html = html.replace('data-reveal style="--delay:.18s" style="margin-top:2rem"', 'data-reveal style="--delay:.18s;margin-top:2rem"')
    d = os.path.join(ROOT, p["slug"]); os.makedirs(d, exist_ok=True)
    open(os.path.join(d, "index.html"), "w").write(html)
    print("ok", p["slug"], len(html))
