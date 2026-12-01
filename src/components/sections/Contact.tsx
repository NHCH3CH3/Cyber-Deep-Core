"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { siteConfig, whatsappUrl } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import {
  contactFields,
  maskPhone,
  validate,
  validateField,
  type ContactErrors,
  type ContactPayload,
} from "@/lib/validation";

type Status = "idle" | "sending" | "success" | "error" | "not_configured";

const empty: ContactPayload = { name: "", company: "", email: "", phone: "", segment: "", solution: "", message: "", website: "" };

function buildWhatsappMessage(d: ContactPayload) {
  const lines = [
    siteConfig.contact.whatsappMessage,
    "",
    d.name && `Nome: ${d.name}`,
    d.company && `Empresa: ${d.company}`,
    d.segment && `Segmento: ${d.segment}`,
    d.solution && `Solução: ${d.solution}`,
    d.message && `Projeto: ${d.message}`,
  ].filter((l): l is string => typeof l === "string");
  return lines.join("\n").trim();
}

function WhatsIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.17.24-.64.8-.78.97-.14.17-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.39 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}

export function Contact() {
  const [data, setData] = useState<ContactPayload>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactPayload, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMsg, setServerMsg] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const wa = whatsappUrl();

  const update = (field: keyof ContactPayload) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const value = field === "phone" ? maskPhone(e.target.value) : e.target.value;
    setData((d) => ({ ...d, [field]: value }));
    if (touched[field]) setErrors((er) => ({ ...er, [field]: validateField(field, value.trim()) }));
  };
  const blur = (field: keyof ContactPayload) => () => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors((er) => ({ ...er, [field]: validateField(field, data[field]?.trim() ?? "") }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = Object.fromEntries(Object.entries(data).map(([k, v]) => [k, (v ?? "").trim()])) as ContactPayload;
    const errs = validate(trimmed);
    setErrors(errs);
    setTouched(Object.fromEntries(contactFields.map((f) => [f, true])));
    const first = contactFields.find((f) => errs[f]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    setServerMsg("");
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(trimmed),
      });
      // Hospedagem estática (sem API): trata como envio não configurado
      if (!res.ok && !(res.headers.get("content-type") || "").includes("json")) {
        setServerMsg("O envio do formulário ainda não foi configurado neste ambiente.");
        setStatus("not_configured");
        return;
      }
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setStatus("success");
        return;
      }
      if (json.errors) setErrors(json.errors);
      setServerMsg(json.error || "Não foi possível enviar agora.");
      setStatus(json.code === "NOT_CONFIGURED" ? "not_configured" : "error");
    } catch {
      setServerMsg("Falha de conexão. Verifique sua internet e tente novamente.");
      setStatus("error");
    }
  };

  const reset = () => {
    setData(empty);
    setErrors({});
    setTouched({});
    setStatus("idle");
  };

  const focusForm = () => {
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => formRef.current?.querySelector<HTMLElement>('[name="name"]')?.focus({ preventScroll: true }), 500);
  };

  const fieldCls = (f: keyof ContactPayload, muted = false) =>
    cn(
      "peer w-full rounded-none border-0 border-b bg-transparent px-0 pb-3 pt-2 text-[1rem] placeholder:text-mist/50",
      muted ? "text-mist/70" : "text-paper",
      " transition-colors duration-300 focus:outline-none focus:ring-0",
      errors[f] && touched[f] ? "border-red-400/70" : "border-paper/15 hover:border-paper/30 focus:border-signal",
    );

  const Field = ({ f, label, children }: { f: keyof ContactPayload; label: string; children: React.ReactNode }) => (
    <div className="relative">
      <label htmlFor={`f-${f}`} className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-mist">
        {label} <span className="text-signal" aria-hidden="true">*</span>
      </label>
      {children}
      <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 h-px w-0 bg-signal transition-[width] duration-500 ease-[cubic-bezier(.16,1,.3,1)] peer-focus:w-full" />
      <AnimatePresence>
        {errors[f] && touched[f] && (
          <motion.p
            id={`e-${f}`}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute -bottom-6 left-0 text-xs text-red-300"
            role="alert"
          >
            {errors[f]}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );

  const aria = (f: keyof ContactPayload) => ({
    id: `f-${f}`,
    name: f,
    "aria-invalid": !!(errors[f] && touched[f]),
    "aria-describedby": errors[f] && touched[f] ? `e-${f}` : undefined,
    "aria-required": true as const,
    value: data[f],
    onChange: update(f),
    onBlur: blur(f),
  });

  return (
    <section id="contato" aria-labelledby="contato-title" className="relative overflow-hidden border-t border-paper/[.06] py-24 md:py-36">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(50%_60%_at_15%_30%,black,transparent)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-20 h-[30rem] w-[30rem] rounded-full bg-signal/[.08] blur-[130px]" />

      <div className="container-x relative grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <Reveal>
            <SectionLabel index="07">Contato</SectionLabel>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 id="contato-title" className="mt-7 font-display text-[clamp(2.2rem,5.8vw,4.4rem)] font-medium leading-[1] tracking-[-0.04em] text-balance">
              Sua próxima estrutura digital <span className="text-signal-soft">começa aqui.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-7 max-w-md text-[1.05rem] leading-relaxed text-fog">
              Cada negócio possui desafios únicos. Vamos entender o seu e desenvolver uma solução tecnológica construída para
              atender às suas necessidades.
            </p>
          </Reveal>
          <Reveal delay={0.2} className="mt-10 flex flex-col gap-3 xs:flex-row lg:flex-col xl:flex-row">
            <Button type="button" onClick={focusForm}>
              Iniciar um projeto
            </Button>
            {wa && (
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-3 rounded-full border border-paper/20 px-6 font-mono text-[0.72rem] uppercase tracking-[0.18em] text-paper transition-colors hover:border-[#25D366]/70 hover:bg-[#25D366]/10"
              >
                <WhatsIcon /> WhatsApp
              </a>
            )}
          </Reveal>

          <Reveal delay={0.26}>
            <ol className="mt-14 space-y-4 border-t border-paper/[.08] pt-8">
              {["Você descreve o desafio.", "Analisamos e retornamos com perguntas e direcionamento.", "Desenhamos a estrutura ideal para a sua operação."].map((t, i) => (
                <li key={t} className="flex gap-4 text-sm text-fog">
                  <span className="font-mono text-[0.65rem] text-signal">0{i + 1}</span>
                  {t}
                </li>
              ))}
            </ol>
            {siteConfig.contact.email && (
              <p className="mt-8 text-sm text-mist">
                Prefere e-mail?{" "}
                <a className="text-paper underline decoration-paper/30 underline-offset-4 hover:decoration-signal" href={`mailto:${siteConfig.contact.email}`}>
                  {siteConfig.contact.email}
                </a>
              </p>
            )}
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-2xl border border-paper/[.09] bg-graphite/70 p-6 backdrop-blur md:p-10">
            <AnimatePresence mode="wait" initial={false}>
              {status === "success" ? (
                <motion.div
                  key="ok"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="flex min-h-[32rem] flex-col items-start justify-center"
                  role="status"
                  aria-live="polite"
                >
                  <svg viewBox="0 0 48 48" className="h-14 w-14" aria-hidden="true">
                    <path d="M24 2 46 24 24 46 2 24 24 2Z" fill="none" stroke="#4D8DFF" />
                    <motion.path d="M15 24l6 6 12-12" fill="none" stroke="#F5F7FA" strokeWidth="1.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, delay: 0.2 }} />
                  </svg>
                  <h3 className="mt-8 font-display text-3xl font-medium tracking-[-0.025em] md:text-4xl">Mensagem recebida.</h3>
                  <p className="mt-3 max-w-md text-fog">
                    Obrigado, {data.name.split(" ")[0]}. Nossa equipe vai analisar as informações do seu projeto e retornar pelo
                    e-mail ou telefone informado.
                  </p>
                  <button type="button" onClick={reset} className="mt-8 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-signal-soft hover:text-paper">
                    Enviar outra mensagem →
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  ref={formRef}
                  noValidate
                  onSubmit={onSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  aria-label="Formulário de contato"
                  className="scroll-mt-28"
                >
                  <div className="mb-8 flex items-center justify-between">
                    <p className="eyebrow">Briefing inicial</p>
                    <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-mist">
                      <span className="text-signal">*</span> obrigatório
                    </p>
                  </div>

                  <div className="grid gap-x-8 gap-y-10 md:grid-cols-2">
                    {Field({ f: "name", label: "Nome", children: <input type="text" autoComplete="name" placeholder="Seu nome completo" className={fieldCls("name")} {...aria("name")} /> })}
                    {Field({ f: "company", label: "Empresa", children: <input type="text" autoComplete="organization" placeholder="Nome da empresa" className={fieldCls("company")} {...aria("company")} /> })}
                    {Field({ f: "email", label: "E-mail", children: <input type="email" autoComplete="email" inputMode="email" placeholder="voce@empresa.com" className={fieldCls("email")} {...aria("email")} /> })}
                    {Field({ f: "phone", label: "Telefone / WhatsApp", children: <input type="tel" autoComplete="tel" inputMode="tel" placeholder="(00) 00000-0000" className={fieldCls("phone")} {...aria("phone")} /> })}
                    {Field({
                      f: "segment",
                      label: "Segmento",
                      children: (
                        <select className={cn(fieldCls("segment", !data.segment), "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 12 12%22><path d=%22M2 4l4 4 4-4%22 stroke=%22%238A94A6%22 fill=%22none%22/></svg>')] bg-[length:12px] bg-[right_center] bg-no-repeat pr-6")} {...aria("segment")}>
                          <option value="" disabled>Selecione</option>
                          {siteConfig.form.segments.map((s) => (
                            <option key={s} value={s} className="bg-graphite text-paper">{s}</option>
                          ))}
                        </select>
                      ),
                    })}
                    {Field({
                      f: "solution",
                      label: "Tipo de solução",
                      children: (
                        <select className={cn(fieldCls("solution", !data.solution), "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 12 12%22><path d=%22M2 4l4 4 4-4%22 stroke=%22%238A94A6%22 fill=%22none%22/></svg>')] bg-[length:12px] bg-[right_center] bg-no-repeat pr-6")} {...aria("solution")}>
                          <option value="" disabled>Selecione</option>
                          {siteConfig.form.solutionTypes.map((s) => (
                            <option key={s} value={s} className="bg-graphite text-paper">{s}</option>
                          ))}
                        </select>
                      ),
                    })}
                    <div className="md:col-span-2">
                      {Field({
                        f: "message",
                        label: "Descrição do projeto",
                        children: (
                          <textarea rows={5} placeholder="Conte o contexto, o desafio atual e o que você espera alcançar." className={cn(fieldCls("message"), "resize-y")} {...aria("message")} />
                        ),
                      })}
                    </div>
                  </div>

                  {/* Honeypot anti-spam (invisível para pessoas) */}
                  <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                    <label htmlFor="f-website">Website</label>
                    <input id="f-website" name="website" tabIndex={-1} autoComplete="off" value={data.website} onChange={update("website")} />
                  </div>

                  <AnimatePresence>
                    {(status === "error" || status === "not_configured") && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div role="alert" className="mt-10 rounded-xl border border-paper/15 bg-void/60 p-4 text-sm text-fog">
                          <p className="text-paper">{serverMsg}</p>
                          {status === "not_configured" && (
                            <p className="mt-1">
                              {wa
                                ? "Você pode enviar as mesmas informações agora pelo WhatsApp."
                                : siteConfig.contact.email
                                  ? `Envie as informações para ${siteConfig.contact.email}.`
                                  : "Tente novamente mais tarde."}
                            </p>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="mt-12 flex flex-col gap-4 border-t border-paper/[.08] pt-8 md:flex-row md:items-center md:justify-between">
                    <p className="max-w-xs text-xs leading-relaxed text-mist">
                      Ao enviar, você concorda com o tratamento dos dados conforme a nossa{" "}
                      <Link href="/privacidade" className="text-fog underline decoration-paper/30 underline-offset-2 hover:text-paper">
                        Política de Privacidade
                      </Link>
                      .
                    </p>
                    <div className="flex flex-col gap-3 sm:flex-row">
                      {wa && (
                        <a
                          href={whatsappUrl(buildWhatsappMessage(data)) ?? "#"}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-paper/15 px-5 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-fog transition-colors hover:border-[#25D366]/70 hover:text-paper"
                        >
                          <WhatsIcon /> Enviar via WhatsApp
                        </a>
                      )}
                      <Button type="submit" disabled={status === "sending"} aria-busy={status === "sending"}>
                        {status === "sending" ? "Enviando…" : "Iniciar um projeto"}
                      </Button>
                    </div>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>

      {/* Botão flutuante de WhatsApp (somente se configurado) */}
      {wa && (
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Conversar pelo WhatsApp"
          className="fixed bottom-5 right-5 z-40 flex h-13 w-13 items-center justify-center rounded-full border border-paper/15 bg-graphite/90 p-3.5 text-paper shadow-[0_10px_40px_-10px_rgba(0,0,0,.8)] backdrop-blur transition-all hover:border-[#25D366]/70 hover:text-[#25D366]"
        >
          <WhatsIcon className="h-6 w-6" />
        </a>
      )}
    </section>
  );
}
