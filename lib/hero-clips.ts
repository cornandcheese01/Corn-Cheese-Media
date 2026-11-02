import fs from "node:fs";
import path from "node:path";

/**
 * HERO CLIPS - the short videos that slide across the hero.
 * -----------------------------------------------------------------------
 * Files live in `public/hero/`. `clips.json` there lists each clip with its
 * poster frame and pixel size (the size sets the tile's shape). Any other
 * video dropped into the folder is picked up too, shown as a 16:9 tile, so
 * adding a clip needs no code change. With the folder empty the hero falls
 * back to animated placeholder tiles.
 *
 * Keep clips short (5-6s loops), muted-friendly and compressed to a few
 * hundred KB each: they autoplay on every visitor's phone.
 *
 * Server-only (reads the filesystem) - called from the homepage and passed
 * down to the Hero.
 */
export type HeroClip = { src: string; poster?: string; w: number; h: number };

const DIR = path.join(process.cwd(), "public", "hero");
const EXT = /\.(mp4|webm|mov)$/i;

export function getHeroClips(): HeroClip[] {
  let files: string[] = [];
  try {
    files = fs.readdirSync(DIR);
  } catch {
    return [];
  }
  const videos = new Set(files.filter((f) => EXT.test(f)));

  let listed: HeroClip[] = [];
  try {
    const raw = JSON.parse(fs.readFileSync(path.join(DIR, "clips.json"), "utf-8"));
    listed = (Array.isArray(raw) ? raw : []).filter(
      (c: HeroClip) =>
        typeof c?.src === "string" &&
        typeof c.w === "number" &&
        typeof c.h === "number" &&
        videos.has(path.basename(c.src)),
    );
  } catch {
    /* no manifest: everything is treated as an unlisted 16:9 clip */
  }

  const known = new Set(listed.map((c) => path.basename(c.src)));
  const extra = [...videos]
    .filter((f) => !known.has(f))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((f) => ({ src: `/hero/${f}`, w: 16, h: 9 }));

  return [...listed, ...extra];
}
