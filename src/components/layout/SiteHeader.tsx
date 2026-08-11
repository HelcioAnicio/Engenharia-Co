"use client";

import Link from "next/link";
import { useState } from "react";
import { FaDraftingCompass, FaWhatsapp } from "react-icons/fa";
import { FiChevronDown, FiMenu, FiX } from "react-icons/fi";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { NAV_LINKS, site } from "@/data/site";

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAreasOpen, setMobileAreasOpen] = useState(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-surface/95 backdrop-blur supports-backdrop-filter:bg-surface/80">
        <Container>
          <div className="flex h-20 items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-2.5 font-heading text-lg font-bold tracking-tight text-primary"
              onClick={() => setMobileOpen(false)}
            >
              <span className="flex h-9 w-9 items-center justify-center rounded bg-primary text-white">
                <FaDraftingCompass aria-hidden />
              </span>
              <span className="hidden sm:inline">{site.shortName.toUpperCase()}</span>
            </Link>

            <nav className="hidden items-center gap-1 lg:flex">
              {NAV_LINKS.map((link) =>
                "children" in link ? (
                  <div key={link.href} className="group relative">
                    <Link
                      href={link.href}
                      className="flex items-center gap-1 rounded px-3 py-2 text-sm font-medium text-ink-muted transition-colors hover:bg-surface-alt hover:text-primary"
                    >
                      {link.label}
                      <FiChevronDown aria-hidden className="text-xs" />
                    </Link>
                    <div className="invisible absolute left-0 top-full min-w-64 translate-y-1 rounded border border-border bg-white p-2 opacity-0 shadow-lg transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block rounded px-3 py-2.5 text-sm text-ink-muted hover:bg-surface-alt hover:text-primary"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="rounded px-3 py-2 text-sm font-medium text-ink-muted transition-colors hover:bg-surface-alt hover:text-primary"
                  >
                    {link.label}
                  </Link>
                )
              )}
            </nav>

            <div className="hidden lg:block">
              <Button href="/contato" size="md">
                Solicitar Orçamento
              </Button>
            </div>

            <button
              type="button"
              aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
              className="flex h-10 w-10 items-center justify-center rounded text-primary lg:hidden"
              onClick={() => setMobileOpen((open) => !open)}
            >
              {mobileOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </Container>
      </header>
      <div className="h-20" aria-hidden />

      {mobileOpen && (
        <div className="fixed inset-0 top-20 z-40 overflow-y-auto bg-surface lg:hidden">
          <Container className="flex flex-col gap-1 py-6">
            {NAV_LINKS.map((link) =>
              "children" in link ? (
                <div key={link.href} className="border-b border-border py-1">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between rounded px-2 py-3 text-left text-base font-medium text-primary"
                    onClick={() => setMobileAreasOpen((open) => !open)}
                  >
                    {link.label}
                    <FiChevronDown
                      aria-hidden
                      className={mobileAreasOpen ? "rotate-180 transition-transform" : "transition-transform"}
                    />
                  </button>
                  {mobileAreasOpen && (
                    <div className="flex flex-col gap-1 pb-3 pl-4">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="rounded px-2 py-2.5 text-sm text-ink-muted"
                          onClick={() => setMobileOpen(false)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="border-b border-border px-2 py-3 text-base font-medium text-primary"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              )
            )}

            <div className="mt-4 flex flex-col gap-3">
              <Button href="/contato" size="lg" onClick={() => setMobileOpen(false)}>
                Solicitar Orçamento
              </Button>
              <Button href={site.whatsappHref} variant="whatsapp" size="lg" icon={<FaWhatsapp />} iconPosition="left">
                Falar no WhatsApp
              </Button>
            </div>
          </Container>
        </div>
      )}
    </>
  );
}
