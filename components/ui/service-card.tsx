"use client";

import Link from "next/link";
import { type MouseEvent, type ReactNode, useId, useState } from "react";

import { cn } from "@/lib/utils";

/**
 * SERVICE CARDS
 * -----------------------------------------------------------------------
 * Two interactive cards that share one idea: the card shows what the service
 * is, and its capabilities open on demand.
 *
 *   FlagshipCard  - a tall visual card (Content & Production). On hover the
 *                   visual dims behind a solid colour fill and the capability
 *                   list opens under the title.
 *   CompactCard   - an editorial text card (Growth & Digital). On hover it
 *                   lifts to navy and the capability list fades in.
 *
 * Opening works three ways:
 *   - hover, only on devices that can hover (`[@media(hover:hover)]:` variants,
 *     written out in full so Tailwind can see them), so a
 *     touch screen never gets a "stuck" hover state;
 *   - tap / click anywhere on the card, or Enter / Space on its title button
 *     (`aria-expanded`), which is what makes it usable on mobile and by keyboard;
 *   - a mouse leaving closes a click-opened card again.
 *
 * The capability list is always in the document - collapsed visually, not
 * removed - so screen readers get every capability without opening anything.
 * The "details" link sits outside the collapsible region so it is never a
 * hidden tab stop.
 */

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={cn("h-4 w-4 transition-transform duration-500 ease-brand motion-reduce:transition-none", open && "rotate-45")}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M8 2v12M2 8h12" />
    </svg>
  );
}

function List({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cn("grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2", className)}>
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 font-body text-[0.86rem] leading-snug text-white/90">
          <span aria-hidden="true" className="mt-[0.5em] h-1 w-1 shrink-0 rounded-full bg-current opacity-70" />
          {item}
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */

export function FlagshipCard({
  number,
  title,
  summary,
  items,
  href,
  visual,
  fill,
  className,
}: {
  number: string;
  title: string;
  summary: string;
  items: readonly string[];
  href: string;
  /** The card's picture; sits behind the text and is dimmed when the card opens. */
  visual: ReactNode;
  /** The solid colour the card fills with when open. */
  fill: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const toggleUnlessLink = (e: MouseEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest("a")) return;
    setOpen((v) => !v);
  };

  return (
    <article
      onClick={toggleUnlessLink}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      className={cn(
        "group relative h-[520px] cursor-pointer overflow-hidden rounded-[6px] bg-[#070B16] sm:h-[560px] lg:h-full lg:min-h-[560px]",
        className,
      )}
    >
      <div
        className={cn(
          "absolute inset-0 transition-[opacity,transform] duration-700 ease-brand motion-reduce:transition-none",
          open && "scale-[1.04] opacity-0",
          "[@media(hover:hover)]:group-hover:scale-[1.04] [@media(hover:hover)]:group-hover:opacity-0",
        )}
      >
        {visual}
      </div>

      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-0 opacity-0 transition-opacity duration-500 ease-brand motion-reduce:transition-none",
          open && "opacity-100",
          "[@media(hover:hover)]:group-hover:opacity-100",
        )}
        style={{ backgroundColor: fill }}
      />

      <span className="absolute left-6 top-6 font-display text-[0.8rem] font-medium tabular-nums tracking-[0.18em] text-white/80 md:left-7 md:top-7">
        {number}
      </span>
      <span
        aria-hidden="true"
        className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-sm"
      >
        <Chevron open={open} />
      </span>

      <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
        <h3 className="font-display text-[clamp(1.5rem,2.1vw,2rem)] font-medium leading-tight tracking-tightest text-white">
          {/* Keyboard and screen-reader control. Pointer taps anywhere on the card reach it via the article's onClick. */}
          <button type="button" aria-expanded={open} aria-controls={panelId} className="text-left">
            {title}
          </button>
        </h3>
        <p className="mt-3 max-w-[30ch] font-body text-[0.98rem] leading-snug text-white/85">{summary}</p>

        <div
          id={panelId}
          className={cn(
            "grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-brand motion-reduce:transition-none",
            open && "grid-rows-[1fr]",
            "[@media(hover:hover)]:group-hover:grid-rows-[1fr]",
          )}
        >
          <div className="overflow-hidden">
            <List items={items} className="pt-6" />
          </div>
        </div>

        <Link
          href={href}
          data-cursor="link"
          className="relative z-[2] mt-6 inline-flex items-center gap-2 font-display text-[0.75rem] font-medium uppercase tracking-[0.16em] text-white transition-opacity duration-300 hover:opacity-80"
        >
          Service details <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */

export function CompactCard({
  number,
  title,
  description,
  items,
  href,
  className,
}: {
  number: string;
  title: string;
  description: string;
  items: readonly string[];
  href: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const toggleUnlessLink = (e: MouseEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest("a")) return;
    setOpen((v) => !v);
  };

  return (
    <article
      onClick={toggleUnlessLink}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      className={cn(
        "group relative flex cursor-pointer flex-col overflow-hidden rounded-[6px] border border-line bg-offwhite p-6 transition-[background-color,border-color] duration-500 ease-brand motion-reduce:transition-none md:p-7",
        open && "border-brand/70 bg-brand-soft",
        "[@media(hover:hover)]:hover:border-brand/70 [@media(hover:hover)]:hover:bg-brand-soft",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="font-display text-[0.8rem] font-medium tabular-nums tracking-[0.18em] text-brand">{number}</span>
        <span
          aria-hidden="true"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-white/80"
        >
          <Chevron open={open} />
        </span>
      </div>

      <h3 className="mt-5 font-display text-[clamp(1.3rem,1.7vw,1.6rem)] font-medium leading-tight tracking-tightest text-white">
        <button type="button" aria-expanded={open} aria-controls={panelId} className="text-left">
          {title}
        </button>
      </h3>
      {/*
        The description and the capability list share one spot. Below lg the
        list is a normal collapsible under the description. From lg up the
        two sit in the same grid cell and cross-fade, so a card never changes
        height when it opens.
      */}
      <div className="mt-3 lg:grid lg:[&>*]:col-start-1 lg:[&>*]:row-start-1">
        <p
          className={cn(
            "font-body text-[0.95rem] leading-[1.6] text-grey transition-opacity duration-500 ease-brand motion-reduce:transition-none",
            open && "lg:opacity-0",
            "[@media(hover:hover)]:lg:group-hover:opacity-0",
          )}
        >
          {description}
        </p>

        <div
          id={panelId}
          className={cn(
            "grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-brand motion-reduce:transition-none lg:grid-rows-[1fr]",
            open && "grid-rows-[1fr]",
          )}
        >
          <div className="overflow-hidden">
            <List
              items={items}
              className={cn(
                "mt-6 border-t border-line pt-5 transition-opacity duration-500 ease-brand motion-reduce:transition-none lg:mt-0 lg:border-0 lg:pt-0 lg:opacity-0",
                open && "lg:opacity-100",
                "[@media(hover:hover)]:lg:group-hover:opacity-100",
              )}
            />
          </div>
        </div>
      </div>

      <div className="mt-auto flex items-center justify-between gap-4 pt-6">
        <span
          aria-hidden="true"
          className={cn(
            "font-display text-[0.7rem] font-medium uppercase tracking-[0.16em] text-grey transition-opacity duration-300",
            open && "lg:opacity-0",
            "[@media(hover:hover)]:group-hover:opacity-0",
          )}
        >
          {items.length} capabilities
        </span>
        <Link
          href={href}
          data-cursor="link"
          className="relative z-[2] ml-auto inline-flex items-center gap-2 font-display text-[0.75rem] font-medium uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:text-brand"
        >
          Service details <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </article>
  );
}
