import Image from "next/image";

import { Reveal, RevealText } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import {
  industries,
  industriesHome,
  industriesSolutions,
  type Industry,
} from "@/content/services";
import { cn } from "@/lib/utils";

/**
 * INDUSTRIES WE UNDERSTAND
 * -----------------------------------------------------------------------
 * Three image-led panels, one per industry specialisation. They are
 * specialisations, not numbered services, so they carry a plain "01 / 03"
 * counter, never a service number.
 *
 * Each panel has its own personality inside the one design system:
 *   Manufacturing  graphite and steel, a desaturated photograph, a thin
 *                  steel-blue edge - engineered, controlled.
 *   Deep Tech      near-black with an electric-blue wash over the photograph
 *                  and silver type - luminous, technical.
 *   Solar          deep navy, the photograph left in full warm colour, a
 *                  quiet green accent - open, optimistic.
 *
 * `variant="home"` shows each industry's longer copy and capabilities;
 * `variant="solutions"` shows the shorter copy and no capability tags.
 */

const THEME: Record<
  string,
  { bg: string; accent: string; line: string; imageFilter: string; wash: string; glow: string }
> = {
  "manufacturing-industrial": {
    bg: "#12161B",
    accent: "#9FB4C9",
    line: "#2A3744",
    imageFilter: "grayscale(0.5) contrast(1.08) brightness(0.92)",
    wash: "linear-gradient(135deg,rgba(26,40,58,0.55) 0%,rgba(18,22,27,0.15) 100%)",
    glow: "radial-gradient(60% 70% at 0% 100%,rgba(22,119,255,0.14) 0%,transparent 70%)",
  },
  "deep-tech-ai": {
    bg: "#04060C",
    accent: "#C9D3E3",
    line: "#1B2B52",
    imageFilter: "saturate(0.6) contrast(1.12) brightness(0.85)",
    wash: "linear-gradient(135deg,rgba(22,119,255,0.42) 0%,rgba(4,6,12,0.35) 100%)",
    glow: "radial-gradient(70% 80% at 100% 0%,rgba(22,119,255,0.2) 0%,transparent 70%)",
  },
  "solar-renewable-energy": {
    bg: "#0A1F44",
    accent: "#6FD7A0",
    line: "#1F3D72",
    imageFilter: "saturate(1.05)",
    wash: "linear-gradient(135deg,rgba(10,31,68,0.2) 0%,rgba(10,31,68,0) 60%)",
    glow: "radial-gradient(60% 70% at 100% 100%,rgba(111,215,160,0.1) 0%,transparent 70%)",
  },
};

function Panel({
  industry,
  index,
  variant,
}: {
  industry: Industry;
  index: number;
  variant: "home" | "solutions";
}) {
  const theme = THEME[industry.slug];
  const flipped = index % 2 === 1;
  const home = variant === "home";

  return (
    <Reveal amount={0.12}>
      <article
        id={variant === "solutions" ? industry.slug : undefined}
        className="group grid scroll-mt-28 overflow-hidden rounded-[6px] lg:grid-cols-12"
        style={{ backgroundColor: theme.bg, backgroundImage: theme.glow }}
      >
        <div
          className={cn(
            "relative min-h-[280px] overflow-hidden sm:min-h-[340px] lg:col-span-6 lg:min-h-[480px]",
            flipped && "lg:order-2",
          )}
        >
          <Image
            src={industry.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover transition-transform duration-[1200ms] ease-brand group-hover:scale-[1.04] motion-reduce:transition-none"
            style={{ filter: theme.imageFilter }}
          />
          <div aria-hidden="true" className="absolute inset-0" style={{ background: theme.wash }} />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
          />
          <span className="absolute bottom-6 left-6 font-display text-[0.75rem] font-medium tabular-nums tracking-[0.2em] text-white/80 md:bottom-8 md:left-8">
            {String(index + 1).padStart(2, "0")} / {String(industries.length).padStart(2, "0")}
          </span>
        </div>

        <div
          className={cn(
            "flex flex-col justify-center gap-6 p-8 sm:p-10 lg:col-span-6 lg:p-14",
            flipped && "lg:order-1",
          )}
          style={{ borderTop: `2px solid ${theme.accent}33` }}
        >
          <p
            className="font-display text-[0.72rem] font-medium uppercase tracking-[0.2em]"
            style={{ color: theme.accent }}
          >
            {industry.title}
          </p>
          <h3 className="max-w-[22ch] font-display text-[clamp(1.6rem,2.6vw,2.6rem)] font-medium leading-[1.1] tracking-tightest text-white">
            {home ? industry.headline : industry.tagline}
          </h3>
          <p className="max-w-xl font-body text-[1rem] leading-[1.7] text-white/70">
            {home ? industry.description : industry.shortDescription}
          </p>
          {home ? (
            <ul className="mt-1 flex flex-wrap gap-2">
              {industry.capabilities.map((c) => (
                <li
                  key={c}
                  className="rounded-[3px] border px-3.5 py-1.5 font-display text-[0.75rem] font-medium tracking-[0.04em] text-white/85"
                  style={{ borderColor: `${theme.accent}55` }}
                >
                  {c}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </article>
    </Reveal>
  );
}

export function Industries({ variant }: { variant: "home" | "solutions" }) {
  const home = variant === "home";
  const copy = home ? industriesHome : industriesSolutions;

  return (
    <Section tone={home ? "offwhite" : "white"} id={home ? undefined : "industries"} className="py-20 md:py-28 lg:py-36">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="mb-7 flex items-center gap-4">
              <span className="h-px w-8 bg-brand" aria-hidden="true" />
              <span className="kicker">{copy.kicker}</span>
            </div>
            <RevealText
              text={copy.headline}
              as="h2"
              className={cn(
                "font-display font-medium tracking-tightest text-white",
                home
                  ? "text-[clamp(1.9rem,3.7vw,3.6rem)] leading-[1.08]"
                  : "text-[clamp(2rem,4vw,3.9rem)] leading-[1.05]",
              )}
            />
          </div>
          <div className="space-y-5 lg:col-span-5 lg:pt-12">
            {(home ? industriesHome.body : [industriesSolutions.body]).map((paragraph, i) => (
              <Reveal key={paragraph} delay={0.1 + i * 0.08}>
                <p className="lede">{paragraph}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-14 space-y-5 md:mt-20 md:space-y-6">
          {industries.map((industry, i) => (
            <Panel key={industry.slug} industry={industry} index={i} variant={variant} />
          ))}
        </div>

        {home ? (
          <Reveal className="mt-16 md:mt-24">
            <p className="max-w-4xl font-display text-[clamp(1.5rem,3vw,2.8rem)] font-medium leading-[1.15] tracking-tightest text-white">
              Different industries. One common goal:{" "}
              <span className="text-brand">Meaningful business growth.</span>
            </p>
          </Reveal>
        ) : null}
      </div>
    </Section>
  );
}
