import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: `Como a ${siteConfig.name} trata os dados pessoais enviados por este site.`,
  alternates: { canonical: "/privacidade" },
};

const sections = [
  {
    t: "1. Dados coletados",
    p: "Coletamos apenas as informações que você fornece voluntariamente no formulário de contato: nome, empresa, e-mail, telefone/WhatsApp, segmento, tipo de solução desejada e descrição do projeto.",
  },
  {
    t: "2. Finalidade",
    p: "Os dados são utilizados exclusivamente para responder à sua solicitação, entender as necessidades do seu projeto e manter comunicação relacionada a ele.",
  },
  {
    t: "3. Base legal",
    p: "O tratamento é realizado com base no seu consentimento e em procedimentos preliminares relacionados a uma possível contratação, conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).",
  },
  {
    t: "4. Compartilhamento",
    p: "Não vendemos nem cedemos seus dados. Eles podem ser processados por fornecedores de infraestrutura estritamente necessários à operação do site e ao recebimento das mensagens (como serviços de hospedagem e envio de e-mail).",
  },
  {
    t: "5. Armazenamento e segurança",
    p: "Adotamos medidas técnicas e organizacionais razoáveis para proteger as informações contra acesso não autorizado. Os dados são mantidos pelo tempo necessário ao atendimento da finalidade.",
  },
  {
    t: "6. Cookies",
    p: "Este site não utiliza cookies de rastreamento ou publicidade. Caso ferramentas de análise sejam adicionadas no futuro, esta política será atualizada.",
  },
  {
    t: "7. Seus direitos",
    p: "Você pode solicitar a confirmação, o acesso, a correção ou a exclusão dos seus dados, bem como revogar o consentimento a qualquer momento, pelos canais de contato informados no site.",
  },
];

export default function PrivacyPage() {
  return (
    <section className="relative pb-24 pt-32 md:pb-36 md:pt-44">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_60%)]" />
      <div className="container-x relative max-w-3xl">
        <p className="eyebrow">Institucional</p>
        <h1 className="mt-6 font-display text-[clamp(2.2rem,6vw,4rem)] font-medium leading-[1.02] tracking-[-0.035em]">Política de Privacidade</h1>
        <p className="mt-6 text-fog">
          Esta política descreve como a {siteConfig.name} trata os dados pessoais enviados por meio deste site.
        </p>
        <p className="mt-4 rounded-lg border border-paper/10 bg-graphite/60 p-4 text-xs text-mist">
          Modelo-base. Recomenda-se revisão jurídica e inclusão dos dados do controlador (razão social, CNPJ e canal do
          encarregado) antes da publicação definitiva.
        </p>
        <div className="mt-12 space-y-10">
          {sections.map((s) => (
            <div key={s.t} className="border-t border-paper/[.08] pt-6">
              <h2 className="font-display text-xl font-medium">{s.t}</h2>
              <p className="mt-3 leading-relaxed text-fog">{s.p}</p>
            </div>
          ))}
        </div>
        <Link href="/" className="mt-16 inline-block font-mono text-[0.7rem] uppercase tracking-[0.2em] text-signal-soft hover:text-paper">
          ← Voltar para o início
        </Link>
      </div>
    </section>
  );
}
