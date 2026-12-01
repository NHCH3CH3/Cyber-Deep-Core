import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { normalize, validate, type ContactPayload } from "@/lib/validation";

export const runtime = "nodejs";

// Limite simples por IP (memória da instância) contra abuso.
const hits = new Map<string, { n: number; t: number }>();
function rateLimited(ip: string) {
  const now = Date.now();
  const rec = hits.get(ip);
  if (!rec || now - rec.t > 10 * 60_000) {
    hits.set(ip, { n: 1, t: now });
    return false;
  }
  rec.n++;
  return rec.n > 5;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const labels: Record<keyof Omit<ContactPayload, "website">, string> = {
  name: "Nome",
  company: "Empresa",
  email: "E-mail",
  phone: "Telefone/WhatsApp",
  segment: "Segmento",
  solution: "Tipo de solução",
  message: "Descrição do projeto",
};

async function sendViaResend(data: ContactPayload) {
  const key = process.env.RESEND_API_KEY!;
  const to = process.env.CONTACT_TO_EMAIL!;
  const from = process.env.CONTACT_FROM_EMAIL || "Site <onboarding@resend.dev>";
  const rows = (Object.keys(labels) as (keyof typeof labels)[])
    .map(
      (k) =>
        `<tr><td style="padding:8px 12px;color:#667085;font:13px sans-serif;vertical-align:top">${labels[k]}</td><td style="padding:8px 12px;font:14px sans-serif;white-space:pre-wrap">${esc(data[k])}</td></tr>`,
    )
    .join("");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: to.split(",").map((s) => s.trim()),
      reply_to: data.email,
      subject: `Novo projeto — ${data.company} (${data.solution})`,
      html: `<h2 style="font:600 18px sans-serif">Novo contato pelo site ${esc(siteConfig.name)}</h2><table>${rows}</table>`,
      text: (Object.keys(labels) as (keyof typeof labels)[]).map((k) => `${labels[k]}: ${data[k]}`).join("\n"),
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}

async function sendViaWebhook(data: ContactPayload) {
  const { website: _hp, ...clean } = data;
  const res = await fetch(process.env.CONTACT_WEBHOOK_URL!, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      source: "website",
      site: siteConfig.name,
      submittedAt: new Date().toISOString(),
      ...clean,
      // Campo "text" facilita uso direto com Slack/Discord incoming webhooks
      text: `Novo contato — ${clean.name} (${clean.company}) · ${clean.solution}\n${clean.email} · ${clean.phone}\n\n${clean.message}`,
    }),
  });
  if (!res.ok) throw new Error(`Webhook ${res.status}`);
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "Muitas tentativas. Aguarde alguns minutos." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Requisição inválida." }, { status: 400 });
  }

  const data = normalize(body);

  // Honeypot preenchido → finge sucesso para não dar pistas a bots
  if (data.website) return NextResponse.json({ ok: true });

  const errors = validate(data);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, error: "Verifique os campos destacados.", errors }, { status: 422 });
  }

  const hasResend = !!(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL);
  const hasWebhook = !!process.env.CONTACT_WEBHOOK_URL;

  if (!hasResend && !hasWebhook) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] Envio não configurado. Payload recebido:", { ...data, website: undefined });
    }
    return NextResponse.json(
      {
        ok: false,
        code: "NOT_CONFIGURED",
        error: "O envio do formulário ainda não foi configurado neste ambiente.",
      },
      { status: 503 },
    );
  }

  try {
    if (hasResend) await sendViaResend(data);
    if (hasWebhook) await sendViaWebhook(data);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] Falha no envio:", err);
    return NextResponse.json({ ok: false, error: "Não foi possível enviar agora. Tente novamente em instantes." }, { status: 502 });
  }
}
