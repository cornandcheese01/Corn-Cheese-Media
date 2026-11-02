import Image from "next/image";
import { type ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * HOVER CARD
 * -----------------------------------------------------------------------
 * The "What can we do for you" card, shared by the homepage Services section
 * and the Solutions page: a photo with its title bottom-left; on hover (or tap
 * / keyboard focus) the photo gives way to a solid fill and the card's content
 * opens beneath the title, lifting it. Pure CSS, so it stays a Server Component.
 *
 * `fill` is the solid colour the card turns (default: the brand blue).
 */
export function HoverCard({
  image,
  title,
  eyebrow,
  fill,
  id,
  className,
  children,
}: {
  image: string;
  title: string;
  eyebrow?: string;
  fill?: string;
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <article
      id={id}
      tabIndex={0}
      className={cn(
        "group relative h-[340px] scroll-mt-28 cursor-default overflow-hidden rounded-[18px] bg-[#101826] outline-none md:h-[380px] lg:h-full",
        className,
      )}
    >
      <Image
        src={image}
        alt=""
        fill
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="object-cover transition-[opacity,transform] duration-700 ease-brand group-hover:scale-105 group-hover:opacity-0 group-focus:opacity-0"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/10 transition-opacity duration-500 group-hover:opacity-0 group-focus:opacity-0"
      />
      {/* The solid fill that replaces the photo. */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-0 opacity-0 transition-opacity duration-500 ease-brand group-hover:opacity-100 group-focus:opacity-100",
          !fill && "bg-brand",
        )}
        style={fill ? { backgroundColor: fill } : undefined}
      />

      {eyebrow ? (
        <span className="absolute left-6 top-6 font-display text-[0.8rem] font-medium tabular-nums tracking-[0.18em] text-white/80 md:left-7 md:top-7">
          {eyebrow}
        </span>
      ) : null}

      {/* expand / collapse mark */}
      <span
        aria-hidden="true"
        className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-sm transition-colors duration-500 group-hover:bg-transparent group-focus:bg-transparent"
      >
        <svg viewBox="0 0 16 16" className="h-4 w-4 group-hover:hidden group-focus:hidden" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M2 6V2h4M14 6V2h-4M2 10v4h4M14 10v4h-4" />
        </svg>
        <svg viewBox="0 0 16 16" className="hidden h-4 w-4 group-hover:block group-focus:block" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M6 2v4H2M10 2v4h4M6 14v-4H2M10 14v-4h4" />
        </svg>
      </span>

      <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
        <h3 className="font-display text-[clamp(1.4rem,2vw,1.9rem)] font-medium leading-tight tracking-[-0.01em] text-white">
          {title}
        </h3>
        {/* grid-rows 0fr -> 1fr animates the content's height, lifting the title as it opens */}
        <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-brand group-hover:grid-rows-[1fr] group-focus:grid-rows-[1fr]">
          <div className="overflow-hidden">
            <div className="pt-4">{children}</div>
          </div>
        </div>
      </div>
    </article>
  );
}
