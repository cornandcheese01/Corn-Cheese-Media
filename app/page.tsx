import { ClosingCta } from "@/components/sections/closing-cta";
import { Founder } from "@/components/sections/founder";
import { Hero } from "@/components/sections/hero";
import { LogoMarquee } from "@/components/sections/logo-marquee";
import { ContentProduction, GrowthDigital } from "@/components/sections/home-services";
import { Industries } from "@/components/sections/industries";
import { PlatformsStrip } from "@/components/sections/platforms-strip";
import { Testimonials } from "@/components/sections/testimonials";
import { WorkStrip } from "@/components/sections/work-grid";
import { GlassButton } from "@/components/ui/glass-button";
import { Reveal, RevealRule, RevealText } from "@/components/ui/reveal";
import { Section, SectionHead } from "@/components/ui/section";
import { withLogos } from "@/lib/client-logos";
import { getHeroClips } from "@/lib/hero-clips";
import { highlightWord } from "@/lib/highlight-word";
import {
  whatWeDoTeaser,
  whoWeAreTeaser,
  work,
  workTeaser,
} from "@/content/site";

/**
 * HOMEPAGE
 * 01 Opening screen · 02 Hero · 03 What We Do · 04 Content & Production ·
 * 05 Growth, Advertising & Digital · 06 Industries We Understand ·
 * 07 Platforms · 08 Work · 09 Testimonials · 10 Who We Are · 11 Founder ·
 * 12 Closing CTA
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
              {whatWeDoTeaser.body.map((paragraph, i) => (
                <Reveal key={paragraph} delay={0.12 + i * 0.08} className={i > 0 ? "mt-5" : undefined}>
                  <p className="lede max-w-xl">{paragraph}</p>
                </Reveal>
              ))}
              <Reveal delay={0.22} className="mt-10">
                <GlassButton href={whatWeDoTeaser.cta.href}>
                  {whatWeDoTeaser.cta.label}
                </GlassButton>
              </Reveal>
            </div>
          </div>
        </div>
      </Section>

      {/* 04 — CONTENT & PRODUCTION --------------------------------- */}
      <ContentProduction />

      {/* 05 — GROWTH, ADVERTISING & DIGITAL ------------------------- */}
      <GrowthDigital />

      {/* 06 — INDUSTRIES WE UNDERSTAND ------------------------------ */}
      <Industries variant="home" />

      {/* 07 — PLATFORMS ----------------------------------------------- */}
      <PlatformsStrip />

      {/* 08 — WORK --------------------------------------------------- */}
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

      {/* 09 — TESTIMONIALS ------------------------------------------ */}
      <Testimonials />

      {/* 10 — WHO WE ARE -------------------------------------------- */}
      <Section>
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
              <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                <GlassButton href={whoWeAreTeaser.cta.href}>
                  {whoWeAreTeaser.cta.label}
                </GlassButton>
                <a
                  href="#founder"
                  data-cursor="link"
                  className="font-display text-[0.8125rem] font-medium uppercase tracking-[0.14em] text-white/80 transition-colors duration-300 hover:text-brand"
                >
                  Meet the founder &rarr;
                </a>
              </Reveal>
            </div>
          </div>
        </div>
      </Section>

      {/* 11 — FOUNDER -------------------------------------------- */}
      <Founder />

      {/* 12 — CLOSING CTA ------------------------------------------- */}
      <ClosingCta />
    </>
  );
}
