import { type ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Consistent vertical rhythm for every section on every page.
 *
 * The whole site is one dark theme. Tones are quiet steps within it: `white`
 * and `ink` are the black base, `offwhite` is a slightly lifted black, `tint`
 * a deep navy, and `blue` a navy-to-black gradient band (used sparingly).
 * Names are kept so every page's tone choices still read the same.
 */
export function Section({
  children,
  className,
  tone = "white",
  id,
  labelledBy,
}: {
  children: ReactNode;
  className?: string;
  tone?: "white" | "offwhite" | "tint" | "blue" | "ink";
  id?: string;
  /** id of the element that names this section, for assistive tech. */
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      data-dark-region={tone === "ink" || tone === "blue" ? "" : undefined}
      className={cn(
        "py-24 md:py-32 lg:py-40",
        tone === "white" && "bg-ink text-white",
        tone === "offwhite" && "bg-offwhite text-white",
        tone === "tint" && "bg-brand-soft text-white",
        tone === "blue" && "bg-[linear-gradient(135deg,#0B2A66_0%,#0A0A0A_100%)] text-white",
        tone === "ink" && "bg-ink text-white",
        className,
      )}
    >
      {children}
    </section>
  );
}

/** Kicker + oversized headline, the standard opening of a section. */
export function SectionHead({
  kicker,
  className,
  children,
}: {
  kicker?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("max-w-5xl", className)}>
      {kicker ? (
        <div className="mb-7 flex items-center gap-4">
          <span className="h-px w-8 bg-brand" aria-hidden="true" />
          <span className="kicker">{kicker}</span>
        </div>
      ) : null}
      {children}
    </div>
  );
}
