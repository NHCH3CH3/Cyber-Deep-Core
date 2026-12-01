/** Validação compartilhada entre o formulário (cliente) e a API (servidor). */

export type ContactPayload = {
  name: string;
  company: string;
  email: string;
  phone: string;
  segment: string;
  solution: string;
  message: string;
  /** honeypot — deve permanecer vazio */
  website?: string;
};

export type ContactErrors = Partial<Record<keyof ContactPayload, string>>;

export const contactFields: (keyof ContactPayload)[] = ["name", "company", "email", "phone", "segment", "solution", "message"];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalize(input: Partial<Record<string, unknown>>): ContactPayload {
  const s = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  return {
    name: s(input.name, 120),
    company: s(input.company, 160),
    email: s(input.email, 200).toLowerCase(),
    phone: s(input.phone, 40),
    segment: s(input.segment, 80),
    solution: s(input.solution, 80),
    message: s(input.message, 4000),
    website: s(input.website, 200),
  };
}

export function validateField(field: keyof ContactPayload, value: string): string | undefined {
  switch (field) {
    case "name":
      if (value.length < 2) return "Informe seu nome.";
      return;
    case "company":
      if (value.length < 2) return "Informe o nome da empresa.";
      return;
    case "email":
      if (!value) return "Informe seu e-mail.";
      if (!EMAIL_RE.test(value)) return "E-mail inválido.";
      return;
    case "phone": {
      const digits = value.replace(/\D/g, "");
      if (digits.length < 10 || digits.length > 15) return "Informe um telefone/WhatsApp com DDD.";
      return;
    }
    case "segment":
      if (!value) return "Selecione o segmento.";
      return;
    case "solution":
      if (!value) return "Selecione o tipo de solução.";
      return;
    case "message":
      if (value.length < 20) return "Descreva o projeto em pelo menos 20 caracteres.";
      return;
  }
}

export function validate(data: ContactPayload): ContactErrors {
  const errors: ContactErrors = {};
  for (const f of contactFields) {
    const e = validateField(f, data[f] ?? "");
    if (e) errors[f] = e;
  }
  return errors;
}

/** Máscara simples para telefone brasileiro: (11) 99999-9999 */
export function maskPhone(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 13);
  if (d.length > 11) return `+${d.slice(0, 2)} (${d.slice(2, 4)}) ${d.slice(4, 9)}-${d.slice(9)}`;
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}
