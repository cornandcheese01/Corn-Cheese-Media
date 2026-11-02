import Image from "next/image";

import { Reveal } from "@/components/ui/reveal";
import { platforms } from "@/content/site";

/**
 * PLATFORMS
 * A quiet row of platform marks under the Solutions cards: "Platforms and
 * partners we work across." The SVGs are black; they are inverted to white
 * here and softened so they sit back on the dark page.
 */
export function PlatformsStrip() {
  return (
    <section className="border-t border-line bg-ink py-16 md:py-20">
      <div className="shell">
        <Reveal>
          <span className="block h-[2px] w-52 bg-white/80" aria-hidden="true" />
          <h3 className="mt-7 font-display text-[clamp(1.1rem,1.7vw,1.5rem)] font-medium tracking-[-0.02em] text-white">
            {platforms.headline}
          </h3>
        </Reveal>

        <ul className="mt-12 grid grid-cols-2 items-center gap-x-6 gap-y-10 md:mt-14 md:grid-cols-5">
          {platforms.items.map((item, i) => (
            <li key={item.name}>
              <Reveal delay={0.06 * i} className="flex items-center justify-center gap-3">
                <Image
                  src={item.logo}
                  alt=""
                  width={32}
                  height={32}
                  className="h-7 w-7 opacity-60 invert md:h-8 md:w-8"
                />
                <span className="font-display text-[1.05rem] font-medium tracking-[-0.02em] text-white/60 md:text-[1.15rem]">
                  {item.name}
                </span>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
