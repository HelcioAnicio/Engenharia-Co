import Link from "next/link";
import { FiChevronRight } from "react-icons/fi";
import { Container } from "./Container";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <div className="border-b border-border bg-surface-alt">
      <Container>
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 py-3 text-xs text-ink-muted">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <span key={item.label} className="flex items-center gap-2">
                {item.href && !isLast ? (
                  <Link href={item.href} className="hover:text-primary transition-colors">
                    {item.label}
                  </Link>
                ) : (
                  <span className={isLast ? "font-medium text-primary" : ""}>{item.label}</span>
                )}
                {!isLast && <FiChevronRight aria-hidden className="text-border-dark/40" />}
              </span>
            );
          })}
        </nav>
      </Container>
    </div>
  );
}
