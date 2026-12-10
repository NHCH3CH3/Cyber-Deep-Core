"""Gera site-html/catalogo.html (apresentação do catálogo de modelos).
Uso: python3 seo/build_catalog.py site-html"""
import re, os, sys, json
ROOT = sys.argv[1]
idx = open(os.path.join(ROOT, "index.html")).read()
H = idx[idx.index('  <!-- ===================================================== CABEÇALHO -->'):idx.index('  <main id="conteudo">')]
F = idx[idx.index('  <!-- ===================================================== RODAPÉ -->'):idx.index('  <!-- Botão flutuante de WhatsApp -->')]
WAF = idx[idx.index('  <!-- Botão flutuante de WhatsApp -->'):idx.index('  <!-- Scripts -->')]
relink = lambda s: re.sub(r'href="#(top|sobre|solucoes|abordagem|projetos|contato)"', r'href="index.html#\1"', s)
H = relink(H).replace('<li><a href="catalogo.html">Modelos</a></li>', '<li><a href="catalogo.html" class="is-active" aria-current="page">Modelos</a></li>', 1)
F = relink(F)
ARROW = '<span class="arrow" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M1 6h10M7 2l4 4-4 4" stroke="currentColor" stroke-width="1.2" fill="none"/></svg><svg viewBox="0 0 12 12"><path d="M1 6h10M7 2l4 4-4 4" stroke="currentColor" stroke-width="1.2" fill="none"/></svg></span>'
label = lambda i, t: f'<div class="section-label"><span class="section-label__index">{i}</span><span class="section-label__line" aria-hidden="true"></span><span class="eyebrow">{t}</span></div>'

# slug, nicho, título, objetivo de negócio, descrição, recursos, cores, página de serviço
MODELS = [
 ("bolo-de-pote", "Bolos de pote", "Pedidos prontos, sem troca de mensagens.", "Aumentar o valor de cada pedido", "O cliente monta a caixa, vê o total e envia o pedido fechado. Calculadora de potes para festas e empresas.", ["Monte sua caixa", "Calculadora de festa", "Pedido no WhatsApp"], ["#fff8ec", "#6c3bd1", "#ffb81f"], "site-para-bolo-de-pote", True),
 ("confeitaria", "Confeitaria", "Um cardápio que vende por você.", "Transformar vitrine em encomenda", "Cardápio por categorias, “Monte seu bolo” interativo e encomendas organizadas direto no WhatsApp.", ["Cardápio online", "Monte seu bolo", "Encomendas"], ["#fff6f1", "#ff7aa8", "#3d2220"], "site-para-confeitaria", False),
 ("salao-de-beleza", "Salão de beleza", "Agenda cheia, sem atender telefone.", "Reduzir faltas e horários vazios", "A cliente escolhe serviço, profissional, dia e horário. Tabela de serviços e apresentação da equipe.", ["Agendamento online", "Tabela de serviços", "Equipe"], ["#0e0c0a", "#c9a45c", "#f4ede2"], "site-para-salao-de-beleza", False),
 ("esmalteria", "Esmalteria", "A cliente chega decidida.", "Encantar antes do atendimento", "Provador virtual de cores e acabamentos, serviços com preços e agenda online em poucos cliques.", ["Provador de cores", "Agenda online", "Galeria"], ["#f6f0ff", "#ff5a5f", "#d7f75b"], "site-para-esmalteria", False),
 ("vela-aromatica", "Velas aromáticas", "Sua loja aberta 24 horas.", "Vender além do Instagram", "Loja com filtro por clima, sacola de compras, kits para presente e finalização por Pix, cartão ou WhatsApp.", ["Loja virtual", "Sacola de compras", "Kits presente"], ["#f6efe6", "#b4572e", "#8a9a7b"], "site-para-loja-de-velas", False),
 ("contabilidade", "Contabilidade", "Autoridade que gera contratos.", "Captar e qualificar novos clientes", "Diagnóstico que recomenda o plano ideal, planos transparentes e área do cliente para documentos.", ["Diagnóstico online", "Planos", "Área do cliente"], ["#0f2a44", "#19c39c", "#f5f8fb"], "site-para-contabilidade", False),
]
cards = ""
for i, (slug, niche, title, goal, desc, tags, sw, svc, new) in enumerate(MODELS):
    t = "".join(f"<li>{x}</li>" for x in tags)
    s = "".join(f'<i style="background:{c}"></i>' for c in sw)
    badge = '<span class="model__new">Novo</span>' if new else ""
    cards += f'''
          <li data-reveal style="--delay:{(i%3)*0.06:.2f}s">
            <article class="model">
              <a class="model__shot" href="modelos/{slug}/" aria-label="Abrir modelo {niche}">
                <div class="model__bar" aria-hidden="true"><i></i><i></i><i></i><span>modelo / {slug}</span></div>
                <div class="model__img"><img src="assets/modelos/{slug}.jpg" alt="Prévia do modelo de site para {niche.lower()}" loading="lazy" width="1280" height="800" /></div>
                <span class="model__open" aria-hidden="true">Abrir modelo ↗</span>{badge}
              </a>
              <div class="model__body">
                <p class="model__niche"><span>{i+1:02d} · {niche}</span><span class="model__swatch" aria-hidden="true">{s}</span></p>
                <h3>{title}</h3>
                <p class="model__goal"><b>Objetivo:</b> {goal}</p>
                <p>{desc}</p>
                <ul class="tags" aria-label="Recursos">{t}</ul>
                <div class="model__actions">
                  <a href="modelos/{slug}/" class="btn btn--outline">Testar modelo</a>
                  <a class="btn btn--primary" data-want-model="{niche}" target="_blank" rel="noopener noreferrer" href="index.html#contato">Quero este</a>
                </div>
                <a class="model__more" href="{svc}/">Como funciona para {niche.lower()} →</a>
              </div>
            </article>
          </li>'''

FAQ = [
 ("Quanto custa um site?", "O investimento depende do modelo, das funcionalidades e do volume de conteúdo. Após uma conversa rápida, enviamos uma proposta fechada, com escopo, prazo e valor — sem surpresas."),
 ("Em quanto tempo fica pronto?", "Partindo de um modelo do catálogo, o prazo é mais curto, porque a estrutura já está validada. O prazo exato vem na proposta, de acordo com o conteúdo e as personalizações."),
 ("O site fica com a minha marca?", "Sim. Cores, logotipo, fotos, textos, serviços e preços são seus. O modelo é o ponto de partida; o resultado é exclusivo."),
 ("Preciso ter domínio e hospedagem?", "Orientamos o registro do domínio e cuidamos da publicação. Você não precisa entender da parte técnica."),
 ("Consigo atualizar preços e produtos depois?", "Sim. Entregamos o site organizado para atualização e também oferecemos acompanhamento contínuo."),
 ("E se o meu nicho não está no catálogo?", "Criamos um modelo exclusivo. O catálogo mostra o padrão de qualidade; a solução é desenhada para o seu negócio."),
]
faq = "\n".join(f'          <details><summary>{q}</summary><p>{a}</p></details>' for q, a in FAQ)
ld = {"@context": "https://schema.org", "@graph": [
 {"@type": "CollectionPage", "name": "Catálogo de modelos de sites", "url": "https://cyberdeepcore.com.br/catalogo.html", "isPartOf": {"@id": "https://cyberdeepcore.com.br/#website"}},
 {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in FAQ]}]}

page = f'''<!DOCTYPE html>
<html lang="pt-BR" class="no-js">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Modelos de Sites Profissionais por Nicho | CYBER DEEP CORE</title>
  <meta name="description" content="Catálogo de modelos de sites da CYBER DEEP CORE: bolos de pote, confeitaria, salão de beleza, esmalteria, velas aromáticas e contabilidade. Teste, escolha e tenha um site profissional com a sua marca." />
  <meta name="theme-color" content="#08090C" />
  <meta name="color-scheme" content="dark" />
  <link rel="canonical" href="https://cyberdeepcore.com.br/catalogo.html" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="pt_BR" />
  <meta property="og:site_name" content="CYBER DEEP CORE" />
  <meta property="og:url" content="https://cyberdeepcore.com.br/catalogo.html" />
  <meta property="og:title" content="Modelos de Sites Profissionais por Nicho | CYBER DEEP CORE" />
  <meta property="og:description" content="Teste modelos navegáveis, escolha o seu e tenha um site profissional com a sua marca." />
  <meta property="og:image" content="https://cyberdeepcore.com.br/assets/modelos/salao-de-beleza.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="icon" href="assets/favicon-48.png" type="image/png" sizes="48x48" />
  <link rel="icon" href="assets/favicon-32.png" type="image/png" sizes="32x32" />
  <link rel="apple-touch-icon" href="assets/apple-touch-icon.png" />
  <link rel="preload" href="assets/fonts/space-grotesk.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="stylesheet" href="css/style.css" />
  <script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
</head>
<body>
  <a href="#conteudo" class="skip-link">Pular para o conteúdo</a>
{H}  <main id="conteudo">
    <!-- ============================ ABERTURA -->
    <section class="cat-hero">
      <div class="bg-grid" aria-hidden="true"></div>
      <div class="cat-hero__glow" aria-hidden="true"></div>
      <div class="container cat-hero__grid">
        <div>
          <div data-reveal>{label("CATÁLOGO", "Modelos de sites por nicho")}</div>
          <h1 data-reveal style="--delay:.08s">Seu site, <span class="accent">do seu jeito.</span></h1>
          <p class="cat-hero__lead" data-reveal style="--delay:.14s">Seu cliente decide em segundos se confia na sua empresa. Escolha um modelo já estruturado para o seu segmento e coloque no ar um site profissional, com a sua marca, pronto para vender, agendar e atender.</p>
          <div class="btn-group" data-reveal style="--delay:.2s;margin-top:2rem">
            <a href="#modelos" class="btn btn--primary"><span>Ver os modelos</span>{ARROW}</a>
            <a class="btn btn--outline" data-want-model="(quero orientação para escolher)" target="_blank" rel="noopener noreferrer" href="index.html#contato"><span>Falar com um especialista</span>{ARROW}</a>
          </div>
        </div>
        <ul class="cat-facts" data-reveal style="--delay:.26s" aria-label="Resumo do catálogo">
          <li><b>{len(MODELS)}</b><span>modelos navegáveis, prontos para testar</span></li>
          <li><b>100%</b><span>personalizado com a sua marca e conteúdo</span></li>
          <li><b>24h</b><span>seu negócio recebendo pedidos e agendamentos</span></li>
          <li><b>1</b><span>parceiro do projeto à publicação e evolução</span></li>
        </ul>
      </div>
    </section>

    <!-- ============================ ARGUMENTO -->
    <section class="section" aria-labelledby="why-title">
      <div class="container">
        <div class="section-head">
          <div>
            <div data-reveal>{label("01", "Por que investir")}</div>
            <h2 id="why-title" class="h2" data-reveal style="--delay:.08s">Um site próprio é um ativo. <span class="muted">Rede social é um canal.</span></h2>
          </div>
          <p class="section-head__intro" data-reveal style="--delay:.16s">Perfis em redes sociais atraem atenção, mas não organizam a venda. O site concentra informação, credibilidade e conversão em um endereço que é seu — e trabalha mesmo quando você não está atendendo.</p>
        </div>
        <ul class="why">
          <li data-reveal><span>A</span><h3>Credibilidade imediata</h3><p>Apresentação profissional, serviços e preços claros. O cliente entende o valor antes de chamar.</p></li>
          <li data-reveal style="--delay:.06s"><span>B</span><h3>Venda sem atrito</h3><p>Pedido montado, horário escolhido, orçamento solicitado — tudo antes da primeira mensagem.</p></li>
          <li data-reveal style="--delay:.12s"><span>C</span><h3>Menos atendimento manual</h3><p>As perguntas repetidas são respondidas pelo site. Sua equipe foca em fechar e entregar.</p></li>
          <li data-reveal style="--delay:.18s"><span>D</span><h3>Presença no Google</h3><p>Estrutura pronta para ser encontrada por quem busca o seu serviço, não só por quem já te segue.</p></li>
        </ul>
      </div>
    </section>

    <!-- ============================ MODELOS -->
    <section id="modelos" class="section section--alt" aria-labelledby="models-title">
      <div class="container">
        <div class="section-head">
          <div>
            <div data-reveal>{label("02", "Modelos disponíveis")}</div>
            <h2 id="models-title" class="h2" data-reveal style="--delay:.08s">Escolha pelo objetivo. <span class="muted">Teste antes de decidir.</span></h2>
          </div>
          <p class="section-head__intro" data-reveal style="--delay:.16s">Cada modelo é um site completo e navegável, desenhado para um objetivo de negócio. Abra, clique, simule um pedido ou agendamento — exatamente como o seu cliente faria.</p>
        </div>
        <ul class="catalog" style="margin-top:3.5rem">{cards}
          <li data-reveal style="--delay:.06s">
            <article class="model model--custom">
              <span class="plus" aria-hidden="true">+</span>
              <h3 style="margin-top:1.5rem">Seu segmento não está aqui?</h3>
              <p>Restaurante, clínica, advocacia, academia, barbearia, pet shop, loja… Desenhamos um modelo exclusivo, com o mesmo padrão de qualidade.</p>
              <div class="model__actions" style="grid-template-columns:1fr">
                <a class="btn btn--primary" data-want-model="personalizado (outro segmento)" target="_blank" rel="noopener noreferrer" href="index.html#contato">Solicitar modelo exclusivo</a>
              </div>
            </article>
          </li>
        </ul>
        <p class="cat-disclaimer" data-reveal>Marcas, preços e depoimentos exibidos nos modelos são fictícios e servem apenas para demonstração.</p>
      </div>
    </section>

    <!-- ============================ COMPARATIVO -->
    <section class="section" aria-labelledby="cmp-title">
      <div class="container">
        <div data-reveal>{label("03", "Comparativo")}</div>
        <h2 id="cmp-title" class="h2" data-reveal style="--delay:.08s">O que muda na <span class="accent">prática.</span></h2>
        <div class="cmp" data-reveal style="--delay:.12s" role="table" aria-label="Comparativo entre atender só por redes sociais e ter um site">
          <div class="cmp__row cmp__row--head" role="row"><span role="columnheader"></span><span role="columnheader">Só redes sociais e WhatsApp</span><span role="columnheader">Com site CYBER DEEP CORE</span></div>
          <div class="cmp__row" role="row"><span role="rowheader">Primeira impressão</span><span role="cell">Depende do perfil e das últimas postagens</span><span role="cell">Apresentação profissional e consistente</span></div>
          <div class="cmp__row" role="row"><span role="rowheader">Preços e serviços</span><span role="cell">Enviados um a um, por mensagem</span><span role="cell">Organizados e sempre disponíveis</span></div>
          <div class="cmp__row" role="row"><span role="rowheader">Pedidos e agendamentos</span><span role="cell">Conversa longa até fechar</span><span role="cell">Chegam prontos, com todos os detalhes</span></div>
          <div class="cmp__row" role="row"><span role="rowheader">Atendimento fora do horário</span><span role="cell">Cliente espera — ou procura outro</span><span role="cell">Site atende e registra 24 horas</span></div>
          <div class="cmp__row" role="row"><span role="rowheader">Ser encontrado no Google</span><span role="cell">Limitado ao alcance da rede</span><span role="cell">Páginas estruturadas para busca</span></div>
          <div class="cmp__row" role="row"><span role="rowheader">Controle do canal</span><span role="cell">Sujeito a regras e algoritmo de terceiros</span><span role="cell">Endereço e conteúdo são seus</span></div>
        </div>
      </div>
    </section>

    <!-- ============================ INCLUSO + PROCESSO -->
    <section class="section section--alt" aria-labelledby="inc-title">
      <div class="container">
        <div class="section-head">
          <div>
            <div data-reveal>{label("04", "O que está incluso")}</div>
            <h2 id="inc-title" class="h2" data-reveal style="--delay:.08s">Entrega completa. <span class="muted">Sem letras miúdas.</span></h2>
          </div>
        </div>
        <ul class="inc" data-reveal style="--delay:.1s">
          <li>Personalização com sua marca, cores e conteúdo</li>
          <li>Layout responsivo para celular, tablet e computador</li>
          <li>Integração com WhatsApp e mensagens prontas</li>
          <li>Estrutura técnica para o Google (SEO)</li>
          <li>Publicação no seu domínio com conexão segura</li>
          <li>Formulário de contato e captação de pedidos</li>
          <li>Orientação para atualizar preços e produtos</li>
          <li>Suporte na publicação e evolução contínua</li>
        </ul>
        <ol class="how" aria-label="Como funciona">
          <li data-reveal><span>01</span><h3>Escolha e alinhamento</h3><p>Você indica o modelo e conversamos sobre objetivos, conteúdo e identidade.</p></li>
          <li data-reveal style="--delay:.06s"><span>02</span><h3>Personalização</h3><p>Aplicamos sua marca, textos, fotos, serviços e integrações. Você aprova cada etapa.</p></li>
          <li data-reveal style="--delay:.12s"><span>03</span><h3>Publicação</h3><p>Site no ar, no seu domínio, testado e pronto para receber clientes.</p></li>
        </ol>
      </div>
    </section>

    <!-- ============================ FAQ + FECHAMENTO -->
    <section class="section" aria-labelledby="cfaq-title">
      <div class="container">
        <div data-reveal>{label("05", "Perguntas frequentes")}</div>
        <h2 id="cfaq-title" class="h2" data-reveal style="--delay:.08s">Antes de decidir.</h2>
        <div class="faq-list">
{faq}
        </div>
        <div class="cat-cta" data-reveal>
          <div>
            <h2>O próximo cliente já está procurando. <span class="muted">Esteja pronto para ele.</span></h2>
            <p>Diga qual modelo chamou sua atenção e receba uma proposta objetiva, com escopo, prazo e investimento.</p>
          </div>
          <div class="btn-group">
            <a class="btn btn--primary" data-want-model="(quero receber uma proposta)" target="_blank" rel="noopener noreferrer" href="index.html#contato"><span>Solicitar proposta</span>{ARROW}</a>
          </div>
        </div>
      </div>
    </section>
  </main>

{F}{WAF}  <script src="js/config.js"></script>
  <script src="js/main.js" defer></script>
  <script>
    // Botões com data-want-model abrem o WhatsApp já com o nome do modelo
    (function () {{
      var n = String((window.CDC_CONFIG || {{}}).whatsapp || "").replace(/\\D/g, "");
      if (!n) return;
      document.querySelectorAll("[data-want-model]").forEach(function (a) {{
        var msg = "Olá! Vi o catálogo de modelos da CYBER DEEP CORE e tenho interesse no modelo: " + a.getAttribute("data-want-model") + ".";
        a.href = "https://wa.me/" + n + "?text=" + encodeURIComponent(msg);
      }});
    }})();
  </script>
</body>
</html>
'''
open(os.path.join(ROOT, "catalogo.html"), "w").write(page)
print("catalogo ok", len(page))
