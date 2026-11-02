"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Site-wide smooth scrolling. Kept restrained — a short duration and a gentle
 * curve, so the page feels weighted rather than slippery. Disabled outright
 * for users who ask for reduced motion, and never applied to touch scrolling,
 * where the native momentum is better than anything we would emulate.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      syncTouch: false,
      // In-page anchors (the Solutions category menu, the homepage card links) glide instead of jumping,
      // stopping clear of the fixed header.
      anchors: { offset: -92 },
    });
    lenisRef.current = lenis;

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Every route change starts at the top, instantly - unless the link carries a
  // #hash (a homepage service card pointing at its place on the Solutions page),
  // in which case it lands on that element, clear of the fixed header.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    if (target) {
      if (lenisRef.current) lenisRef.current.scrollTo(target, { offset: -92, immediate: true });
      else target.scrollIntoView();
      return;
    }
    lenisRef.current?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
  }, [pathname]);

  return <>{children}</>;
}
