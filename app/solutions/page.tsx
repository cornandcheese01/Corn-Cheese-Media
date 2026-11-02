import type { Metadata } from "next";

import { GlassButton } from "@/components/ui/glass-button";
import { HoverCard } from "@/components/ui/hover-card";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal, RevealText } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { solutions, type SolutionCategory } from "@/content/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Solutions",
  description: solutions.items.map((s) => s.title).join(", "),
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero eyebrow={solutions.eyebrow} headline={"Solutions\nbuilt for you."}>
        <CategoryNav />
      </PageHero>

      {/* One band per category: its heading, then its three services as hover cards. */}
      {solutions.categories.map((category, ci) => (
        <CategoryCards key={category.slug} category={category} flipped={ci % 2 === 1} />
      ))}

      <Section tone="ink" className="py-24 md:py-28">
        <div className="shell">
          <RevealText
            text={"Talk to us\nabout your brand."}
            as="h2"
            className="display-sm text-white"
            lines={[<span key="accent" className="text-corn">Talk to us</span>, "about your brand."]}
          />
          <Reveal delay={0.16} className="mt-10">
            <GlassButton href={solutions.cta.href} tone="onDark">
              {solutions.cta.label}
            </GlassButton>
          </Reveal>
        </div>
      </Section>
    </>
  );
}

/* -------------------------------------------------------------------- */

/** The three parent categories as a jump menu, directly under the page headline. */
function CategoryNav() {
  return (
    <Reveal delay={0.3} amount={0.05} className="mt-14 md:mt-20">
      <nav aria-label="Solution categories">
        <ol className="grid md:grid-cols-3">
          {solutions.categories.map((category) => (
            <li
              key={category.slug}
              className="border-b border-t-[3px] border-line md:border-b-0 md:border-r md:last:border-r-0"
              style={{ borderTopColor: category.theme.accent }}
            >
              <a
                href={`#${category.slug}`}
                data-cursor="link"
                className="group flex items-start gap-4 py-5 md:px-6 md:py-7 md:first:pl-0"
              >
                <span className="font-display text-[0.75rem] font-medium tabular-nums tracking-[0.18em] text-brand">
                  {category.number}
                </span>
                <span className="flex-1">
                  <span className="block font-display text-[1.05rem] font-medium leading-snug tracking-tightest text-white transition-colors duration-500 ease-brand group-hover:text-brand">
                    {category.title}
                  </span>
                  <span className="mt-1 block font-body text-[0.85rem] text-grey">
                    {category.items.length} solutions
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="font-display text-lg text-grey transition-[color,transform] duration-500 ease-brand group-hover:translate-y-0.5 group-hover:text-brand"
                >
                  &darr;
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </Reveal>
  );
}

/**
 * A parent category: number, title and introduction, then its services as the
 * same hover cards as the homepage "What can we do for you" - one tall card
 * beside two stacked (mirrored on alternate categories), or two tall cards
 * side by side when a category has two services. Each card fills with
 * the category's own colour on hover and opens its description.
 */
function CategoryCards({ category, flipped }: { category: SolutionCategory; flipped: boolean }) {
  return (
    <Section tone="ink" id={category.slug} className="relative py-20 md:py-28 lg:py-32">
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[3px]"
        style={{ backgroundColor: category.theme.accent }}
      />
      <div className="shell">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal y={14} amount={0.1}>
            <div className="mb-6 flex items-center justify-center gap-4">
              <span className="h-px w-8" style={{ backgroundColor: category.theme.accent }} aria-hidden="true" />
              <span className="kicker !text-white/55">Category {category.number}</span>
              <span className="h-px w-8" style={{ backgroundColor: category.theme.accent }} aria-hidden="true" />
            </div>
          </Reveal>

          <RevealText text={category.title} as="h2" className="display-sm text-white" />

          <Reveal delay={0.14} amount={0.1}>
            <p className="mx-auto mt-6 max-w-xl font-body text-base text-white/60 md:text-lg">
              {category.intro}
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 md:mt-16 md:gap-5 lg:h-[clamp(520px,70vh,680px)] lg:grid-cols-2 lg:grid-rows-2">
          {category.items.map((item, i) => (
            <Reveal
              key={item.slug}
              delay={i * 0.08}
              amount={0.15}
              className={cn(
                "min-h-0",
                // Three services: one tall card beside two stacked. Two services: two tall cards side by side.
                category.items.length === 2
                  ? cn("lg:row-span-2 lg:row-start-1", (i === 0) !== flipped ? "lg:col-start-1" : "lg:col-start-2")
                  : i === 0
                    ? cn("lg:row-span-2 lg:row-start-1", flipped ? "lg:col-start-2" : "lg:col-start-1")
                    : cn(flipped ? "lg:col-start-1" : "lg:col-start-2", i === 1 ? "lg:row-start-1" : "lg:row-start-2"),
              )}
            >
              <HoverCard
                id={item.slug}
                image={item.image}
                title={item.title}
                eyebrow={item.number}
                fill={category.theme.accent}
              >
                <p className="font-body text-[0.9rem] leading-[1.6] text-white/95">{item.body}</p>
              </HoverCard>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
