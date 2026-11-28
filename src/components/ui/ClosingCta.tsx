import Image from "next/image";
import Container from "@/components/Container";
import { LinkButton } from "@/components/Button";
import { site } from "@/lib/content";

/**
 * Abschluss-CTA — der einzige dunkle Abschnitt einer Seite (MG Grey, weißes Logo).
 * Kontrast: Weiß auf MG Grey 5,10:1. Kein Blau auf MG Grey (DESIGN.md, Abschnitt 2).
 */
export default function ClosingCta({
  heading,
  body,
  cta,
}: {
  heading: string;
  body?: string;
  cta: { label: string; href: string };
}) {
  return (
    <section className="bg-mg-grey py-section text-white">
      <Container>
        <div className="grid gap-space-7 md:grid-cols-12 md:gap-space-6">
          <div className="md:col-span-4">
            <Image
              src="/brand/logo-white.png"
              alt={site.siteName}
              width={226}
              height={90}
              className="h-10 w-auto"
            />
          </div>
          <div className="md:col-span-8">
            <h2 className="max-w-2xl font-headline text-h1 font-bold text-white">{heading}</h2>
            {body && <p className="mt-space-4 max-w-xl text-white">{body}</p>}
            <LinkButton href={cta.href} variant="inverse" className="mt-space-6">
              {cta.label}
            </LinkButton>
          </div>
        </div>
      </Container>
    </section>
  );
}
