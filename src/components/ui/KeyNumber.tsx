"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Key Number in Display-Größe: Zahl in MG Blue (nur auf weißem Grund, DESIGN.md K3),
 * Beschriftung als Label in MG Grey. Zählt beim Erscheinen hoch.
 *
 * - Ohne JavaScript und bei prefers-reduced-motion steht sofort der Endwert.
 * - Kein Layoutsprung: Der Endwert reserviert den Platz (unsichtbare Ebene im selben Grid-Feld).
 * - Screenreader lesen immer den Endwert.
 */
export default function KeyNumber({
  value,
  from = 0,
  prefix = "",
  suffix = "",
  label,
  placeholder,
}: {
  value: number;
  from?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  /** Sichtbare Markierung, wenn die Zahl noch nicht belegt ist. */
  placeholder?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);
  const final = `${prefix}${value}${suffix}`;

  useEffect(() => {
    const el = ref.current;
    if (!el || placeholder) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Nur animieren, wenn die Zahl beim Laden noch nicht sichtbar ist.
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    setShown(from);
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const duration = 1200;
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setShown(Math.round(from + (value - from) * eased));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, from, placeholder]);

  return (
    <div>
      <p className="font-headline text-display font-bold text-mg-blue tabular-nums">
        <span className="sr-only">{placeholder ?? final}</span>
        <span ref={ref} aria-hidden="true" className="grid">
          <span className="invisible col-start-1 row-start-1">{placeholder ? "00" : final}</span>
          <span className="col-start-1 row-start-1">
            {placeholder ? "00" : `${prefix}${shown}${suffix}`}
          </span>
        </span>
      </p>
      <p className="mg-label mt-space-3 max-w-[16rem]">{label}</p>
      {placeholder && (
        <p className="mt-space-2 inline-block border border-dashed border-deep-blue px-space-2 py-space-1 text-caption text-deep-blue">
          {placeholder}
        </p>
      )}
    </div>
  );
}
