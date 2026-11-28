import { ReactNode } from "react";
import Slash from "@/components/ui/Slash";

/**
 * Abschnittskopf: 1px-Linie in MG Blue, Nummer und Label („01 / Ansatz“),
 * darunter die Überschrift. Asymmetrisch: Label links (4 Spalten),
 * Überschrift und Einleitung rechts (8 Spalten).
 */
export default function SectionIntro({
  number,
  label,
  heading,
  level = "h2",
  children,
}: {
  number?: string;
  label?: string;
  heading?: string;
  level?: "h1" | "h2";
  children?: ReactNode;
}) {
  const Heading = level;
  return (
    <div className="grid gap-space-5 border-t border-mg-blue pt-space-5 md:grid-cols-12 md:gap-space-6">
      <p className="mg-label md:col-span-4">
        {number && (
          <>
            <span className="tabular-nums">{number}</span>
            {label && (
              <>
                {" "}
                <Slash className="mx-1" />{" "}
              </>
            )}
          </>
        )}
        {label}
      </p>
      {(heading || children) && (
        <div className="max-w-2xl md:col-span-8">
          {heading && (
            <Heading
              className={
                level === "h1"
                  ? "text-h1 font-bold text-mg-grey"
                  : "text-h2 font-semibold text-near-black"
              }
            >
              {heading}
            </Heading>
          )}
          {children && <div className={heading ? "mt-space-4" : ""}>{children}</div>}
        </div>
      )}
    </div>
  );
}
