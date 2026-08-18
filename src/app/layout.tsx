import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { JsonLd } from "@/components/ui/JsonLd";
import { site } from "@/data/site";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: {
    default: `${site.name} | Projetos, Consultoria e Gerenciamento de Engenharia em ${site.city}`,
    template: `%s | ${site.name}`,
  },
  description: `Empresa de engenharia em ${site.city}. Projetos executivos, laudos técnicos e gerenciamento de obras com CREA ativo e ART. Solicite um orçamento.`,
  keywords: [
    "empresa de engenharia",
    "projetos de engenharia",
    "laudo técnico",
    "gerenciamento de obras",
    site.city,
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.siteUrl,
    logo: `${site.siteUrl}/logo.png`,
    email: site.email,
    telephone: site.phoneHref,
    sameAs: [site.social.linkedin, site.social.instagram],
  };

  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    image: `${site.siteUrl}/logo.png`,
    telephone: site.phoneHref,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.city,
      addressRegion: site.state,
      postalCode: site.address.zip,
      addressCountry: "BR",
    },
    openingHours: "Mo-Fr 08:00-18:00",
    url: site.siteUrl,
  };

  return (
    <html lang="pt-BR" className={`${montserrat.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col antialiased">
        <JsonLd data={organizationJsonLd} />
        <JsonLd data={localBusinessJsonLd} />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
