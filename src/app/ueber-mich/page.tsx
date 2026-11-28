import type { Metadata } from "next";
import Image from "next/image";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import ClosingCta from "@/components/ui/ClosingCta";
import SectionIntro from "@/components/ui/SectionIntro";
import KeyNumber from "@/components/ui/KeyNumber";
import home from "@/content/home.json";
import ueberMich from "@/content/ueber-mich.json";

export const metadata: Metadata = {
  title: "Über mich",
  description: ueberMich.hero.subheading,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Markus Goetz",
  jobTitle: "Interim Manager",
  url: "https://www.markusgoetz.net/ueber-mich",
  description: ueberMich.hero.subheading,
  worksFor: {
    "@type": "Organization",
    name: "Markus Goetz Interim Management",
  },
};

export default function UeberMichPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Section>
        <div className="grid gap-space-7 md:grid-cols-12 md:gap-space-6">
          <div className="md:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-light-grey">
              <Image
                src="/images/markus-goetz-portrait.jpg"
                alt={ueberMich.portraitAlt}
                fill
                priority
                sizes="(min-width: 1152px) 470px, (min-width: 768px) 40vw, 100vw"
                className="object-cover grayscale"
              />
            </div>
          </div>
          <div className="md:col-span-7 md:pl-space-6">
            <SectionHeading
              eyebrow={ueberMich.hero.eyebrow}
              heading={ueberMich.hero.heading}
              subheading={ueberMich.hero.subheading}
              level="h1"
            />
            <dl className="mt-space-7 grid gap-x-space-6 sm:grid-cols-2">
              {ueberMich.credentials.map((c) => (
                <div key={c.label} className="border-t border-light-grey py-space-4">
                  <dt className="mg-label">{c.label}</dt>
                  <dd className="mt-space-2 text-body-sm text-near-black">{c.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      {/* 01 Werdegang */}
      <Section className="!pt-0">
        <SectionIntro number="01" />
        <div className="mt-space-6 grid gap-space-7 md:grid-cols-12 md:gap-space-6">
          {/* Kennzahlen aus dem Werdegang (identisch mit der Startseite) */}
          <div className="grid grid-cols-2 gap-space-6 md:col-span-4 md:grid-cols-1 md:content-start [&>*:first-child]:col-span-2 md:[&>*:first-child]:col-span-1">
            {home.keyNumbers.items.map((item) => (
              <KeyNumber
                key={item.label}
                value={item.value}
                from={"from" in item ? item.from : undefined}
                suffix={"suffix" in item ? item.suffix : undefined}
                label={item.label}
              />
            ))}
          </div>
          <div className="space-y-space-5 md:col-span-8">
            {ueberMich.bio.map((paragraph, i) => (
              <p key={i} className="text-near-black">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </Section>

      {/* 02 Haltung */}
      <Section className="!pt-0">
        <SectionIntro number="02" heading={ueberMich.philosophy.heading}>
          <div className="mg-highlight">
            <p className="text-near-black">{ueberMich.philosophy.body}</p>
          </div>
        </SectionIntro>
      </Section>

      <ClosingCta heading={ueberMich.cta.heading} body={ueberMich.cta.body} cta={ueberMich.cta.cta} />
    </>
  );
}
