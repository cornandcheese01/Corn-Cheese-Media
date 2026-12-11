"use client";

import { motion, useReducedMotion } from "framer-motion";
import { type ReactNode } from "react";

import { EASE } from "@/components/ui/reveal";
import { useReveal } from "@/components/ui/use-reveal";

/**
 * The site's rise-and-fade reveal with a sideways option, for the founder
 * section (photo in from the left, copy in from the right). Same trigger and
 * easing as `Reveal`; with reduced motion on it simply shows the content.
 */
export function FounderReveal({
  children,
  className,
  delay = 0,
  x = 0,
  y = 24,
  amount = 0.2,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  x?: number;
  y?: number;
  amount?: number;
}) {
  const { ref, inView } = useReveal<HTMLDivElement>(amount);
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, x, y }}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x, y }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}
