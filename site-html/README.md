# CYBER DEEP CORE — versão HTML, CSS e JavaScript

Versão do site em **HTML, CSS e JavaScript puros**: não precisa de instalação, build nem Node.js.
Abra a pasta no VS Code e edite direto.

## Como visualizar

- **Mais simples:** dê dois cliques no `index.html`.
- **Recomendado no VS Code:** instale a extensão **Live Server** (Ritwick Dey) → clique com o botão direito no `index.html` → **Open with Live Server**. A página recarrega sozinha a cada alteração salva.

> O formulário só envia de verdade com o site publicado ou aberto via Live Server (o navegador bloqueia envios a partir de `file://`).

## Estrutura

```
site-html/
├── index.html          ← página principal (todas as seções, comentadas)
├── catalogo.html       ← catálogo "Seu site do seu jeito"
├── modelos/            ← modelos navegáveis (um por pasta) + shared.css/shared.js
├── privacidade.html    ← política de privacidade
├── 404.html            ← página de erro
├── css/style.css       ← todo o visual (índice de seções no topo do arquivo)
├── js/config.js        ← WhatsApp, e-mail, formulário e redes sociais  ★ comece aqui
├── js/main.js          ← menu, animações, ecossistema, abas, formulário
├── js/hero-canvas.js   ← fundo 3D animado do topo
├── assets/             ← logo, ícones, imagem de compartilhamento e fontes
├── robots.txt · sitemap.xml · site.webmanifest · llms.txt  ← SEO
```

## O que editar onde

| Quero mudar… | Arquivo |
| --- | --- |
| Número de WhatsApp, e-mail, redes sociais | `js/config.js` |
| Textos de qualquer seção | `index.html` (procure o comentário `<!-- ===== N. NOME -->`) |
| Cores, fontes, tamanhos | `css/style.css`, bloco **02. Variáveis** (`--signal` é o azul) |
| Textos do mapa de ecossistema | `js/main.js`, lista `ECO_NODES` |
| Título/descrição no Google | `<head>` do `index.html` (`<title>` e `meta description`) |
| Cards do catálogo (textos, ordem) | `catalogo.html` |
| Um modelo específico | `modelos/<nicho>/index.html` e `style.css` |
| Prévias (imagens) do catálogo | `assets/modelos/*.jpg` |
| Posição do núcleo 3D no topo | `js/hero-canvas.js`, função `setCamera` (`cx`) |

Redes sociais aparecem no rodapé automaticamente quando preenchidas em `js/config.js`.

## Formulário

Envia pelo **FormSubmit** para o e-mail em `js/config.js` (`formEndpoint`).
Na **primeira** mensagem o FormSubmit manda um e-mail de ativação — clique em **Activate Form** uma vez.

## Publicar

O site **cyberdeepcore.com.br** é publicado pelo **GitHub Pages** a partir desta pasta: cada envio para a branch `main` do repositório atualiza o site em 1–2 minutos (workflow `.github/workflows/deploy-pages.yml`).

Para enviar alterações pelo navegador: abra a pasta correspondente no GitHub → **Add file → Upload files** → arraste os arquivos alterados → **Commit changes**.

## Catálogo de modelos

`catalogo.html` lista os modelos de `modelos/`. Cada modelo é um site completo e navegável, com marca e preços **fictícios**, e mostra no topo a barra "Modelo demonstrativo" com o botão **Quero um site assim** (abre o WhatsApp de `js/config.js` com o nome do modelo).
Botões com `data-demo="..."` exibem um aviso explicando o que fariam no site real.

**Novo modelo:** copie uma pasta de `modelos/`, troque `data-model` no `<body>`, edite textos/cores, gere a prévia em `assets/modelos/<nicho>.jpg` (1280×800) e adicione o card em `catalogo.html`.

## Páginas de serviço (SEO)

Cada pasta abaixo é uma página focada em uma busca do Google, com título, descrição, perguntas frequentes e dados estruturados próprios:
`criacao-de-sites/`, `sistemas-sob-medida/`, `dashboards-e-bi/`, `site-para-confeitaria/`, `site-para-salao-de-beleza/`, `site-para-esmalteria/`, `site-para-loja-de-velas/`, `site-para-contabilidade/`.

- Posicionamento dos textos: **atendimento em todo o Brasil, com sede em Campinas-SP**.
- Os textos ficam em `../seo/content.py`; rode `python3 seo/build.py site-html` (na raiz do repositório) para regerar as páginas. Também dá para editar o `index.html` de cada pasta direto.
- Página nova: adicione um bloco em `content.py`, regere, e inclua a URL em `sitemap.xml` e no rodapé (`footer__services`).

## Catálogo (apresentação) e blocos extras dos modelos

- `catalogo.html` é gerado por `seo/build_catalog.py` (rode `python3 seo/build_catalog.py site-html` na raiz do repositório). Os textos dos cards ficam na lista `MODELS` desse arquivo. Também dá para editar o `catalogo.html` direto.
- Modelos disponíveis: bolo-de-pote, confeitaria, salao-de-beleza, esmalteria, vela-aromatica, contabilidade.
- Todos os modelos têm depoimentos (ilustrativos), perguntas frequentes, bloco de atendimento e botão flutuante de WhatsApp. O visual desses blocos vem de `modelos/shared.css` (classes `x-*`) e as cores são definidas no fim do `style.css` de cada modelo (`--x-*`).
