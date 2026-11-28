import Image from "next/image";
import Link from "next/link";
import Container from "@/components/Container";
import { site } from "@/lib/content";

/**
 * Footer hell (DESIGN.md: höchstens ein dunkler Abschnitt pro Seite, der Abschluss-CTA).
 * Farblogo auf Weiß, Labels und Nebentext in MG Grey.
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-light-grey bg-white">
      <Container className="grid gap-space-7 py-space-8 md:grid-cols-12 md:gap-space-6">
        <div className="md:col-span-6">
          <Image
            src="/brand/logo-color.png"
            alt={site.siteName}
            width={226}
            height={90}
            className="h-10 w-auto"
          />
          <p className="mt-space-5 max-w-sm text-body-sm text-mg-grey">{site.footerTagline}</p>
        </div>

        <div className="md:col-span-3">
          <p className="mg-label">Navigation</p>
          <ul className="mt-space-4 space-y-space-2">
            {site.primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-body-sm text-near-black hover:text-deep-blue"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <p className="mg-label">Rechtliches</p>
          <ul className="mt-space-4 space-y-space-2">
            {site.footerLegalNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-body-sm text-near-black hover:text-deep-blue"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={`mailto:${site.contactEmail}`}
                className="text-body-sm break-all text-near-black hover:text-deep-blue"
              >
                {site.contactEmail}
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-light-grey">
        <Container className="py-space-5 text-caption text-mg-grey">
          © {year} {site.siteName}. Alle Rechte vorbehalten.
        </Container>
      </div>
    </footer>
  );
}
