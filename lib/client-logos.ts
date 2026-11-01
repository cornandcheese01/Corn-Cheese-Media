import fs from "node:fs";
import path from "node:path";

/**
 * CLIENT LOGOS - drop a file in, it appears everywhere.
 * -----------------------------------------------------------------------
 * Put a logo in `public/work/` named after the brand's `slug` in
 * `content/site.ts` (`work.clients`), e.g. `viraj.jpg` or `kalpatru_homoeo_clinic.jpeg`.
 * No code change needed: this scans the folder when the page is built and
 * hands each client its logo path, or `null` to fall back to the text
 * wordmark. SVG is preferred over PNG over WebP over JPG if a brand has more
 * than one file. Matching ignores letter case, hyphens, spaces and
 * underscores, so `Kasturi-Pakka.PNG` and `kasturipakka.jpg` both match the
 * slug `kasturi-pakka`.
 *
 * Server-only (reads the filesystem) - call it from page components, then pass
 * the result down to the display components.
 */

const DIR = path.join(process.cwd(), "public", "work");
const EXT = /\.(svg|png|webp|avif|jpe?g)$/i;
const RANK = ["svg", "png", "webp", "avif", "jpg", "jpeg"];

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

const rank = (file: string) => {
  const i = RANK.indexOf(file.split(".").pop()!.toLowerCase());
  return i === -1 ? RANK.length : i;
};

export function withLogos<T extends { slug: string }>(
  clients: readonly T[],
): (T & { logo: string | null })[] {
  let files: string[] = [];
  try {
    files = fs.readdirSync(DIR).filter((f) => EXT.test(f));
  } catch {
    /* folder missing: every client falls back to its wordmark */
  }

  return clients.map((client) => {
    const hit = files
      .filter((f) => norm(f.replace(EXT, "")) === norm(client.slug))
      .sort((a, b) => rank(a) - rank(b))[0];

    return { ...client, logo: hit ? `/work/${hit}` : null };
  });
}
