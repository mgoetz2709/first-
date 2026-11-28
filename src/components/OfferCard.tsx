import Link from "next/link";
import type offersData from "@/content/offers.json";

type Offer = (typeof offersData)["items"][number];

/**
 * Angebot als Zeile statt Karte (DESIGN.md: asymmetrisches Raster statt Kartenraster).
 * Stufe | Name, Charakterisierung, Beschreibung | Format und Link. Die ganze Zeile ist klickbar.
 */
export default function OfferCard({ offer }: { offer: Offer }) {
  const hasStep = offer.stepNumber !== "—";
  return (
    <li className="border-t border-light-grey first:border-t-0">
      <Link
        href={`/angebote/${offer.slug}`}
        className="group grid gap-space-3 py-space-6 md:grid-cols-12 md:gap-space-6"
      >
        <div className="md:col-span-3">
          {hasStep && (
            <span
              aria-hidden="true"
              className="block font-headline text-h1 font-bold text-mg-grey tabular-nums"
            >
              {String(offer.stepNumber).padStart(2, "0")}
            </span>
          )}
          <span className="mg-label mt-space-2 block">{offer.stageLabel}</span>
        </div>
        <div className="md:col-span-6">
          <h3 className="font-headline text-h2 font-semibold text-near-black group-hover:text-deep-blue">
            {offer.name}
          </h3>
          <p className="mt-space-1 font-headline text-h3 font-semibold text-mg-grey">
            {offer.characterization}
          </p>
          <p className="mt-space-3 text-body-sm text-near-black">{offer.shortDescription}</p>
        </div>
        <div className="md:col-span-3">
          <p className="text-caption text-mg-grey">{offer.format}</p>
          <span className="mt-space-4 inline-flex items-center gap-space-2 text-body-sm font-semibold text-deep-blue underline decoration-1 underline-offset-4 group-hover:text-near-black">
            Details zu {offer.name} <span aria-hidden="true">→</span>
          </span>
        </div>
      </Link>
    </li>
  );
}
