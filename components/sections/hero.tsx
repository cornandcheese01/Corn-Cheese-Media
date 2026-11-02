"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

import { HeroReel } from "@/components/sections/hero-reel";
import { GlassButton } from "@/components/ui/glass-button";
import { EASE } from "@/components/ui/reveal";
import { hero, opening } from "@/content/site";
import type { HeroClip } from "@/lib/hero-clips";
import { cn } from "@/lib/utils";

/**
 * 01 — OPENING SCREEN  +  02 — HERO
 * -----------------------------------------------------------------------
 * One continuous dark stage. The Ogilvy quote holds the screen first — the
 * "held breath" the content brief asks for — then dissolves to reveal the
 * Halftone Flow field already running beneath it, and the brand speaks.
 *
 * The quote is dismissed by whichever comes first: the hold elapsing, a
 * scroll, or a click. It plays on every page load / refresh. Navigating away
 * and back within the same load (e.g. via the logo) goes straight to the hero.
 *
 * Hero implementation follows `heroic.txt`: the Halftone Flow component is
 * the hero visual, carried over intact and tuned to the brand palette. None
 * of the reference demo's content (waitlist input, adopter counts, Nexus
 * branding, its footer) appears anywhere.
 */

const HOLD_MS = 3000;
/**
 * Module-level on purpose: it survives client-side navigation within one page
 * load but resets on a refresh, which is exactly "play on every refresh".
 * (Set on dismiss, not on mount, so React StrictMode's double effect can't
 * swallow the first play in development.)
 */
let openingDoneThisLoad = false;

/** The big headline, broken for the composition. */
const TITLE_LINES = ["We are", "Content Makers."];

/** The Ogilvy quote, broken for the composition. Wording is verbatim. */
const QUOTE_LINES = [
  '"A man who stops advertising',
  "to save money is like a man",
  "who stops a clock",
  'to save time."',
];

/**
 * `clips`: the short videos in /public/hero (see lib/hero-clips.ts), shown
 * sliding across the right of the hero.
 */
export function Hero({ clips = [] }: { clips?: HeroClip[] }) {
  const reduceMotion = useReducedMotion();
  const [ready, setReady] = useState(false);
  const [showOpening, setShowOpening] = useState(false);
  const [quoteIn, setQuoteIn] = useState(false);

  // Decide on the client so the server never renders a locked page.
  useEffect(() => {
    setShowOpening(!openingDoneThisLoad);
    setReady(true);
  }, []);

  const dismiss = useCallback(() => {
    openingDoneThisLoad = true;
    setShowOpening(false);
  }, []);

  // Nothing else competes with the quote while it holds — the header fades out
  // for the duration (see globals.css).
  useEffect(() => {
    const root = document.documentElement;
    if (showOpening) root.setAttribute("data-opening", "1");
    else root.removeAttribute("data-opening");
    return () => root.removeAttribute("data-opening");
  }, [showOpening]);

  // Drive the quote from a state change one frame after the overlay mounts.
  // An enter animation declared straight on children of the AnimatePresence
  // child does not fire; a state transition does.
  useEffect(() => {
    if (!showOpening) return;
    const id = window.setTimeout(() => setQuoteIn(true), 60);
    return () => window.clearTimeout(id);
  }, [showOpening]);

  // Hold the screen, then release. Scroll or click releases it early.
  useEffect(() => {
    if (!showOpening) return;

    const timer = window.setTimeout(dismiss, reduceMotion ? 1400 : HOLD_MS);
    const onScroll = () => dismiss();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === " " || e.key === "Enter") dismiss();
    };

    window.addEventListener("wheel", onScroll, { passive: true });
    window.addEventListener("touchmove", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);

    // Nothing should scroll away underneath the quote.
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("wheel", onScroll);
      window.removeEventListener("touchmove", onScroll);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [showOpening, dismiss, reduceMotion]);

  // Hero copy waits for the stage to clear.
  const heroState = ready && !showOpening ? "show" : "hidden";

  return (
    <section
      data-dark-region
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-black"
    >
      {/* ------------------------------------------------------ THE REEL */}
      {/* Right of the copy on desktop, bleeding off the edge; under it on mobile. */}
      <div className="relative z-0 order-2 mt-2 pb-10 lg:absolute lg:right-0 lg:top-1/2 lg:order-none lg:mt-0 lg:w-[54%] lg:max-w-[1100px] lg:-translate-y-[46%] lg:pb-0">
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={heroState === "show" ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.25 }}
        >
          <HeroReel clips={clips} />
        </motion.div>
      </div>

      {/* -------------------------------------------------- HERO CONTENT */}
      <div className="shell relative z-10 order-1 flex flex-1 flex-col justify-center pb-6 pt-28 lg:min-h-[100svh] lg:pb-14 lg:pt-28">
        <div className="max-w-[40rem] lg:max-w-[min(46%,36rem)]">
          <motion.p
            className="mb-1.5 font-grotesk text-[clamp(1.05rem,1.5vw,1.4rem)] font-medium tracking-[-0.03em] text-white/85 md:mb-2"
            initial={{ opacity: 0, y: 16 }}
            animate={heroState === "show" ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
          >
            {hero.headline}
          </motion.p>

          <h1 className="font-grotesk text-[clamp(2.4rem,4vw,4rem)] font-normal leading-[0.98] tracking-[-0.04em] text-white">
            {TITLE_LINES.map((line, i) => (
              <span key={line} className="line-mask">
                <motion.span
                  className={cn("block", i === 1 && "text-brand")}
                  initial={{ y: "115%" }}
                  animate={heroState === "show" ? { y: "0%" } : { y: "115%" }}
                  transition={{ duration: 1, ease: EASE, delay: 0.2 + i * 0.09 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="mt-2.5 font-grotesk text-[clamp(1.1rem,1.6vw,1.5rem)] font-medium leading-snug tracking-[-0.035em] text-white md:mt-3"
            initial={{ opacity: 0, y: 20 }}
            animate={heroState === "show" ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.45 }}
          >
            {hero.tagline}
          </motion.p>

          <motion.p
            className="mt-5 max-w-lg font-inter text-[1rem] leading-relaxed text-white/60 md:text-[1.05rem]"
            initial={{ opacity: 0, y: 22 }}
            animate={heroState === "show" ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.55 }}
          >
            {hero.body}
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap items-center gap-3"
            initial={{ opacity: 0, y: 22 }}
            animate={heroState === "show" ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.68 }}
          >
            {hero.ctas.map((cta, i) => (
              <GlassButton
                key={cta.label}
                href={cta.href}
                tone="onDark"
                className={i === 1 ? "!border-brand/60 !bg-brand/20" : undefined}
              >
                {cta.label}
              </GlassButton>
            ))}
          </motion.div>

          {/* The three figures */}
          <motion.dl
            className="mt-10 grid grid-cols-3 gap-5 md:mt-12 md:gap-8"
            initial={{ opacity: 0, y: 18 }}
            animate={heroState === "show" ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.82 }}
          >
            {hero.stats.map((stat) => (
              <div key={stat.unit}>
                <dt className="font-grotesk text-[clamp(1.6rem,2.8vw,2.7rem)] font-normal leading-none tracking-[-0.03em] text-corn">
                  {stat.value}
                </dt>
                <dd className="mt-2">
                  <span className="block font-grotesk text-[clamp(0.85rem,1.1vw,1.05rem)] font-medium leading-tight tracking-[-0.02em] text-corn">
                    {stat.unit}
                  </span>
                  <span className="mt-1.5 block font-inter text-[0.72rem] leading-snug text-white/55 md:text-[0.82rem]">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>

      {/* ----------------------------------------------- OPENING SCREEN */}
      <AnimatePresence>
        {showOpening && (
          <motion.div
            key="opening"
            role="button"
            tabIndex={0}
            aria-label="Continue to Corn & Cheese Media"
            onClick={dismiss}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") dismiss();
            }}
            className="absolute inset-0 z-30 flex items-center bg-[#050505]"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={
              reduceMotion
                ? { opacity: 0, transition: { duration: 0.4 } }
                : {
                  opacity: 0,
                  filter: "blur(14px)",
                  scale: 1.04,
                  transition: { duration: 1.15, ease: EASE },
                }
            }
          >
            {/* Portrait: a large crop blended into the black with soft gradients on
                its left, top and bottom edges, so it reads as part of the
                background rather than a picture placed on it. Behind the quote
                on small screens (dimmed); beside it from md up. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-1/2 h-[62%] w-full -translate-y-1/2 opacity-45 md:bottom-0 md:top-[12%] md:h-auto md:w-[38vw] md:max-w-[760px] md:translate-y-0 md:opacity-100"
            >
              <motion.div
                className="relative h-full w-full"
                style={{ transformOrigin: "right center" }}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 56, scale: 1.08 }}
                animate={
                  quoteIn
                    ? reduceMotion
                      ? { opacity: 1 }
                      : { opacity: 1, x: 0, scale: 1 }
                    : reduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: 56, scale: 1.08 }
                }
                transition={{ duration: reduceMotion ? 0.6 : 1.5, ease: EASE, delay: reduceMotion ? 0 : 0.1 }}
              >
                <Image
                  src="/David_Ogilvy.jpg"
                  alt="David Ogilvy"
                  fill
                  priority
                  sizes="(min-width: 768px) 38vw, 92vw"
                  className="object-cover grayscale contrast-[1.06] brightness-[0.82]"
                  style={{ objectPosition: "46% 8%" }}
                />
                <div className="absolute inset-y-0 left-0 w-[75%] bg-[linear-gradient(to_right,#050505_0%,rgba(5,5,5,0.94)_14%,rgba(5,5,5,0.7)_32%,rgba(5,5,5,0.32)_55%,rgba(5,5,5,0.08)_78%,transparent_100%)]" />
                <div className="absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent" />
                <div className="absolute inset-x-0 top-0 h-[22%] bg-gradient-to-b from-[#050505] to-transparent" />
              </motion.div>

              <motion.p
                className="absolute bottom-10 right-[var(--gutter)] hidden text-right font-display text-[0.6rem] font-medium uppercase leading-relaxed tracking-[0.32em] text-white/35 md:block"
                initial={{ opacity: 0 }}
                animate={{ opacity: quoteIn ? 1 : 0 }}
                transition={{ duration: 1, ease: EASE, delay: reduceMotion ? 0 : 1.2 }}
              >
                Advertising legend
              </motion.p>
            </div>

            <div className="shell relative z-10">
              <blockquote className="max-w-6xl">
                <p className="font-display text-[clamp(1.45rem,3.5vw,3.1rem)] font-medium leading-[1.2] tracking-tightest text-white">
                  {QUOTE_LINES.map((line, i) => (
                    <span key={line} className="line-mask">
                      <motion.span
                        className="block"
                        initial={reduceMotion ? { opacity: 0 } : { y: "115%" }}
                        animate={
                          quoteIn
                            ? reduceMotion
                              ? { opacity: 1 }
                              : { y: "0%" }
                            : reduceMotion
                              ? { opacity: 0 }
                              : { y: "115%" }
                        }
                        transition={{
                          duration: reduceMotion ? 0.5 : 1,
                          ease: EASE,
                          delay: 0.14 + i * 0.075,
                        }}
                      >
                        {line}
                      </motion.span>
                    </span>
                  ))}
                </p>
                <motion.footer
                  className="mt-8 flex items-center gap-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: quoteIn ? 1 : 0 }}
                  transition={{ duration: 0.8, ease: EASE, delay: 0.14 + QUOTE_LINES.length * 0.075 }}
                >
                  <span aria-hidden="true" className="h-px w-10 bg-brand" />
                  <cite className="kicker not-italic text-white/60">{opening.attribution}</cite>
                </motion.footer>
              </blockquote>
            </div>

            <span className="sr-only">{opening.quote}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
