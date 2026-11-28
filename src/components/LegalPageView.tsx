import Section from "@/components/Section";

type LegalSection = {
  heading: string;
  body: string;
};

export default function LegalPageView({
  heading,
  intro,
  sections,
}: {
  heading: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <Section>
      <div className="max-w-3xl">
        <h1 className="font-headline text-h1 font-bold text-mg-grey">{heading}</h1>
        <p className="mt-space-4 text-body-sm text-near-black">{intro}</p>
      </div>

      <div className="mt-space-8 border-t border-mg-blue">
        {sections.map((section) => (
          <div
            key={section.heading}
            className="grid gap-space-3 border-b border-light-grey py-space-6 md:grid-cols-12 md:gap-space-6"
          >
            <h2 className="font-headline text-h3 font-semibold text-near-black md:col-span-4">
              {section.heading}
            </h2>
            <p className="whitespace-pre-line text-body-sm text-near-black md:col-span-8">
              {section.body}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
