import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Section from "@/components/Section";
import Container from "@/components/Container";
import LogoBand from "@/components/LogoBand";
import { LinkButton } from "@/components/Button";
import ClosingCta from "@/components/ui/ClosingCta";
import KeyNumber from "@/components/ui/KeyNumber";
import SectionIntro from "@/components/ui/SectionIntro";
import home from "@/content/home.json";

export const metadata: Metadata = {
  title: "Startseite — MGIM",
};

type Teaser = {
  eyebrow: string;
  heading: string;
  body: string;
  cta: { label: string; href: string };
};

/** Zweistellige Abschnittsnummer: 1 → „01“. */
const nr = (n: number) => String(n).padStart(2, "0");

/**
 * Teaser als nummerierte Zeile statt Icon-Karte (DESIGN.md: Beweise statt Icons).
 * Asymmetrisch: Nummer und Label links, Überschrift und Text rechts.
 */
function TeaserRow({ teaser, number }: { teaser: Teaser; number: number }) {
  return (
    <article className="grid gap-space-4 border-t border-light-grey py-space-7 md:grid-cols-12 md:gap-space-6">
      <div className="md:col-span-4">
        <p className="font-headline text-h1 font-bold text-mg-grey tabular-nums" aria-hidden="true">
          {nr(number)}
        </p>
        <p className="mg-label mt-space-2">{teaser.eyebrow}</p>
      </div>
      <div className="md:col-span-8 lg:col-span-7">
        <h3 className="font-headline text-h2 font-semibold text-near-black">{teaser.heading}</h3>
        <p className="mt-space-4 text-near-black">{teaser.body}</p>
        <Link
          href={teaser.cta.href}
          className="mt-space-5 inline-flex min-h-12 items-center gap-space-2 font-semibold text-deep-blue underline decoration-1 underline-offset-4 hover:text-near-black"
        >
          {teaser.cta.label} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}

export default function Home() {
  const about = home.aboutTeaser;

  return (
    <>
      {/* Hero: Kernaussage in Display-Größe, Slash als einziger Akzent */}
      <section className="pt-space-8 pb-space-8 md:pt-space-10">
        <Container>
          <div className="grid gap-space-7 md:grid-cols-12 md:gap-space-6">
            <div className="md:col-span-9">
              <p className="mg-label">{home.hero.eyebrow}</p>
              <h1 className="mt-space-5 font-headline text-hero font-bold text-mg-grey hyphens-auto">
                {home.hero.heading}
              </h1>
            </div>
            <div aria-hidden="true" className="hidden md:col-span-3 md:flex md:items-end md:justify-end">
              {/* Slash als Parallelogramm, Proportion wie im Logo-Monogramm */}
              <svg viewBox="0 0 60 120" className="h-40 w-auto lg:h-56" focusable="false">
                <polygon points="34,0 60,0 26,120 0,120" className="fill-mg-blue" />
              </svg>
            </div>
          </div>

          <div className="mt-space-7 grid gap-space-6 md:grid-cols-12">
            <div className="md:col-span-7 md:col-start-6">
              <p className="text-body text-near-black md:text-[1.0625rem]">{home.hero.subheading}</p>
              <div className="mt-space-6 flex flex-col gap-space-3 sm:flex-row">
                <LinkButton href={home.hero.primaryCta.href} variant="primary">
                  {home.hero.primaryCta.label}
                </LinkButton>
                <LinkButton href={home.hero.secondaryCta.href} variant="secondary">
                  {home.hero.secondaryCta.label}
                </LinkButton>
              </div>
            </div>
          </div>

          {/* Kennzahlen: Zahl in MG Blue auf Weiß, Beschriftung als Label */}
          <div className="mt-space-9 grid gap-space-7 border-t border-mg-blue pt-space-6 sm:grid-cols-3 sm:gap-space-6">
            {home.keyNumbers.items.map((item) => (
              <KeyNumber
                key={item.label}
                value={item.value}
                from={"from" in item ? item.from : undefined}
                label={item.label}
                placeholder={"placeholder" in item ? item.placeholder : undefined}
              />
            ))}
          </div>
        </Container>
      </section>

      <LogoBand />

      {/* 01 Prinzipien: Zeilen statt Karten */}
      <Section>
        <SectionIntro number="01" label={home.sectionLabels.pillars} />
        <ol className="mt-space-6">
          {home.pillars.map((pillar, i) => (
            <li
              key={pillar.title}
              className="grid gap-space-3 border-t border-light-grey py-space-6 first:border-t-0 md:grid-cols-12 md:gap-space-6"
            >
              <span
                aria-hidden="true"
                className="font-headline text-h2 font-semibold text-mg-blue tabular-nums md:col-span-1"
              >
                {i + 1}
              </span>
              <h2 className="font-headline text-h3 font-semibold text-mg-grey md:col-span-4 lg:col-span-3">
                {pillar.title}
              </h2>
              <p className="text-near-black md:col-span-7 lg:col-span-6 lg:col-start-6">
                {pillar.body}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {/* 02 Haltung: Kernaussage als Highlight-Box */}
      <Section className="!pt-0">
        <SectionIntro number="02" label={home.sectionLabels.intro} heading={home.introSection.heading}>
          <div className="mg-highlight">
            <p className="text-near-black">{home.introSection.body}</p>
          </div>
        </SectionIntro>
      </Section>

      {/* 03–05 Ansatz, Angebote, Erfolge */}
      <Section muted>
        <TeaserRow teaser={home.approachTeaser} number={3} />
        <TeaserRow teaser={home.offersTeaser} number={4} />
        <TeaserRow teaser={home.successTeaser} number={5} />
      </Section>

      {/* 06 Über mich: Foto entsättigt, asymmetrisch */}
      <Section>
        <div className="grid gap-space-7 md:grid-cols-12 md:gap-space-6">
          <div className="md:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-light-grey">
              <Image
                src="/images/markus-goetz-event.jpg"
                alt="Markus Goetz"
                fill
                sizes="(min-width: 1152px) 470px, (min-width: 768px) 40vw, 100vw"
                className="object-cover object-top grayscale"
              />
            </div>
          </div>
          <div className="md:col-span-7 md:pl-space-6">
            <SectionIntro number="06" label={about.eyebrow} />
            <h2 className="mt-space-6 font-headline text-h1 font-bold text-mg-grey">{about.heading}</h2>
            <p className="mt-space-5 max-w-xl text-near-black">{about.body}</p>
            <LinkButton href={about.cta.href} variant="secondary" className="mt-space-6">
              {about.cta.label} <span aria-hidden="true">→</span>
            </LinkButton>
          </div>
        </div>
      </Section>

      <ClosingCta
        heading={home.finalCta.heading}
        body={home.finalCta.body}
        cta={home.finalCta.cta}
      />
    </>
  );
}
