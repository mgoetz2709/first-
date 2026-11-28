import { ReactNode } from "react";
import Container from "@/components/Container";

/** Abschnitt mit einheitlichem vertikalem Rhythmus (space-8 bis space-10). */
export default function Section({
  children,
  muted = false,
  className = "",
  id,
}: {
  children: ReactNode;
  /** Off White statt Weiß. Achtung: darauf kein MG Blue als Text (DESIGN.md K3). */
  muted?: boolean;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`py-section ${muted ? "bg-off-white" : ""} ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}
