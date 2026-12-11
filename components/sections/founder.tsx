import Image from "next/image";

import { FounderReveal } from "@/components/sections/founder-reveal";
import { GlassButton } from "@/components/ui/glass-button";
import { Section } from "@/components/ui/section";
import { RevealText } from "@/components/ui/reveal";
import { founder } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * FOUNDER
 * -----------------------------------------------------------------------
 * The person behind the brand, between "Who We Are" and the closing call to
 * action. Photo left, story right; on a phone the photo sits on top. All copy
 * is in `founder` in content/site.ts.
 */
export function Founder() {
  return (
    <Section
      tone="offwhite"
      id="founder"
      labelledBy="founder-heading"
      className="scroll-mt-20 py-20 md:py-28 lg:py-32"
    >
      <div className="shell">
        <div className="grid items-start gap-10 md:grid-cols-12 md:gap-8 lg:gap-16">
          {/* Photo */}
          <FounderReveal x={-40} y={0} className="md:col-span-5 md:sticky md:top-28">
            <figure className="relative mx-auto aspect-[4/5] max-h-[440px] w-full max-w-[352px] overflow-hidden rounded-[6px] bg-ink md:mx-0 md:max-h-none md:max-w-none">
              <Image
                src={founder.photo.src}
                alt={founder.photo.alt}
                fill
                sizes="(min-width: 1024px) 40vw, (min-width: 768px) 42vw, 352px"
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink via-ink/55 to-transparent"
              />
              <figcaption className="absolute bottom-5 left-5 font-display text-[0.78rem] font-medium uppercase tracking-[0.16em] text-white md:bottom-6 md:left-6">
                {founder.caption}
              </figcaption>
            </figure>
          </FounderReveal>

          {/* Story */}
          <div className="md:col-span-7">
            <FounderReveal x={40} y={0} delay={0.1}>
              <div className="mb-7 flex items-center gap-4">
                <span className="h-px w-8 bg-brand" aria-hidden="true" />
                <span className="kicker">{founder.eyebrow}</span>
              </div>
            </FounderReveal>

            <RevealText
              id="founder-heading"
              text={founder.headline.join("\n")}
              as="h2"
              className="display-sm text-[clamp(1.9rem,3.5vw,3.5rem)] leading-[1.06]"
              delay={0.1}
            />

            <FounderReveal delay={0.2} className="mt-5">
              <p className="font-body text-[0.95rem] text-grey">{founder.nameLine}</p>
            </FounderReveal>

            <div className="mt-8 max-w-[60ch] space-y-5">
              {founder.story.map((paragraph, i) => (
                <FounderReveal key={i} delay={0.25 + i * 0.08}>
                  <p className="font-body text-[1.02rem] leading-[1.75] text-white/80">{paragraph}</p>
                </FounderReveal>
              ))}
            </div>

            {/* The path: where the work came from, ending at Corn & Cheese. */}
            <ol className="mt-10 grid gap-0 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-6 lg:grid-cols-4" aria-label="Career path">
              {founder.path.map((step, i) => {
                const last = i === founder.path.length - 1;
                return (
                  <li
                    key={step.label}
                    className={cn(
                      "relative border-l pb-6 pl-5 last:pb-0",
                      "sm:border-l-0 sm:border-t sm:pb-0 sm:pl-0 sm:pt-4",
                      last ? "border-brand" : "border-line",
                      "before:absolute before:left-[-4px] before:top-1 before:h-[7px] before:w-[7px] before:rounded-full",
                      "sm:before:left-0 sm:before:top-[-4px]",
                      last ? "before:bg-brand" : "before:bg-grey",
                    )}
                  >
                    <FounderReveal delay={0.1 + i * 0.1} y={12} amount={0.3}>
                      <span
                        className={cn(
                          "block font-display text-[0.95rem] font-semibold tracking-[-0.01em]",
                          last ? "text-brand" : "text-white",
                        )}
                      >
                        {step.label}
                      </span>
                      <span className="mt-1 block font-body text-[0.82rem] text-grey">{step.role}</span>
                    </FounderReveal>
                  </li>
                );
              })}
            </ol>

            {/* Proof points */}
            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-line pt-8 lg:grid-cols-4">
              {founder.proof.map((item, i) => (
                <FounderReveal key={item.label} delay={0.1 + i * 0.08} y={14} amount={0.3}>
                  <dt className="font-display text-[clamp(1.6rem,2.4vw,2.2rem)] font-normal leading-none tracking-[-0.03em] text-corn">
                    {item.value}
                  </dt>
                  <dd className="mt-2 font-body text-[0.82rem] leading-snug text-grey">
                    {item.label}
                    {"caption" in item && item.caption ? (
                      <span className="mt-1 block text-[0.72rem] text-grey/80">{item.caption}</span>
                    ) : null}
                  </dd>
                </FounderReveal>
              ))}
            </dl>

            <FounderReveal delay={0.1} className="mt-8" amount={0.3}>
              <p className="font-body text-[0.85rem] leading-relaxed text-grey">
                <span className="text-white/70">Written for: </span>
                {founder.brands.join(" · ")}
              </p>
            </FounderReveal>

            <FounderReveal delay={0.1} className="mt-10" amount={0.3}>
              <blockquote className="border-l-2 border-brand pl-5">
                <p className="font-inter text-[clamp(1.15rem,1.7vw,1.5rem)] italic leading-snug text-white">
                  &ldquo;{founder.quote}&rdquo;
                </p>
              </blockquote>
            </FounderReveal>

            <FounderReveal delay={0.1} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4" amount={0.3}>
              <GlassButton href={founder.cta.href}>{founder.cta.label}</GlassButton>
              {founder.linkedin ? (
                <a
                  href={founder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
                  className="font-display text-[0.8125rem] font-medium uppercase tracking-[0.14em] text-white/80 transition-colors duration-300 hover:text-brand"
                >
                  LinkedIn &rarr;
                </a>
              ) : null}
            </FounderReveal>
          </div>
        </div>
      </div>
    </Section>
  );
}
