import Image from "next/image";
import { type ReactNode } from "react";

import { Reveal, RevealMedia, RevealText } from "@/components/ui/reveal";
import { type Service } from "@/content/services";
import { cn } from "@/lib/utils";

/**
 * One service on the Solutions page, in full: its number, title, tagline and
 * description beside a large picture, with every capability listed in the
 * open (no hover needed on any device). `id` is the service's slug, which is
 * what the homepage cards link to.
 */
export function ServiceDetail({
  service,
  flipped,
  media,
}: {
  service: Service;
  flipped: boolean;
  /** Optional custom picture; by default the service's own photograph is used. */
  media?: ReactNode;
}) {
  return (
    <article
      id={service.slug}
      className="group scroll-mt-28 border-t border-line py-14 first:border-t-0 first:pt-0 md:py-20"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <div className={cn("lg:col-span-5", flipped ? "lg:order-2 lg:col-start-8" : "lg:order-1")}>
          <RevealMedia className="rounded-[6px]">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-ink">
              {media ?? (
                <>
                  <Image
                    src={service.image ?? "/solutions/default.jpg"}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover transition-transform duration-[1200ms] ease-brand group-hover:scale-[1.04] motion-reduce:transition-none"
                    style={{ objectPosition: service.imagePosition }}
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15" />
                </>
              )}
              <span className="absolute left-5 top-5 font-display text-[0.8rem] font-medium tabular-nums tracking-[0.18em] text-white/80">
                {service.number}
              </span>
            </div>
          </RevealMedia>
        </div>

        <div className={cn("lg:col-span-6", flipped ? "lg:order-1" : "lg:order-2 lg:col-start-7")}>
          <Reveal y={14}>
            <div className="mb-5 flex items-center gap-4">
              <span className="h-px w-8 bg-brand" aria-hidden="true" />
              <span className="font-display text-[0.75rem] font-medium tabular-nums tracking-[0.2em] text-brand">
                {service.number}
              </span>
            </div>
          </Reveal>

          <RevealText
            text={service.title}
            as="h3"
            className="font-display text-[clamp(2rem,3.5vw,3.4rem)] font-medium leading-[1.05] tracking-tightest text-white"
          />

          <Reveal delay={0.1} className="mt-5">
            <p className="font-display text-[clamp(1.05rem,1.5vw,1.35rem)] font-medium leading-snug tracking-[-0.02em] text-corn">
              {service.tagline}
            </p>
          </Reveal>

          <Reveal delay={0.16} className="mt-6">
            <p className="max-w-xl font-body text-[1.02rem] leading-[1.75] text-white/70">{service.description}</p>
          </Reveal>

          <Reveal delay={0.22} className="mt-9">
            <h4 className="kicker mb-4">Capabilities</h4>
            <ul className="grid border-t border-line sm:grid-cols-2 sm:gap-x-10">
              {service.capabilities.map((capability, i) => (
                <li
                  key={capability}
                  className="flex items-baseline gap-3 border-b border-line py-3 font-body text-[0.95rem] text-white/85"
                >
                  <span className="font-display text-[0.65rem] tabular-nums tracking-[0.12em] text-brand">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {capability}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </article>
  );
}
