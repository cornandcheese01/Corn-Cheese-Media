import Image from "next/image";

import { cn } from "@/lib/utils";

export type ClientBrand = {
  name: string;
  logo: string | null;
  /** A logo that ships on its own coloured background is cropped to a circle. */
  shape?: "circle";
};

/**
 * One client mark, used everywhere a brand appears so they all behave alike.
 *
 * Every logo is fitted into the same square box, so a wide wordmark and a
 * round emblem end up the same visual weight. Square boxes because supplied
 * logos are usually square canvases with the mark centred inside generous
 * padding - a short, wide box would shrink them to nothing. Logos on a white
 * background use `mix-blend-multiply`, which drops the white so they sit
 * cleanly on their white plate; `shape: "circle"` is for logos that carry a
 * coloured background of their own.
 *
 * Full colour (these are people's brand marks), lifting slightly on hover of
 * the surrounding `group`. With no logo file yet it renders the brand name as
 * a wordmark, so a missing file never leaves a hole or a broken image.
 */
export function ClientLogo({
  client,
  size = "md",
  className,
}: {
  client: ClientBrand;
  size?: "sm" | "md";
  className?: string;
}) {
  if (!client.logo) {
    return (
      <span
        className={cn(
          "text-center font-display font-medium uppercase leading-snug text-grey transition-colors duration-[650ms] ease-brand group-hover:text-brand",
          size === "sm"
            ? "text-[0.8rem] tracking-[0.13em]"
            : "text-[clamp(1rem,1.6vw,1.35rem)] tracking-[0.14em]",
          className,
        )}
      >
        {client.name}
      </span>
    );
  }

  const circle = client.shape === "circle";

  return (
    <span
      className={cn(
        "relative isolate block",
        size === "sm" ? "h-28 w-28" : "h-40 w-40",
        // The site is dark and most supplied logos are dark-on-white, so each one sits on a white plate.
        circle ? "overflow-hidden rounded-full" : "overflow-hidden rounded-[16px] bg-white",
        className,
      )}
    >
      <Image
        src={client.logo}
        alt={client.name}
        fill
        sizes="160px"
        unoptimized={client.logo.toLowerCase().endsWith(".svg")}
        className={cn(
          "opacity-90 transition-[opacity,transform] duration-[650ms] ease-brand group-hover:scale-[1.06] group-hover:opacity-100",
          // brightness lifts a JPEG's near-white (~250) to true white so multiply removes it entirely
          circle ? "object-cover" : "object-contain mix-blend-multiply brightness-[1.06]",
        )}
      />
    </span>
  );
}
