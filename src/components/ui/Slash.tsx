/**
 * Der blaue Slash — Signature-Element der Marke (DESIGN.md, Abschnitt 5).
 * Rein dekorativ, für Screenreader ausgeblendet. Höchstens einmal pro Abschnitt.
 */
export default function Slash({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`font-headline font-bold text-mg-blue ${className}`}>
      /
    </span>
  );
}
