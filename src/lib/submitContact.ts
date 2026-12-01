import { siteConfig } from "@/config/site";
import type { ContactErrors, ContactPayload } from "./validation";

export type SubmitResult =
  | { ok: true }
  | { ok: false; error: string; errors?: ContactErrors; notConfigured?: boolean };

const isStatic = process.env.NEXT_PUBLIC_STATIC_EXPORT === "1";

/**
 * Envia o formulário de contato.
 * - Hospedagem estática (GitHub Pages): envia direto ao serviço externo
 *   configurado em siteConfig.form.externalEndpoint (FormSubmit).
 * - Hospedagem com servidor (Vercel etc.): usa a rota /api/contact.
 */
export async function submitContact(data: ContactPayload): Promise<SubmitResult> {
  const endpoint = siteConfig.form.externalEndpoint;
  if (isStatic && endpoint) return submitExternal(endpoint, data);
  return submitApi(data);
}

async function submitExternal(endpoint: string, d: ContactPayload): Promise<SubmitResult> {
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      Nome: d.name,
      Empresa: d.company,
      "E-mail": d.email,
      "Telefone/WhatsApp": d.phone,
      Segmento: d.segment,
      "Tipo de solução": d.solution,
      "Descrição do projeto": d.message,
      _replyto: d.email,
      _subject: `Novo projeto — ${d.company} (${d.solution})`,
      _template: "table",
      _captcha: "false",
      _honey: d.website ?? "",
    }),
  });
  const json = (await res.json().catch(() => ({}))) as { success?: string | boolean; message?: string };
  if (res.ok && (json.success === true || json.success === "true")) return { ok: true };
  return { ok: false, error: "Não foi possível enviar agora. Tente novamente em instantes." };
}

async function submitApi(d: ContactPayload): Promise<SubmitResult> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(d),
  });
  if (!res.ok && !(res.headers.get("content-type") || "").includes("json")) {
    return { ok: false, notConfigured: true, error: "O envio do formulário ainda não foi configurado neste ambiente." };
  }
  const json = await res.json().catch(() => ({}));
  if (res.ok && json.ok) return { ok: true };
  return {
    ok: false,
    error: json.error || "Não foi possível enviar agora.",
    errors: json.errors,
    notConfigured: json.code === "NOT_CONFIGURED",
  };
}
