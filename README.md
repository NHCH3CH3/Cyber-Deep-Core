# CYBER DEEP CORE — Website institucional

Site institucional premium da CYBER DEEP CORE.
**Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Motion (Framer Motion)**

## Rodando localmente

```bash
npm install
cp .env.example .env.local   # opcional — veja "Formulário de contato"
npm run dev                   # http://localhost:3000
npm run build && npm start    # produção
npm run typecheck
```

## Onde editar

| O quê | Arquivo |
| --- | --- |
| Nome, tagline, **e-mail, WhatsApp, redes sociais**, opções do formulário | `src/config/site.ts` |
| Textos das seções (soluções, abordagem, ecossistema, projetos, diferenciais, manifesto) | `src/content/index.ts` |
| Cores, fontes e utilitários visuais | `src/app/globals.css` (bloco `@theme`) |
| Política de privacidade | `src/app/privacidade/page.tsx` |

Nenhum dado institucional foi inventado. **Campos vazios ficam ocultos automaticamente**:

- `contact.whatsapp` vazio → botões de WhatsApp (seção de contato, botão flutuante, “Enviar via WhatsApp”) não aparecem.
- `contact.email` vazio → e-mail não aparece no rodapé, no contato nem no JSON-LD.
- `social.*` vazio → a rede não é exibida.

O WhatsApp usa o formato internacional só com dígitos (ex.: `5511999999999`).
O botão “Enviar via WhatsApp” do formulário monta a mensagem com os dados já preenchidos.

## Formulário de contato

Validação no cliente e no servidor (`src/lib/validation.ts`), máscara de telefone, honeypot anti-spam e limite de 5 envios por IP a cada 10 min.
A rota `POST /api/contact` envia por **uma** destas opções (variáveis de ambiente):

- **E-mail via [Resend](https://resend.com):** `RESEND_API_KEY`, `CONTACT_TO_EMAIL` e `CONTACT_FROM_EMAIL` (remetente de um domínio verificado).
- **Webhook:** `CONTACT_WEBHOOK_URL` — recebe um `POST` JSON com todos os campos e um campo `text` resumido (compatível com Zapier, Make, n8n, CRMs e incoming webhooks do Slack/Discord).

Sem nenhuma configurada, o formulário valida os dados normalmente e informa ao visitante que o envio ainda não está ativo (oferecendo WhatsApp/e-mail se configurados). Em desenvolvimento o conteúdo é registrado no console do servidor.

## Projetos

A seção de projetos contém **somente demonstrações conceituais**, identificadas como *CONCEPT PROJECT*, *DEMONSTRAÇÃO DE CAPACIDADE* ou *ARQUITETURA DEMONSTRATIVA*. Os mockups são componentes React/SVG (`src/components/visuals/mockups/`) marcados como “Dados ilustrativos”. Para publicar cases reais, edite `projects` em `src/content/index.ts` (o campo `results` deve conter apenas resultados comprovados e autorizados).

## SEO e metadados

Metadata completa, Open Graph/Twitter com imagem gerada (`/opengraph-image`), `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, favicon SVG, apple-icon e JSON-LD `Organization`.
**Defina `NEXT_PUBLIC_SITE_URL`** com o domínio final para gerar URLs absolutas corretas.

## Estrutura

```
src/
  app/                 layout, página, API, privacidade, 404, SEO (sitemap/robots/og/manifest)
  components/
    layout/            Header (menu mobile acessível), Footer
    sections/          Hero, About, Solutions, Approach, Ecosystem, Projects, Differentials, Manifesto, Contact
    visuals/           HeroCanvas (3D em Canvas 2D), CoreDiagram, ícones das soluções, mockups
    ui/                Button, Reveal, SectionHeading, SpotlightCard, Logo, MotionProvider
  config/site.ts       configuração institucional
  content/index.ts     conteúdo textual
  lib/                 validação e utilitários
```

## Decisões técnicas

- **Fundo 3D do hero sem bibliotecas 3D:** renderizado em Canvas 2D com projeção própria (≈ 8 kB), pausado fora da tela/aba e estático com `prefers-reduced-motion`. Evita os ~150 kB+ de Three.js.
- **Fontes auto-hospedadas** (Space Grotesk, Inter, JetBrains Mono via `@fontsource-variable` + `next/font/local`): sem dependência de rede no build e sem requisições a terceiros (melhor para LGPD e performance).
- **Acessibilidade:** skip link, landmarks, foco visível, menu mobile com foco preso e ESC, tabs com navegação por setas, `aria-live` no ecossistema e no formulário, movimento reduzido respeitado globalmente.
- **Deploy:** pronto para Vercel (zero configuração). Configure as variáveis de ambiente no painel do provedor.

## Publicação

**GitHub Pages (versão estática, automática):** o workflow `.github/workflows/deploy-pages.yml` publica o site a cada push na `main`.
Ative uma vez em *Settings → Pages → Build and deployment → Source: GitHub Actions*. Endereço: `https://<usuario>.github.io/<repositorio>/`.
Hospedagem estática não executa a rota `/api/contact`: o formulário valida os dados e avisa que o envio não está ativo (oferecendo WhatsApp/e-mail se configurados).

**Vercel (recomendado para produção):** importe o repositório em vercel.com/new, defina `NEXT_PUBLIC_SITE_URL` e as variáveis do formulário. Tudo funciona, inclusive o envio.
