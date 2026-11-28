import type { Metadata } from "next";
import Section from "@/components/Section";
import { LinkButton } from "@/components/Button";

export const metadata: Metadata = {
  title: "Anmeldung bestätigt",
};

export default async function NewsletterBestaetigtPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const ok = status === "ok";

  return (
    <Section>
      <div className="max-w-xl border-t border-mg-blue pt-space-6">
        <h1 className="font-headline text-h1 font-bold text-mg-grey">
          {ok ? "Anmeldung bestätigt" : "Link ungültig oder abgelaufen"}
        </h1>
        <p className="mt-space-4 text-near-black">
          {ok
            ? "Vielen Dank — Ihre E-Mail-Adresse ist bestätigt. Markus Goetz meldet sich mit einer kurzen Rückmeldung zu Ihrer Situation."
            : "Dieser Bestätigungslink ist ungültig oder nicht mehr aktuell. Bitte fordern Sie über den AI-Potenzial-Scout auf der Startseite einen neuen Link an."}
        </p>
        <div className="mt-space-6">
          <LinkButton href="/" variant="primary">
            Zur Startseite
          </LinkButton>
        </div>
      </div>
    </Section>
  );
}
