import type { Metadata } from "next";

import { Industries } from "@/components/sections/industries";
import { ServiceDetail } from "@/components/sections/service-detail";
import { GlassButton } from "@/components/ui/glass-button";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal, RevealText } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { serviceCategories, solutionsPage, type ServiceCategory } from "@/content/services";

export const metadata: Metadata = {
  title: "Solutions",
  description: solutionsPage.body,
};

/** One surface per category, so each reads as its own chapter. */
const TONE = ["white", "offwhite", "tint"] as const;

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow={solutionsPage.eyebrow}
        headline={"One team.\nMultiple ways to move\nyour brand forward."}
        headlineClassName="text-[clamp(2.4rem,5.6vw,5.6rem)] leading-[1.02] max-w-[18ch]"
        intro={solutionsPage.body}
        tint
      >
        <Reveal delay={0.25} amount={0.05} className="mt-10">
          <GlassButton href={solutionsPage.cta.href}>{solutionsPage.cta.label}</GlassButton>
        </Reveal>
        <CategoryNav />
      </PageHero>

      {serviceCategories.map((category, ci) => (
        <CategorySection key={category.slug} category={category} tone={TONE[ci]} serviceOffset={ci} />
      ))}

      <Industries variant="solutions" />

      <Section tone="blue" className="py-24 md:py-28 lg:py-32">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
            <div className="lg:col-span-7">
              <RevealText
                text={solutionsPage.closing.headline}
                as="h2"
                className="display-sm max-w-[16ch] text-white"
              />
            </div>
            <div className="lg:col-span-5">
              <Reveal delay={0.12}>
                <p className="lede text-white/75">{solutionsPage.closing.body}</p>
              </Reveal>
              <Reveal delay={0.2} className="mt-8">
                <GlassButton href={solutionsPage.closing.cta.href}>{solutionsPage.closing.cta.label}</GlassButton>
              </Reveal>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}

/* -------------------------------------------------------------------- */

/** The three categories as a jump menu, directly under the page headline. Anchors scroll smoothly. */
function CategoryNav() {
  return (
    <Reveal delay={0.3} amount={0.05} className="mt-14 md:mt-20">
      <nav aria-label="Service categories">
        <ol className="grid md:grid-cols-3">
          {serviceCategories.map((category) => (
            <li
              key={category.slug}
              className="border-b border-t-[3px] border-line border-t-brand md:border-b-0 md:border-r md:last:border-r-0"
            >
              <a
                href={`#${category.slug}`}
                data-cursor="link"
                className="group flex min-h-[44px] items-start gap-4 py-5 md:px-6 md:py-7 md:first:pl-0"
              >
                <span className="font-display text-[0.75rem] font-medium tabular-nums tracking-[0.18em] text-brand">
                  {category.number}
                </span>
                <span className="flex-1">
                  <span className="block font-display text-[1.05rem] font-medium leading-snug tracking-tightest text-white transition-colors duration-500 ease-brand group-hover:text-brand">
                    {category.title}
                  </span>
                  <span className="mt-1 block font-body text-[0.85rem] text-grey">
                    {category.items.length} services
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
 * A category: its number, headline and description, then each of its services
 * in full. The Content & Production chapter carries a blue glow so it has its
 * own identity next to the quieter chapters after it.
 */
function CategorySection({
  category,
  tone,
  serviceOffset,
}: {
  category: ServiceCategory;
  tone: (typeof TONE)[number];
  serviceOffset: number;
}) {
  // the running index keeps the picture left/right rhythm continuous across categories
  const before = serviceCategories.slice(0, serviceOffset).reduce((n, c) => n + c.items.length, 0);

  return (
    <Section tone={tone} id={category.slug} className="relative scroll-mt-0 py-20 md:py-28 lg:py-32">
      {serviceOffset === 0 ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_90%_0%,rgba(22,119,255,0.16)_0%,transparent_70%)]"
        />
      ) : null}
      <div className="shell relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal y={14} amount={0.1}>
              <div className="mb-7 flex items-center gap-4">
                <span className="h-px w-8 bg-brand" aria-hidden="true" />
                <span className="kicker">
                  Category {category.number} &middot; {category.title}
                </span>
              </div>
            </Reveal>
            <RevealText
              text={category.headline}
              as="h2"
              className="display-sm max-w-[18ch]"
            />
          </div>
          <Reveal delay={0.12} amount={0.1} className="lg:col-span-5">
            <p className="lede">{category.description}</p>
          </Reveal>
        </div>

        <div className="mt-16 md:mt-24">
          {category.items.map((service, si) => (
            <ServiceDetail
              key={service.slug}
              service={service}
              flipped={(before + si) % 2 === 1}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}
