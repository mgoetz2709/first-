/** Sichtbar markierter Platzhalter für fehlendes Bildmaterial. */
export default function PlaceholderImage({
  label,
  aspect = "aspect-[4/3]",
  className = "",
}: {
  label: string;
  aspect?: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`flex ${aspect} w-full items-center justify-center border border-dashed border-deep-blue bg-white p-space-5 ${className}`}
    >
      <span className="text-caption text-deep-blue">{label}</span>
    </div>
  );
}
