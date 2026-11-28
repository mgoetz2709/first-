"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Container from "@/components/Container";
import { LinkButton } from "@/components/Button";
import { site } from "@/lib/content";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-light-grey bg-white">
      <Container className="flex h-20 items-center justify-between gap-space-6">
        <Link href="/" onClick={() => setMenuOpen(false)} className="shrink-0">
          <Image
            src="/brand/logo-color.png"
            alt={site.siteName}
            width={226}
            height={90}
            priority
            className="h-10 w-auto"
          />
        </Link>

        <nav className="hidden items-center gap-space-6 lg:flex" aria-label="Hauptnavigation">
          {site.primaryNav.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`border-b-2 py-space-2 text-body-sm font-medium text-near-black transition-colors hover:text-deep-blue ${
                  active ? "border-deep-blue" : "border-transparent"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <LinkButton href="/kontakt" variant="primary">
            Erstgespräch vereinbaren
          </LinkButton>
        </div>

        <button
          type="button"
          className="-mr-space-3 inline-flex h-12 w-12 items-center justify-center text-near-black lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? "Menü schließen" : "Menü öffnen"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            aria-hidden="true"
          >
            {menuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="square" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="square" />
            )}
          </svg>
        </button>
      </Container>

      {menuOpen && (
        <div id="mobile-nav" className="border-t border-light-grey bg-white lg:hidden">
          <Container className="flex flex-col py-space-4">
            {site.primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="border-b border-light-grey py-space-4 text-body font-medium text-near-black hover:text-deep-blue"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <LinkButton
              href="/kontakt"
              variant="primary"
              className="mt-space-5 w-full"
              onClick={() => setMenuOpen(false)}
            >
              Erstgespräch vereinbaren
            </LinkButton>
          </Container>
        </div>
      )}
    </header>
  );
}
