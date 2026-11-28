import offers from "@/content/offers.json";

const aiOffers = offers.items.filter((offer) => offer.track === "ai");

/**
 * Produkttreppe als Raster-Leiste: Nummern statt Kreise, aktive Stufe mit
 * 4px-Linie in MG Blue (Gestaltung) und Near-Black-Schrift (Information).
 * Nur auf weißem Grund verwenden.
 */
export default function StageTimeline({ activeSlug }: { activeSlug?: string }) {
  return (
    <ol className="grid grid-cols-1 sm:grid-cols-5">
      {aiOffers.map((offer) => {
        const isActive = offer.slug === activeSlug;
        return (
          <li
            key={offer.slug}
            aria-current={isActive ? "step" : undefined}
            className={`flex items-baseline gap-space-3 py-space-3 sm:flex-col sm:gap-space-2 sm:pr-space-4 ${
              isActive
                ? "border-l-4 border-mg-blue pl-space-3 sm:border-t-4 sm:border-l-0 sm:pl-0"
                : "border-l border-light-grey pl-[15px] sm:border-t sm:border-l-0 sm:pt-[15px] sm:pl-0"
            } ${isActive ? "sm:pt-space-3" : ""}`}
          >
            <span
              className={`font-headline text-h2 font-semibold tabular-nums ${
                isActive ? "text-near-black" : "text-mg-grey"
              }`}
            >
              {String(offer.stepNumber).padStart(2, "0")}
            </span>
            <span
              className={`text-body-sm ${isActive ? "font-semibold text-near-black" : "text-mg-grey"}`}
            >
              {offer.stageLabel}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
