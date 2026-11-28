/**
 * Nummerierte Zeilen statt Kartenraster (DESIGN.md, Abschnitt 4/5).
 * Asymmetrisch: Nummer | Titel | Text. Nummer in Barlow 24px+:
 * MG Blue nur auf Weiß (3,16:1, großer Text), auf Off White MG Grey (K3).
 */
export default function NumberedRows({
  items,
  onMuted = false,
  headingLevel = "h3",
}: {
  items: { number?: string; title: string; body: string }[];
  onMuted?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <ol className="mt-space-6">
      {items.map((item, i) => (
        <li
          key={item.title}
          className="grid gap-space-3 border-t border-light-grey py-space-6 first:border-t-0 md:grid-cols-12 md:gap-space-6"
        >
          <span
            aria-hidden="true"
            className={`font-headline text-h2 font-semibold tabular-nums md:col-span-1 ${
              onMuted ? "text-mg-grey" : "text-mg-blue"
            }`}
          >
            {item.number ?? i + 1}
          </span>
          <Heading className="font-headline text-h3 font-semibold text-mg-grey md:col-span-4">
            {item.title}
          </Heading>
          <p className="text-near-black md:col-span-7 lg:col-span-6 lg:col-start-7">{item.body}</p>
        </li>
      ))}
    </ol>
  );
}
