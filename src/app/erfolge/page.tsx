import type { Metadata } from "next";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import ClosingCta from "@/components/ui/ClosingCta";
import SectionIntro from "@/components/ui/SectionIntro";
import erfolge from "@/content/erfolge.json";
import testimonials from "@/content/testimonials.json";

export const metadata: Metadata = {
  title: "Erfolge",
  description: erfolge.hero.subheading,
};

const nr = (n: number) => String(n).padStart(2, "0");

export default function ErfolgePage() {
  return (
    <>
      <Section>
        <SectionHeading
          eyebrow={erfolge.hero.eyebrow}
          heading={erfolge.hero.heading}
          subheading={erfolge.hero.subheading}
          level="h1"
        />
        <div className="mt-space-6 grid md:grid-cols-12 md:gap-space-6">
          <p className="text-near-black md:col-span-7 md:col-start-6">{erfolge.intro.body}</p>
        </div>
      </Section>

      {/* 01 Referenzen: Person links, Zitat rechts */}
      <Section className="!pt-0">
        <SectionIntro number="01" heading={testimonials.heading} />
        <div className="mt-space-7 space-y-space-8">
          {testimonials.items.map((item) => (
            <figure
              key={item.id}
              className="grid gap-space-5 md:grid-cols-12 md:gap-space-6"
            >
              <figcaption className="md:col-span-4">
                <p className="font-headline text-h3 font-semibold text-near-black">{item.name}</p>
                <p className="mt-space-1 text-body-sm text-near-black">{item.roleAtEngagement}</p>
                <p className="text-body-sm text-mg-grey">{item.roleToday}</p>
                {item.linkedIn && (
                  <a
                    href={item.linkedIn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-space-3 inline-flex min-h-12 items-center text-body-sm font-semibold text-deep-blue underline decoration-1 underline-offset-4 hover:text-near-black"
                  >
                    LinkedIn-Profil
                  </a>
                )}
              </figcaption>
              <blockquote className="mg-highlight space-y-space-4 text-near-black md:col-span-8">
                {item.quote.split("\n\n").map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </blockquote>
            </figure>
          ))}
        </div>
      </Section>

      {/* 02 Fallbeispiele: Nummer statt Illustration, Ergebnis hervorgehoben */}
      <Section muted>
        <div className="space-y-space-8">
          {erfolge.caseStudies.map((study, i) => (
            <article
              key={study.id}
              className="grid gap-space-5 border-t border-mg-blue pt-space-5 md:grid-cols-12 md:gap-space-6"
            >
              <div className="md:col-span-4">
                <p
                  aria-hidden="true"
                  className="font-headline text-h1 font-bold text-mg-grey tabular-nums"
                >
                  {nr(i + 1)}
                </p>
                <p className="mg-label mt-space-3">{study.industry}</p>
                <p className="mt-space-1 text-caption text-mg-grey">{study.clientType}</p>
              </div>
              <div className="md:col-span-8">
                <h2 className="font-headline text-h2 font-semibold text-near-black">
                  {study.title}
                </h2>
                <dl className="mt-space-5 space-y-space-5">
                  <div>
                    <dt className="mg-label">Herausforderung</dt>
                    <dd className="mt-space-2 text-near-black">{study.challenge}</dd>
                  </div>
                  <div>
                    <dt className="mg-label">Vorgehen</dt>
                    <dd className="mt-space-2 text-near-black">{study.approach}</dd>
                  </div>
                  <div className="bg-white p-space-5 md:p-space-6 border-l-4 border-mg-blue">
                    <dt className="mg-label !text-near-black">Ergebnis</dt>
                    <dd className="mt-space-2 text-near-black">{study.result}</dd>
                  </div>
                </dl>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <ClosingCta heading={erfolge.cta.heading} body={erfolge.cta.body} cta={erfolge.cta.cta} />
    </>
  );
}
