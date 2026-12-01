import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Logo } from "@/components/ui/Logo";
import { CurrentYear } from "./CurrentYear";

const links = [
  { label: "Home", href: "/#top" },
  { label: "Sobre", href: "/#sobre" },
  { label: "Soluções", href: "/#solucoes" },
  { label: "Projetos", href: "/#projetos" },
  { label: "Contato", href: "/#contato" },
  { label: "Privacidade", href: "/privacidade" },
];

const socialLabels: Record<keyof typeof siteConfig.social, string> = {
  linkedin: "LinkedIn",
  instagram: "Instagram",
  github: "GitHub",
  x: "X",
  youtube: "YouTube",
};

export function Footer() {
  const socials = (Object.entries(siteConfig.social) as [keyof typeof siteConfig.social, string][]).filter(
    ([, url]) => url.trim() !== "",
  );

  return (
    <footer className="relative overflow-hidden border-t border-paper/[.07] bg-void">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
      <div className="container-x relative py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <Logo />
            <p className="mt-6 max-w-sm font-display text-2xl font-medium leading-tight tracking-[-0.02em] text-paper md:text-3xl">
              {siteConfig.tagline}
            </p>
          </div>

          <nav aria-label="Rodapé" className="md:col-span-3">
            <p className="eyebrow mb-5">Navegação</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 md:grid-cols-1">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-fog transition-colors hover:text-paper">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="eyebrow mb-5">Contato</p>
            <ul className="space-y-3 text-sm text-fog">
              {siteConfig.contact.email && (
                <li>
                  <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-paper">
                    {siteConfig.contact.email}
                  </a>
                </li>
              )}
              <li>
                <Link href="/#contato" className="hover:text-paper">
                  Iniciar um projeto →
                </Link>
              </li>
            </ul>
            {socials.length > 0 && (
              <>
                <p className="eyebrow mb-4 mt-8">Redes</p>
                <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-fog">
                  {socials.map(([key, url]) => (
                    <li key={key}>
                      <a href={url} target="_blank" rel="noopener noreferrer" className="hover:text-paper">
                        {socialLabels[key]}
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>

        <div aria-hidden="true" className="mt-20 select-none overflow-hidden">
          <p className="whitespace-nowrap font-display text-[16.5vw] font-medium leading-[0.8] tracking-[-0.06em] text-paper/[.04] md:text-[12.5vw]">
            DEEP CORE
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-paper/[.07] pt-6 text-xs text-mist md:flex-row md:items-center md:justify-between">
          <p>
            © <CurrentYear /> {siteConfig.name}. Todos os direitos reservados.
          </p>
          <p className="font-mono uppercase tracking-[0.18em]">{siteConfig.signature}</p>
        </div>
      </div>
    </footer>
  );
}
