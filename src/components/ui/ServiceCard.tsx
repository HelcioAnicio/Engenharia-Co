import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { FaDraftingCompass, FaClipboardCheck, FaHardHat } from "react-icons/fa";
import type { Service } from "@/data/services";

const ICONS = {
  drafting: FaDraftingCompass,
  clipboard: FaClipboardCheck,
  hardhat: FaHardHat,
};

export function ServiceCard({ service }: { service: Service }) {
  const Icon = ICONS[service.icon];
  return (
    <Link
      href={`/areas-de-atuacao/${service.slug}`}
      className="group relative flex h-full flex-col overflow-hidden border border-border bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)]"
    >
      <Icon
        aria-hidden
        className="absolute -right-4 -top-4 text-primary/5 transition-opacity group-hover:text-primary/10"
        size={120}
      />
      <div className="relative mb-6 flex h-12 w-12 items-center justify-center rounded bg-surface-alt text-primary">
        <Icon aria-hidden size={22} />
      </div>
      <h3 className="relative mb-3 font-heading text-lg font-bold text-primary">{service.name}</h3>
      <p className="relative mb-8 flex-1 text-sm leading-relaxed text-ink-muted">{service.shortDescription}</p>
      <span className="relative flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-primary transition-colors group-hover:text-accent-dark">
        Saiba mais
        <FiArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden />
      </span>
    </Link>
  );
}
