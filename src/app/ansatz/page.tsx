import type { Metadata } from "next";
import Image from "next/image";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import ClosingCta from "@/components/ui/ClosingCta";
import NumberedRows from "@/components/ui/NumberedRows";
import SectionIntro from "@/components/ui/SectionIntro";
import ansatz from "@/content/ansatz.json";

export const metadata: Metadata = {
  title: "Ansatz",
  description: ansatz.hero.subheading,
};

const nr = (n: number) => String(n).padStart(2, "0");

export default function AnsatzPage() {
  return (
    <>
      {/* Hero: Text 7 Spalten, Foto 5 Spalten, entsättigt */}
      <Section>
        <div className="grid gap-space-7 md:grid-cols-12 md:items-end md:gap-space-6">
          <div className="md:col-span-7">
            <SectionHeading
              eyebrow={ansatz.hero.eyebrow}
              heading={ansatz.hero.heading}
              subheading={ansatz.hero.subheading}
              level="h1"
            />
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-light-grey">
              <Image
                src="/images/markus-goetz-event.jpg"
                alt="Markus Goetz"
                fill
                priority
                sizes="(min-width: 1152px) 360px, (min-width: 768px) 33vw, 100vw"
                className="object-cover object-top grayscale"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* 01 Verlässlichkeit */}
      <Section className="!pt-0">
        <SectionIntro number="01" heading={ansatz.reliability.heading} />
        <NumberedRows items={ansatz.reliability.points} />
      </Section>

      {/* 02 Methode */}
      <Section className="!pt-0">
        <SectionIntro number="02" heading={ansatz.method.heading}>
          <p className="text-near-black">{ansatz.method.intro}</p>
        </SectionIntro>
        <NumberedRows items={ansatz.method.points} />
      </Section>

      {/* 03 Bogen: Ablauf typografisch statt Chips */}
      <Section muted>
        <SectionIntro number="03" heading={ansatz.intro.heading}>
          <p className="text-near-black">{ansatz.intro.body}</p>
        </SectionIntro>
        <div className="mt-space-7 grid md:grid-cols-12 md:gap-space-6">
          <ol className="flex flex-wrap items-baseline gap-x-space-4 gap-y-space-3 md:col-span-8 md:col-start-5">
            {ansatz.arc.map((word, i) => (
              <li key={word} className="flex items-baseline gap-space-4">
                <span className="font-headline text-h3 font-semibold text-near-black">{word}</span>
                {i < ansatz.arc.length - 1 && (
                  <span aria-hidden="true" className="text-mg-grey">
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* 04 Die Grundidee: Nummern statt Icons */}
      <Section>
        <SectionIntro number="04" heading="Die Grundidee" />
        <ol className="mt-space-7 grid gap-space-6 sm:grid-cols-2 lg:grid-cols-4">
          {ansatz.bigPicture.map((item, i) => (
            <li key={item.illustration} className="border-t border-light-grey pt-space-5">
              <span
                aria-hidden="true"
                className="font-headline text-h1 font-bold text-mg-blue tabular-nums"
              >
                {nr(i + 1)}
              </span>
              <h3 className="mt-space-3 font-headline text-h3 font-semibold text-mg-grey">
                {item.title}
              </h3>
              <p className="mt-space-2 text-body-sm text-near-black">{item.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* 05 Die 7 Phasen */}
      <Section muted>
        <SectionIntro number="05" heading="Die 7 Phasen im Detail">
          <p className="text-body-sm text-near-black">{ansatz.intro.note}</p>
        </SectionIntro>
        <ol className="mt-space-7">
          {ansatz.phases.map((phase) => (
            <li
              key={phase.number}
              className="grid gap-space-3 border-t border-light-grey py-space-5 md:grid-cols-12 md:items-baseline md:gap-space-6"
            >
              <span
                aria-hidden="true"
                className="font-headline text-h2 font-semibold text-mg-grey tabular-nums md:col-span-1"
              >
                {phase.number}
              </span>
              <div className="md:col-span-7">
                <h3 className="font-headline text-h3 font-semibold text-near-black">
                  {phase.title}
                </h3>
                <p className="mt-space-1 text-body-sm text-near-black">{phase.goal}</p>
              </div>
              <p className="text-body-sm font-semibold text-deep-blue md:col-span-4">
                <span aria-hidden="true" className="mr-space-2 font-headline">
                  →
                </span>
                {phase.output}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {/* 06 Prinzipien */}
      <Section>
        <SectionIntro number="06" />
        <ul className="mt-space-6 grid gap-space-6 md:grid-cols-3">
          {ansatz.principles.map((principle) => (
            <li key={principle.title}>
              <h3 className="font-headline text-h3 font-semibold text-mg-grey">
                {principle.title}
              </h3>
              <p className="mt-space-2 text-body-sm text-near-black">{principle.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <ClosingCta heading={ansatz.cta.heading} body={ansatz.cta.body} cta={ansatz.cta.cta} />
    </>
  );
}
