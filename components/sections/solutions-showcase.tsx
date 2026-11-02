import { HoverCard } from "@/components/ui/hover-card";
import { Reveal } from "@/components/ui/reveal";

type Item = {
  number: string;
  title: string;
  line: string;
  image: string;
  group: { title: string; accent: string };
};

/**
 * Where each of the eight cards sits on desktop: two blocks laid out like the
 * "What can we do for you" grid (two tall cards beside two stacked, then the
 * mirror of it). Literal class strings so Tailwind
 * can see them.
 */
const SLOT = [
  "lg:col-start-1 lg:row-start-1 lg:row-span-2",
  "lg:col-start-2 lg:row-start-1 lg:row-span-2",
  "lg:col-start-3 lg:row-start-1",
  "lg:col-start-3 lg:row-start-2",
  "lg:col-start-1 lg:row-start-3",
  "lg:col-start-1 lg:row-start-4",
  "lg:col-start-2 lg:row-start-3 lg:row-span-2",
  "lg:col-start-3 lg:row-start-3 lg:row-span-2",
] as const;

/**
 * HOMEPAGE SOLUTIONS
 * All eight services as hover cards in the same style as the Solutions page:
 * photo and title at rest, solid category colour with the one-line summary on
 * hover (or tap / focus).
 */
export function SolutionsShowcase({ items }: { items: readonly Item[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-5 lg:auto-rows-[clamp(210px,30vh,290px)] lg:grid-cols-3">
      {items.map((item, i) => (
        <Reveal key={item.title} delay={(i % 3) * 0.08} amount={0.12} className={`min-h-0 ${SLOT[i] ?? ""}`}>
          <HoverCard image={item.image} title={item.title} eyebrow={item.number} fill={item.group.accent}>
            <p className="font-body text-[0.95rem] leading-[1.55] text-white/95">{item.line}</p>
            <p className="mt-3 font-display text-[0.68rem] font-medium uppercase tracking-[0.16em] text-white/70">
              {item.group.title}
            </p>
          </HoverCard>
        </Reveal>
      ))}
    </div>
  );
}
