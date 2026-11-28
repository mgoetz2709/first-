import type { Metadata } from "next";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";
import SectionIntro from "@/components/ui/SectionIntro";
import kontakt from "@/content/kontakt.json";

export const metadata: Metadata = {
  title: "Kontakt",
  description: kontakt.hero.subheading,
};

export default function KontaktPage() {
  return (
    <>
      <Section>
        <SectionHeading
          eyebrow={kontakt.hero.eyebrow}
          heading={kontakt.hero.heading}
          subheading={kontakt.hero.subheading}
          level="h1"
        />
      </Section>

      <Section id="formular" className="!pt-0">
        <SectionIntro number="01" heading={kontakt.form.heading}>
          <p className="text-near-black">{kontakt.form.body}</p>
          <div className="mt-space-7">
            <ContactForm />
          </div>
        </SectionIntro>
      </Section>
    </>
  );
}
