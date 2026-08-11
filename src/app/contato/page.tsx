import type { Metadata } from "next";
import { FaWhatsapp } from "react-icons/fa";
import { FiClock, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContactForm } from "@/components/forms/ContactForm";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `Contato e Orçamento | ${site.name} — Engenharia em ${site.city}`,
  description: "Solicite um orçamento de projeto, laudo ou gerenciamento de obra. Retorno de um engenheiro em até 1 dia útil.",
  path: "/contato",
});

const fullAddress = `${site.address.street}, ${site.address.district}, ${site.address.cityState}, ${site.address.zip}`;

export default function ContatoPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Contato" }]} />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="mb-14 max-w-3xl">
            <h1 className="font-heading text-4xl font-bold leading-tight text-primary sm:text-5xl">
              Vamos tirar seu projeto do papel
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-ink-muted">
              Conte o que você precisa — mesmo que o escopo ainda esteja no rascunho. Um engenheiro analisa e retorna
              com uma primeira orientação em até 1 dia útil.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr]">
            <div className="border border-border bg-white p-6 sm:p-10">
              <ContactForm />
            </div>

            <div className="flex flex-col gap-8">
              <div className="border border-border bg-surface-alt p-8">
                <h2 className="mb-6 font-heading text-lg font-bold text-primary">Contato direto</h2>
                <ul className="flex flex-col gap-5 text-sm text-ink-muted">
                  <li className="flex items-start gap-3">
                    <FiPhone className="mt-0.5 shrink-0 text-primary" aria-hidden />
                    <a href={`tel:${site.phoneHref}`} className="hover:text-primary">
                      {site.phoneDisplay}
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <FaWhatsapp className="mt-0.5 shrink-0 text-[#25D366]" aria-hidden />
                    <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                      WhatsApp: {site.whatsappDisplay}
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <FiMail className="mt-0.5 shrink-0 text-primary" aria-hidden />
                    <a href={`mailto:${site.email}`} className="hover:text-primary">
                      {site.email}
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <FiMapPin className="mt-0.5 shrink-0 text-primary" aria-hidden />
                    <span>
                      {site.address.street}, {site.address.district} <br /> {site.address.cityState} —{" "}
                      {site.address.zip}
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FiClock className="mt-0.5 shrink-0 text-primary" aria-hidden />
                    {site.hours}
                  </li>
                </ul>
              </div>

              <div className="h-64 overflow-hidden border border-border">
                <iframe
                  title={`Mapa — ${site.name}`}
                  src={`https://www.google.com/maps?q=${encodeURIComponent(fullAddress)}&output=embed`}
                  className="h-full w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
