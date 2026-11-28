import type { Metadata } from "next";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import StageTimeline from "@/components/StageTimeline";
import OfferCard from "@/components/OfferCard";
import SectionIntro from "@/components/ui/SectionIntro";
import offers from "@/content/offers.json";

export const metadata: Metadata = {
  title: "Angebote",
  description: offers.hero.subheading,
};

export default function AngebotePage() {
  const interimOffers = offers.items.filter((offer) => offer.track === "interim");
  const aiOffers = offers.items.filter((offer) => offer.track === "ai");

  return (
    <>
      <Section>
        <SectionHeading
          eyebrow={offers.hero.eyebrow}
          heading={offers.hero.heading}
          subheading={offers.hero.subheading}
          level="h1"
        />
        <div className="mt-space-7 grid md:grid-cols-12 md:gap-space-6">
          <p className="mg-highlight text-body-sm text-near-black md:col-span-8 md:col-start-5">
            {offers.priceNote}
          </p>
        </div>
      </Section>

      <Section className="!pt-0">
        <SectionIntro number="01" label="Weg 1" heading="Klassisches Interim Management">
          <p className="text-near-black">
            Sie brauchen jemanden, der Verantwortung übernimmt und liefert – unabhängig von AI.
          </p>
        </SectionIntro>
        <ul className="mt-space-6">
          {interimOffers.map((offer) => (
            <OfferCard key={offer.slug} offer={offer} />
          ))}
        </ul>
      </Section>

      <Section className="!pt-0">
        <SectionIntro number="02" label="Weg 2" heading="AI-Transformation – die Produkttreppe">
          <p className="text-near-black">
            Jedes Angebot deckt einen Abschnitt des AI Transformation Playbooks ab – von der
            ersten Diagnose bis zur laufenden Partnerschaft.
          </p>
        </SectionIntro>
        <div className="mt-space-7">
          <StageTimeline />
        </div>
        <ul className="mt-space-7">
          {aiOffers.map((offer) => (
            <OfferCard key={offer.slug} offer={offer} />
          ))}
        </ul>
      </Section>
    </>
  );
}
