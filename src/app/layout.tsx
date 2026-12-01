import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { siteConfig } from "@/config/site";
import { solutions } from "@/content";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/ui/MotionProvider";
import "./globals.css";

// Fontes auto-hospedadas (variáveis, subset latin) — sem dependência de rede no build.
const display = localFont({
  src: "../../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2",
  variable: "--font-space-grotesk",
  weight: "300 700",
  display: "swap",
});
const sans = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});
const mono = localFont({
  src: "../../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-jetbrains",
  weight: "100 800",
  display: "swap",
  preload: false,
});

const title = `${siteConfig.name} | Tecnologia, Software e Ecossistemas Digitais`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: title, template: `%s · ${siteConfig.name}` },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "Cyber Deep Core",
    "CYBER DEEP CORE",
    "CyberDeepCore",
    "cyberdeepcore",
    "empresa de tecnologia",
    "ecossistema digital",
    "arquitetura digital",
    "desenvolvimento de software",
    "software sob medida",
    "business intelligence",
    "dashboards",
    "inteligência financeira",
    "infraestrutura digital",
    "integração de sistemas",
    "automação",
    "desenvolvimento web",
    "posicionamento digital",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: "/",
    siteName: siteConfig.name,
    title,
    description: siteConfig.description,
  },
  twitter: { card: "summary_large_image", title, description: siteConfig.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: false, email: false, address: false },
  category: "technology",
  verification: {
    google: siteConfig.verification.google || undefined,
    other: siteConfig.verification.bing ? { "msvalidate.01": siteConfig.verification.bing } : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: "#08090C",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const sameAs = Object.values(siteConfig.social).filter(Boolean);
  const phone = siteConfig.contact.whatsapp ? `+${siteConfig.contact.whatsapp}` : undefined;
  const orgId = `${siteConfig.url}/#organization`;
  // Dados estruturados: ajudam o Google a reconhecer a marca, o nome do site e os serviços.
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: siteConfig.name,
        alternateName: siteConfig.alternateNames,
        url: `${siteConfig.url}/`,
        logo: { "@type": "ImageObject", url: `${siteConfig.url}/logo.png`, width: 512, height: 512 },
        image: `${siteConfig.url}/logo.png`,
        slogan: siteConfig.tagline,
        description: siteConfig.description,
        areaServed: { "@type": "Country", name: "Brasil" },
        knowsAbout: solutions.map((s) => s.title),
        ...(siteConfig.contact.email && { email: siteConfig.contact.email }),
        ...(phone && { telephone: phone }),
        ...((siteConfig.contact.email || phone) && {
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "sales",
            availableLanguage: ["Portuguese", "English"],
            areaServed: "BR",
            ...(siteConfig.contact.email && { email: siteConfig.contact.email }),
            ...(phone && { telephone: phone }),
          },
        }),
        ...(sameAs.length && { sameAs }),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Soluções",
          itemListElement: solutions.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.title, description: `${s.lead} ${s.body}` },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        name: siteConfig.name,
        alternateName: siteConfig.alternateNames,
        url: `${siteConfig.url}/`,
        inLanguage: "pt-BR",
        publisher: { "@id": orgId },
      },
    ],
  };

  return (
    <html lang="pt-BR" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-paper focus:px-5 focus:py-3 focus:text-sm focus:text-void"
        >
          Pular para o conteúdo
        </a>
        <MotionProvider>
          <Header />
          <main id="conteudo">{children}</main>
          <Footer />
        </MotionProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
