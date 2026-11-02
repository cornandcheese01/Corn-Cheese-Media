import { ClosingCta } from "@/components/sections/closing-cta";
import { Hero } from "@/components/sections/hero";
import { LogoMarquee } from "@/components/sections/logo-marquee";
import { PlatformsStrip } from "@/components/sections/platforms-strip";
import { SolutionsShowcase } from "@/components/sections/solutions-showcase";
import { Testimonials } from "@/components/sections/testimonials";
import { WorkStrip } from "@/components/sections/work-grid";
import { GlassButton } from "@/components/ui/glass-button";
import { Reveal, RevealRule, RevealText } from "@/components/ui/reveal";
import { Section, SectionHead } from "@/components/ui/section";
import { withLogos } from "@/lib/client-logos";
import { getHeroClips } from "@/lib/hero-clips";
import { highlightWord } from "@/lib/highlight-word";
import {
  solutionsTeaser,
  whatWeDoTeaser,
  whoWeAreTeaser,
  work,
  workTeaser,
} from "@/content/site";

/**
 * HOMEPAGE
 * 01 Opening screen · 02 Hero · 03 What We Do · 04 Who We Are ·
 * 05 Solutions · 06 Platforms · 07 Work · 08 Testimonials ·
 * 09 Closing CTA
 */
export default function HomePage() {
  // Logos are picked up from /public/brand/clients at build time.
  const clients = withLogos(work.clients);

  return (
    <>
      <Hero clips={getHeroClips()} />

      {/* A quiet loop of client marks straight under the hero. */}
      <section className="border-b border-line bg-ink py-10 md:py-12">
        <div className="shell">
          <LogoMarquee clients={clients} label={workTeaser.headline} />
        </div>
      </section>

      {/* 03 — WHAT WE DO -------------------------------------------- */}
      <Section>
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <SectionHead kicker={whatWeDoTeaser.kicker}>
                <RevealText
                  text={"We look at data\nbefore we look\nfor ideas."}
                  as="h2"
                  className="display"
                  lines={[
                    highlightWord("We look at data", "data", "text-brand"),
                    "before we look",
                    "for ideas.",
                  ]}
                />
              </SectionHead>
            </div>

            <div className="lg:col-span-5 lg:pt-4">
              <Reveal delay={0.12}>
                <p className="lede max-w-xl">{whatWeDoTeaser.body}</p>
              </Reveal>
              <Reveal delay={0.22} className="mt-10">
                <GlassButton href={whatWeDoTeaser.cta.href}>
                  {whatWeDoTeaser.cta.label}
                </GlassButton>
              </Reveal>
            </div>
          </div>
        </div>
      </Section>

      {/* 04 — WHO WE ARE -------------------------------------------- */}
      <Section tone="tint">
        <div className="shell">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHead kicker={whoWeAreTeaser.kicker}>
                <RevealText
                  text={"Corn &\nCheese\nMedia"}
                  as="h2"
                  className="display"
                />
              </SectionHead>
            </div>

            <div className="flex flex-col justify-end lg:col-span-6 lg:col-start-7">
              <Reveal delay={0.1}>
                <p className="font-display text-[clamp(1.35rem,2.4vw,2.1rem)] font-medium leading-[1.25] tracking-tightest text-white">
                  {whoWeAreTeaser.body}
                </p>
              </Reveal>
              <Reveal delay={0.2} className="mt-10">
                <GlassButton href={whoWeAreTeaser.cta.href}>
                  {whoWeAreTeaser.cta.label}
                </GlassButton>
              </Reveal>
            </div>
          </div>
        </div>
      </Section>

      {/* 05 — SOLUTIONS --------------------------------------------- */}
      <Section>
        <div className="shell">
          <SectionHead kicker={solutionsTeaser.kicker} className="mb-16 md:mb-20">
            <RevealText
              text={"One team for everything\nyour brand needs."}
              as="h2"
              className="display"
            />
          </SectionHead>

          <SolutionsShowcase items={solutionsTeaser.items} />

          <Reveal delay={0.1} className="mt-14">
            <GlassButton href={solutionsTeaser.cta.href}>
              {solutionsTeaser.cta.label}
            </GlassButton>
          </Reveal>
        </div>
      </Section>

      {/* 06 — PLATFORMS (the old Founders Note slot) --------------------- */}
      <PlatformsStrip />

      {/* 07 — WORK --------------------------------------------------- */}
      <Section tone="offwhite" className="py-24 md:py-28 lg:py-32">
        <div className="shell">
          <SectionHead kicker={workTeaser.kicker}>
            <RevealText
              text={"Brands who trusted us\nwith the truth."}
              as="h2"
              className="display-sm"
            />
          </SectionHead>

          <RevealRule className="my-14 bg-line" />

          <WorkStrip clients={clients} />
        </div>
      </Section>

      {/* 08 — TESTIMONIALS ------------------------------------------ */}
      <Testimonials />

      {/* 09 — CLOSING CTA ------------------------------------------- */}
      <ClosingCta />
    </>
  );
}
