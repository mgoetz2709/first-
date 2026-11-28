import ClosingCta from "@/components/ui/ClosingCta";
import Section from "@/components/Section";
import StageTimeline from "@/components/StageTimeline";
import { LinkButton } from "@/components/Button";
import Slash from "@/components/ui/Slash";
import type offersData from "@/content/offers.json";

type Offer = (typeof offersData)["items"][number];

export default function OfferDetailView({ offer }: { offer: Offer }) {
  const hasStep = offer.stepNumber !== "—";
  return (
    <>
      <Section>
        <div className="max-w-3xl">
          <p className="mg-label">
            {hasStep && (
              <>
                <span className="tabular-nums">{String(offer.stepNumber).padStart(2, "0")}</span>
                <Slash className="mx-space-2" />
              </>
            )}
            {offer.stageLabel}
          </p>
          <h1 className="mt-space-4 font-headline text-h1 font-bold text-mg-grey">{offer.name}</h1>
          <p className="mt-space-2 font-headline text-h3 font-semibold text-near-black">
            {offer.characterization}
          </p>
          <p className="mt-space-5 max-w-2xl text-near-black">{offer.shortDescription}</p>
          <LinkButton href={offer.ctaHref} variant="primary" className="mt-space-6">
            {offer.ctaLabel}
          </LinkButton>
        </div>

        {offer.track === "ai" && (
          <div className="mt-space-8">
            <StageTimeline activeSlug={offer.slug} />
          </div>
        )}
      </Section>

      <Section className="!pt-0">
        <div className="grid gap-space-8 border-t border-mg-blue pt-space-7 md:grid-cols-12 md:gap-space-6">
          <div className="space-y-space-5 md:col-span-7">
            {offer.longDescription.map((paragraph, i) => (
              <p key={i} className="text-near-black">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="space-y-space-6 md:col-span-4 md:col-start-9">
            <div>
              <h2 className="mg-label">Für wen</h2>
              <p className="mt-space-3 text-body-sm text-near-black">{offer.targetGroup}</p>
            </div>
            <div>
              <h2 className="mg-label">Format</h2>
              <p className="mt-space-3 text-body-sm text-near-black">{offer.format}</p>
            </div>
            <div className="mg-highlight">
              <h2 className="mg-label !text-near-black">Ergebnisse</h2>
              <ul className="mg-slash-list mt-space-3 space-y-space-2 text-body-sm text-near-black">
                {offer.deliverables.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      <ClosingCta
        heading={`Interesse an ${offer.name}?`}
        body="Jedes Angebot wird individuell nach einem Erstgespräch zugeschnitten — ganz ohne Verpflichtung."
        cta={{ label: offer.ctaLabel, href: offer.ctaHref }}
      />
    </>
  );
}
