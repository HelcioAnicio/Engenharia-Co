import Link from "next/link";
import { FaDraftingCompass, FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { FiClock, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { Container } from "@/components/ui/Container";
import { FOOTER_NAV, site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="relative border-t border-border-dark bg-primary-dark text-white">
      <Container className="py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div className="flex flex-col gap-4 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 font-heading text-lg font-bold text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded bg-accent text-white">
                <FaDraftingCompass aria-hidden />
              </span>
              {site.shortName.toUpperCase()}
            </Link>
            <p className="text-sm leading-relaxed text-white/70">{site.tagline}</p>
            <p className="font-mono text-xs text-white/50">
              {site.crea} · CNPJ {site.cnpj}
            </p>
          </div>

          <div>
            <h3 className="mb-5 text-xs font-bold uppercase tracking-widest text-white/50">Navegação</h3>
            <ul className="flex flex-col gap-3 text-sm">
              {FOOTER_NAV.institucional.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-white/75 hover:text-white hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-xs font-bold uppercase tracking-widest text-white/50">Áreas de Atuação</h3>
            <ul className="flex flex-col gap-3 text-sm">
              {FOOTER_NAV.areas.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-white/75 hover:text-white hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="mb-4 mt-8 text-xs font-bold uppercase tracking-widest text-white/50">Redes</h3>
            <ul className="flex items-center gap-3">
              <li>
                <a
                  href={site.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded border border-white/15 text-white/75 hover:border-white/40 hover:text-white"
                >
                  <FaLinkedin />
                </a>
              </li>
              <li>
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded border border-white/15 text-white/75 hover:border-white/40 hover:text-white"
                >
                  <FaInstagram />
                </a>
              </li>
              <li>
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="flex h-9 w-9 items-center justify-center rounded border border-white/15 text-white/75 hover:border-white/40 hover:text-white"
                >
                  <FaWhatsapp />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-xs font-bold uppercase tracking-widest text-white/50">Contato</h3>
            <ul className="flex flex-col gap-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <FiMapPin className="mt-0.5 shrink-0" aria-hidden />
                <span>
                  {site.address.street}, {site.address.district} <br /> {site.address.cityState} — {site.address.zip}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <FiPhone className="shrink-0" aria-hidden />
                <a href={`tel:${site.phoneHref}`} className="hover:text-white">
                  {site.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <FiMail className="shrink-0" aria-hidden />
                <a href={`mailto:${site.email}`} className="hover:text-white">
                  {site.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <FiClock className="shrink-0" aria-hidden />
                {site.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. Todos os direitos reservados.{" "}
            {FOOTER_NAV.legal.map((item, index) => (
              <span key={item.href}>
                {" | "}
                <Link href={item.href} className="hover:text-white hover:underline">
                  {item.label}
                </Link>
                {index === FOOTER_NAV.legal.length - 1 ? "" : ""}
              </span>
            ))}
          </p>
          <p>
            Desenvolvido por <span className="text-white/70">{site.developedBy}</span>
          </p>
        </div>
      </Container>
    </footer>
  );
}
