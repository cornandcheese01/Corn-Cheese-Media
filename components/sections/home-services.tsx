import Image from "next/image";

import { CompactCard, FlagshipCard } from "@/components/ui/service-card";
import { Reveal, RevealText } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import {
  contentSection,
  growthSection,
  serviceCategories,
  serviceHref,
} from "@/content/services";
import { cn } from "@/lib/utils";

/**
 * HOMEPAGE SERVICES
 * -----------------------------------------------------------------------
 * Two sections, deliberately unlike each other:
 *
 *   ContentProduction  the flagship: three tall photographic cards on a navy stage.
 *   GrowthDigital      the supporting five: quieter editorial text cards on
 *                      black, so a visitor sees we do more than make video
 *                      without it competing with the flagship.
 *
 * All copy comes from content/services.ts, the same source the Solutions
 * page reads.
 */

/** A flagship card's photograph, with a scrim so the title stays legible over its lower half. */
function CardPhoto({ src, position }: { src: string; position: string }) {
  return (
    <>
      <Image
        src={src}
        alt=""
        fill
        sizes="(min-width: 1024px) 33vw, 100vw"
        className="object-cover"
        style={{ objectPosition: position }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(5,8,18,0.94) 0%, rgba(5,8,18,0.72) 32%, rgba(5,8,18,0.1) 62%, rgba(5,8,18,0.28) 100%)",
        }}
      />
    </>
  );
}

/** Solid fills for the open flagship cards - three steps along the logo's blues. */
const FILL: Record<string, string> = {
  "end-to-end-ip-development": "#1677FF",
  "cc-edits": "#0B4FCC",
  "ai-video-production": "#27339A",
};

export function ContentProduction() {
  const category = serviceCategories[0];

  return (
    <Section tone="tint" className="py-20 md:py-28 lg:py-36">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-7">
            <div className="mb-7 flex items-center gap-4">
              <span className="h-px w-8 bg-brand" aria-hidden="true" />
              <span className="kicker">{contentSection.kicker}</span>
            </div>
            <RevealText text={contentSection.headline} as="h2" className="display-sm max-w-[16ch]" />
          </div>
          <Reveal delay={0.12} className="lg:col-span-5">
            <p className="lede">{contentSection.body}</p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 md:mt-16 lg:grid-cols-3 lg:gap-5">
          {category.items.map((service, i) => (
            <Reveal key={service.slug} delay={i * 0.08} amount={0.1} className="min-h-0">
              <FlagshipCard
                number={service.number}
                title={service.title}
                summary={service.summary}
                items={service.highlights}
                href={serviceHref(service)}
                visual={<CardPhoto src={service.image ?? "/solutions/default.jpg"} position={service.imagePosition ?? "50% 50%"} />}
                fill={FILL[service.slug]}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function GrowthDigital() {
  const services = serviceCategories.slice(1).flatMap((c) => c.items);

  return (
    <Section tone="white" className="py-20 md:py-28 lg:py-36">
      <div className="shell">
        <div className="border-t border-line pt-8 md:pt-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <div className="mb-7 flex items-center gap-4">
                <span className="h-px w-8 bg-brand" aria-hidden="true" />
                <span className="kicker">{growthSection.kicker}</span>
              </div>
              <RevealText text={growthSection.headline} as="h2" className="display-sm max-w-[24ch]" />
            </div>
            <Reveal delay={0.12} className="lg:col-span-5 lg:pt-12">
              <p className="lede">{growthSection.body}</p>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 grid gap-4 md:mt-16 lg:grid-cols-6 lg:gap-5">
          {services.map((service, i) => (
            <Reveal
              key={service.slug}
              delay={(i % 3) * 0.08}
              amount={0.1}
              className={cn("min-h-0", i < 3 ? "lg:col-span-2" : "lg:col-span-3")}
            >
              <CompactCard
                className="h-full"
                number={service.number}
                title={service.title}
                description={service.homeDescription ?? service.summary}
                items={service.highlights}
                href={serviceHref(service)}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
