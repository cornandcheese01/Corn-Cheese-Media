"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";

import type { HeroClip } from "@/lib/hero-clips";

/**
 * HERO REEL
 * -----------------------------------------------------------------------
 * Two rows of small video tiles sliding sideways in opposite directions - the
 * top row drifts left, the bottom row drifts right - every clip playing.
 *
 * The layout follows the reference the client pointed at: tight 8px gutters,
 * a row is a run of tall (portrait) tiles with a column of two stacked
 * landscape tiles now and then, and the reel bleeds off the right edge.
 *
 * Mechanics worth knowing:
 *  - Each row renders its units twice and slides exactly one copy, so the loop
 *    has no seam. The duration is measured from the real width so the speed
 *    is a constant SPEED px/s at any screen size.
 *  - All videos play only while the reel is on screen (IntersectionObserver),
 *    so a visitor who has scrolled past isn't decoding dozens of videos.
 *  - With reduced motion on, nothing slides and nothing plays: tiles show
 *    their poster frame.
 *  - If no clips exist, animated placeholder tiles keep the composition.
 */

const GAP = 8;
/** Pixels per second the rows travel. */
const SPEED = 50;
/** Row height at its tallest; used to estimate whether a row is long enough to loop. */
const MAX_ROW = 240;
/** The reel never gets wider than this, so a copy of this many pixels always covers it. */
const MAX_REEL = 1100;

/** Tile widths come from the row height, which is the --reel-row custom property. */
const TALL_W = "calc(var(--reel-row) * 9 / 16)";
const STACK_W = `calc((var(--reel-row) - ${GAP}px) / 2 * 16 / 9)`;

type Tile =
  | { kind: "video"; clip: HeroClip; ratio: number }
  | { kind: "card"; variant: CardKind; bg: string; ratio: number };

/** A tall tile on its own, or two landscape tiles stacked in one column. */
type Unit = { kind: "tall"; tile: Tile } | { kind: "stack"; tiles: [Tile, Tile] };

/** Portrait clips go in as tall tiles, landscape ones are stacked in pairs; three tall to one stack. */
function buildRows(tiles: Tile[]): [Unit[], Unit[]] {
  const talls = tiles.filter((t) => t.ratio < 1);
  const wides = tiles.filter((t) => t.ratio >= 1);

  const stacks: Unit[] = [];
  for (let i = 0; i < wides.length; i += 2) {
    stacks.push({ kind: "stack", tiles: [wides[i], wides[(i + 1) % wides.length]] });
  }

  // groups of up to three tall tiles followed by one stack, dealt alternately to the two rows
  const rows: [Unit[], Unit[]] = [[], []];
  let g = 0;
  while (talls.length || stacks.length) {
    const group: Unit[] = [];
    for (let i = 0; i < 3 && talls.length; i++) group.push({ kind: "tall", tile: talls.shift()! });
    const stack = stacks.shift();
    if (stack) group.push(stack);
    rows[g % 2].push(...group);
    g++;
  }
  if (rows[1].length === 0) rows[1] = [...rows[0]].reverse();
  if (rows[0].length === 0) rows[0] = [...rows[1]].reverse();
  return rows;
}

const unitWidth = (u: Unit) =>
  (u.kind === "tall" ? (MAX_ROW * 9) / 16 : (((MAX_ROW - GAP) / 2) * 16) / 9) + GAP;

/** How many times a row's units must repeat inside one copy so a single copy still covers the reel. */
function repeatsFor(row: Unit[]) {
  const width = row.reduce((n, u) => n + unitWidth(u), 0);
  return Math.max(1, Math.ceil(MAX_REEL / width));
}

export function HeroReel({ clips }: { clips: readonly HeroClip[] }) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const [rowA, rowB] = useMemo(() => {
    const tiles: Tile[] =
      clips.length > 0
        ? clips.map((clip) => ({ kind: "video", clip, ratio: clip.w / clip.h }))
        : FALLBACK;
    return buildRows(tiles);
  }, [clips]);

  // Play only while on screen; never when the visitor asks for reduced motion.
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const videos = () => Array.from(root.querySelectorAll("video"));

    videos().forEach((v) => {
      v.muted = true; // React doesn't reliably emit the attribute, and autoplay needs it
      v.defaultMuted = true;
    });
    if (reduceMotion) return;

    const set = (on: boolean) =>
      videos().forEach((v) => {
        if (on) v.play().catch(() => {});
        else v.pause();
      });

    if (typeof IntersectionObserver === "undefined") return set(true);
    const io = new IntersectionObserver(([e]) => set(e.isIntersecting), { threshold: 0.05 });
    io.observe(root);
    return () => io.disconnect();
  }, [reduceMotion, clips]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative flex flex-col overflow-hidden [--reel-row:clamp(100px,16vh,150px)] lg:[--reel-row:clamp(150px,25vh,240px)]"
      style={{ gap: GAP }}
    >
      <Row units={rowA} dir="left" still={!!reduceMotion} />
      <Row units={rowB} dir="right" still={!!reduceMotion} />
    </div>
  );
}

function Row({ units, dir, still }: { units: Unit[]; dir: "left" | "right"; still: boolean }) {
  const reps = repeatsFor(units);
  const copy = Array.from({ length: reps }, () => units).flat();
  const track = useRef<HTMLDivElement>(null);
  const [seconds, setSeconds] = useState(60);

  // One copy is half the track; travel it at a constant speed whatever the row height is.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => {
      const half = el.scrollWidth / 2;
      if (half > 0) setSeconds(half / SPEED);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [units]);

  return (
    <div className="h-[var(--reel-row)] overflow-hidden">
      <div
        ref={track}
        className="flex h-full w-max"
        style={
          still
            ? undefined
            : { animation: `${dir === "left" ? "reel-left" : "reel-right"} ${seconds}s linear infinite` }
        }
      >
        {[0, 1].map((half) => (
          <div key={half} className="flex h-full shrink-0" style={{ gap: GAP, paddingRight: GAP }}>
            {copy.map((unit, i) =>
              unit.kind === "tall" ? (
                <div key={i} className="h-full shrink-0" style={{ width: TALL_W }}>
                  <TileView tile={unit.tile} />
                </div>
              ) : (
                <div key={i} className="flex h-full shrink-0 flex-col" style={{ width: STACK_W, gap: GAP }}>
                  <div className="min-h-0 flex-1">
                    <TileView tile={unit.tiles[0]} />
                  </div>
                  <div className="min-h-0 flex-1">
                    <TileView tile={unit.tiles[1]} />
                  </div>
                </div>
              ),
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function TileView({ tile }: { tile: Tile }) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[2px] bg-white/[0.06]">
      {tile.kind === "video" ? (
        <video
          src={tile.clip.src}
          poster={tile.clip.poster}
          muted
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
          tabIndex={-1}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <Card kind={tile.variant} bg={tile.bg} />
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Placeholder tiles - shown only when /public/hero has no clips        */
/* ------------------------------------------------------------------ */

type CardKind = "feed" | "rec" | "play" | "edit";

const BG = [
  "linear-gradient(160deg,#1670F0 0%,#07245E 100%)",
  "linear-gradient(160deg,#0E8A94 0%,#06303A 100%)",
  "linear-gradient(160deg,#6247DA 0%,#1C1450 100%)",
  "linear-gradient(160deg,#0B4FCC 0%,#030B22 100%)",
  "linear-gradient(160deg,#4FADFF 0%,#0B3D91 100%)",
];

const FALLBACK: Tile[] = (
  [
    ["rec", 0, 16 / 9],
    ["feed", 2, 9 / 16],
    ["play", 1, 9 / 16],
    ["edit", 3, 16 / 9],
    ["feed", 4, 9 / 16],
    ["rec", 2, 9 / 16],
    ["play", 0, 16 / 9],
    ["edit", 1, 9 / 16],
  ] as [CardKind, number, number][]
).map(([variant, bg, ratio]) => ({ kind: "card", variant, bg: BG[bg], ratio }));

const bar = "block h-[5px] rounded-full bg-white/45";

function Card({ kind, bg }: { kind: CardKind; bg: string }) {
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: bg }}>
      <span className="absolute -right-6 top-1/4 h-28 w-28 rounded-full bg-white/20 blur-2xl" />
      <span className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/15" />
      {kind === "feed" && <Feed />}
      {kind === "rec" && <Rec />}
      {kind === "play" && <Play />}
      {kind === "edit" && <Edit />}
    </div>
  );
}

function Feed() {
  return (
    <>
      <div className="absolute left-3 right-3 top-3 flex items-center gap-2">
        <span className="h-6 w-6 rounded-full border border-white/50 bg-white/30" />
        <span className="flex flex-1 flex-col gap-1">
          <span className={`${bar} w-1/2`} />
          <span className={`${bar} w-1/3 opacity-60`} />
        </span>
      </div>
      <div className="absolute inset-x-3 bottom-4 flex flex-col gap-1.5">
        <span className={`${bar} w-4/5`} />
        <span className={`${bar} w-3/5 opacity-60`} />
      </div>
    </>
  );
}

function Rec() {
  const corner = "absolute h-4 w-4 border-white/80";
  return (
    <>
      <span className={`${corner} left-3 top-10 border-l-2 border-t-2`} />
      <span className={`${corner} right-3 top-10 border-r-2 border-t-2`} />
      <span className={`${corner} bottom-12 left-3 border-b-2 border-l-2`} />
      <span className={`${corner} bottom-12 right-3 border-b-2 border-r-2`} />
      <div className="absolute left-3 top-3 flex items-center gap-1.5">
        <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
        <span className="font-display text-[0.6rem] font-medium tracking-[0.2em] text-white/90">REC</span>
      </div>
      <div className="absolute inset-x-3 bottom-3 flex h-6 items-end gap-[3px]">
        {[40, 75, 55, 95, 35, 80, 60, 100, 45, 70, 30, 85].map((h, i) => (
          <span key={i} className="flex-1 rounded-full bg-white/55" style={{ height: `${h}%` }} />
        ))}
      </div>
    </>
  );
}

function Play() {
  return (
    <>
      <span className="absolute left-1/2 top-[44%] flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-white/15">
        <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5 fill-white" aria-hidden="true">
          <path d="M8 5.5v13l11-6.5z" />
        </svg>
      </span>
      <span className="absolute inset-x-3 bottom-4 h-[3px] rounded-full bg-white/30">
        <span className="absolute inset-y-0 left-0 w-2/5 rounded-full bg-white/90" />
      </span>
    </>
  );
}

function Edit() {
  return (
    <>
      <span className="absolute left-3 top-3 font-display text-[0.55rem] font-medium tracking-[0.2em] text-white/75">EDIT</span>
      <div className="absolute inset-x-3 bottom-4 flex flex-col gap-1.5">
        {[[30, 22, 30], [18, 40, 20], [44, 14, 28]].map((row, r) => (
          <div key={r} className="flex h-3 gap-1">
            {row.map((w, i) => (
              <span key={i} className="rounded-[3px] bg-white/40" style={{ width: `${w}%`, opacity: 0.45 + ((i + r) % 3) * 0.2 }} />
            ))}
          </div>
        ))}
      </div>
      <span className="absolute bottom-3 left-[46%] h-[58px] w-px bg-white/90" />
    </>
  );
}
