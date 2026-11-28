import Link from "next/link";
import { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

/**
 * Buttons nach DESIGN.md.
 * primary:   Deep Blue, weiße Schrift (5,86:1). Konflikt K1: CI sieht MG Blue vor,
 *            Weiß auf MG Blue erreicht nur 3,16:1.
 * secondary: 1px Near Black, Hover Deep Blue.
 * inverse:   für den dunklen Abschluss-CTA (MG Grey): weiß mit Near-Black-Schrift.
 * ghost:     Textlink in Deep Blue.
 * Keine Rundungen, keine Schatten.
 */
type Variant = "primary" | "secondary" | "inverse" | "ghost";

const variantClasses: Record<Variant, string> = {
  primary: "bg-deep-blue text-white hover:bg-near-black",
  secondary:
    "border border-near-black text-near-black hover:border-deep-blue hover:text-deep-blue",
  inverse: "bg-white text-near-black hover:bg-light-grey focus-visible:outline-white",
  ghost:
    "!px-0 text-deep-blue underline decoration-1 underline-offset-4 hover:text-near-black",
};

const baseClasses =
  "inline-flex min-h-12 items-center justify-center gap-space-2 px-space-5 py-space-3 text-body-sm font-semibold transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50";

export function LinkButton({
  href,
  variant = "primary",
  className = "",
  children,
  ...rest
}: {
  href: string;
  variant?: Variant;
} & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <Link
      href={href}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      {...rest}
    >
      {children}
    </Link>
  );
}

export function Button({
  variant = "primary",
  className = "",
  children,
  ...rest
}: {
  variant?: Variant;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
