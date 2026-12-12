import Image from "next/image";

import { FounderReveal } from "@/components/sections/founder-reveal";
import { GlassButton } from "@/components/ui/glass-button";
import { Section } from "@/components/ui/section";
import { RevealText } from "@/components/ui/reveal";
import { contact } from "@/content/site";

/** Everything the founder section says. Edit here. */
const founder = {
  eyebrow: "The Founder",
  headline: ["He reads people.", "Then he builds brands they can't ignore."],
  nameLine: "Amey Sarode, Founder, Corn & Cheese Media",
  intro: [
    "Amey Sarode has spent seven years inside more than 500 brands, across factory floors and founders' cabins, classrooms and clinics, solar fields and AI labs. Few people have seen that many businesses up close. Fewer have studied the customer behind each one as closely as he has.",
    "What he took from it is simple: people rarely buy a product. They buy a feeling, a shortcut, a better version of themselves. Amey's gift is spotting that reason before anyone else does, and building the whole brand around it. Corn & Cheese Media is that instinct, turned into an agency.",
  ],
  beliefsLabel: "What Amey believes",
  beliefs: [
    {
      title: "Data before ideas.",
      line: "A brilliant idea built on a wrong assumption is just an expensive guess.",
    },
    {
      title: "Behaviour beats demographics.",
      line: "Age and city tell you who someone is. Behaviour tells you what they'll do next.",
    },
    {
      title: "Every industry is a people industry.",
      line: "A steel buyer and a skincare buyer want the same thing: to feel they chose right.",
    },
  ],
  stats: [
    { value: "7", label: "Years reading brands" },
    { value: "500+", label: "Brands, across industries" },
    { value: "1", label: "Question that drives it all: why do people buy?" },
  ],
  quote:
    "Attention isn't won by shouting louder. It's earned by understanding people better than anyone else in the room.",
  attribution: "Amey Sarode",
  photo: {
    src: "/images/founder.jpg",
    alt: "Amey Sarode, Founder of Corn & Cheese Media",
  },
  caption: "Amey Sarode · Founder",
  cta: { label: "Work with Amey", href: `https://wa.me/${contact.whatsappHref}` },
  /** Paste the founder's LinkedIn URL here to show the LinkedIn link. */
  linkedin: "",
} as const;

/**
 * FOUNDER
 * -----------------------------------------------------------------------
 * The agency introducing its founder, between "Who We Are" and the closing
 * call to action: written in the third person and built around his point of
 * view. Photo left, copy right; on a phone the photo sits on top.
 */
export function Founder() {
  return (
    <Section
      tone="offwhite"
      id="founder"
      labelledBy="founder-heading"
      className="scroll-mt-20 overflow-x-clip py-20 md:py-28 lg:py-28"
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

          {/* Copy */}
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
              className="display-sm text-balance text-[clamp(1.9rem,3.1vw,3rem)] leading-[1.06]"
              delay={0.1}
            />

            <FounderReveal delay={0.2} className="mt-4">
              <p className="font-body text-[0.9rem] text-grey">{founder.nameLine}</p>
            </FounderReveal>

            <div className="mt-6 max-w-[66ch] space-y-4">
              {founder.intro.map((paragraph, i) => (
                <FounderReveal key={i} delay={0.25 + i * 0.08}>
                  <p className="font-body text-[1rem] leading-[1.6] text-white/80">{paragraph}</p>
                </FounderReveal>
              ))}
            </div>

            {/* Beliefs: three across on desktop, revealing left to right. */}
            <h3 className="kicker mt-8">{founder.beliefsLabel}</h3>
            <ol className="mt-4 grid gap-4 lg:grid-cols-3 lg:gap-6">
              {founder.beliefs.map((belief, i) => (
                <li
                  key={belief.title}
                  className="relative border-t border-line pt-4 before:absolute before:left-0 before:top-[-4px] before:h-[7px] before:w-[7px] before:rounded-full before:bg-brand"
                >
                  <FounderReveal
                    delay={0.1 + i * 0.1}
                    y={12}
                    amount={0.3}
                    className="md:grid md:grid-cols-[9.5rem_1fr] md:gap-x-4 lg:block"
                  >
                    <h4 className="font-display text-[1rem] font-semibold leading-snug tracking-[-0.01em] text-white">
                      {belief.title}
                    </h4>
                    <p className="mt-1.5 font-body text-[0.86rem] leading-relaxed text-grey md:mt-0 lg:mt-2">{belief.line}</p>
                  </FounderReveal>
                </li>
              ))}
            </ol>

            {/* Stats */}
            <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6 sm:grid-cols-[1fr_1fr_1.5fr]">
              {founder.stats.map((stat, i) => (
                <FounderReveal
                  key={stat.label}
                  delay={0.1 + i * 0.08}
                  y={14}
                  amount={0.3}
                  className={i === 2 ? "col-span-2 sm:col-span-1" : undefined}
                >
                  <dt className="font-display text-[clamp(2.1rem,3.2vw,2.9rem)] font-normal leading-none tracking-[-0.03em] text-corn">
                    {stat.value}
                  </dt>
                  <dd className="mt-2 font-body text-[0.84rem] leading-snug text-grey">{stat.label}</dd>
                </FounderReveal>
              ))}
            </dl>

            {/* The pull quote is the high point of the section. */}
            <FounderReveal delay={0.1} className="mt-7" amount={0.3}>
              <figure className="border-l-2 border-brand pl-5 md:pl-6">
                <blockquote>
                  <p className="max-w-[32ch] font-inter text-[clamp(1.45rem,1.8vw,1.7rem)] italic leading-[1.3] text-white">
                    &ldquo;{founder.quote}&rdquo;
                  </p>
                </blockquote>
                <figcaption className="mt-3 font-body text-[0.82rem] text-grey">{founder.attribution}</figcaption>
              </figure>
            </FounderReveal>

            <FounderReveal delay={0.1} className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4" amount={0.3}>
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
