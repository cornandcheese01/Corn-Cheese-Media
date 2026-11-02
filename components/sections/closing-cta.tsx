"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import { GlassButton } from "@/components/ui/glass-button";
import { LogoMark } from "@/components/ui/logo";
import { Reveal, RevealText } from "@/components/ui/reveal";
import { closing } from "@/content/site";

/** Closing headline, broken for the composition. */
const CLOSING_LINES = ["Ready to make", "your brand matter?"];

/**
 * 08 — CLOSING CTA
 *
 * The homepage closes on the same dark stage it opened on, so the scroll ends
 * where it began. The halftone field parallaxes slowly behind the statement.
 */
export function ClosingCta() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      ref={ref}
      data-dark-region
      className="relative overflow-hidden bg-black py-28 md:py-40 lg:py-48"
    >
      <motion.div style={{ y }} className="absolute inset-[-10%]">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover"
        >
          <source src="/mumbai_night_halftone.mp4" type="video/mp4" />
        </video>
      </motion.div>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(100%_80%_at_30%_50%,rgba(0,0,0,0.35)_0%,rgba(0,0,0,0.85)_70%,#000_100%)]"
      />

      <div className="shell relative z-10">
        <LogoMark
          size={44}
          className="mb-10 opacity-90"
        />

        <Reveal className="mb-6 flex items-center gap-4">
          <span className="h-px w-8 bg-brand" aria-hidden="true" />
          <span className="kicker !text-white/70">{closing.kicker}</span>
        </Reveal>

        <RevealText
          text={CLOSING_LINES.join("\n")}
          as="h2"
          className="display max-w-6xl text-white"
        />

        <Reveal delay={0.25} className="mt-8">
          <p className="max-w-xl font-body text-[1.05rem] leading-[1.7] text-white/85">{closing.body}</p>
        </Reveal>

        <Reveal delay={0.35} className="mt-10">
          <GlassButton href={closing.cta.href} tone="onDark">
            {closing.cta.label}
          </GlassButton>
        </Reveal>
      </div>
    </section>
  );
}
