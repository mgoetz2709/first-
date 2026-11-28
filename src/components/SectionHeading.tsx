import Slash from "@/components/ui/Slash";

/**
 * Seiten- oder Abschnittsüberschrift. Immer linksbündig (DESIGN.md, Abschnitt 3);
 * `align` bleibt aus Kompatibilitätsgründen erhalten, zentriert aber nicht mehr.
 */
export default function SectionHeading({
  eyebrow,
  heading,
  subheading,
  level = "h2",
}: {
  eyebrow?: string;
  heading: string;
  subheading?: string;
  align?: "left" | "center";
  level?: "h1" | "h2";
}) {
  const Heading = level;

  return (
    <div className="max-w-3xl">
      {eyebrow && (
        <p className="mg-label">
          <Slash className="mr-space-2" />
          {eyebrow}
        </p>
      )}
      <Heading
        className={`mt-space-4 ${
          level === "h1" ? "text-h1 font-bold text-mg-grey" : "text-h2 font-semibold text-near-black"
        }`}
      >
        {heading}
      </Heading>
      {subheading && <p className="mt-space-5 max-w-2xl text-body text-near-black">{subheading}</p>}
    </div>
  );
}
