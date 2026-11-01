import { ClientLogo, type ClientBrand } from "@/components/ui/client-logo";
import { Reveal } from "@/components/ui/reveal";

/**
 * A slow, quiet loop of client marks. The list is rendered twice and each copy
 * slides one full width, so the join is invisible; the second copy is hidden
 * from assistive tech. Pauses on hover. With reduced motion on, the global
 * reduced-motion rule stops the animation and the first copy simply sits
 * still. Edges fade out so logos don't clip against the page.
 */
export function LogoMarquee({
  clients,
  label,
}: {
  clients: readonly ClientBrand[];
  label?: string;
}) {
  const track = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="flex min-w-full shrink-0 items-center justify-around gap-14 pr-14 [animation:logo-marquee_36s_linear_infinite] group-hover/marquee:[animation-play-state:paused]"
    >
      {clients.map((client) => (
        <li key={client.name} className="group flex shrink-0 items-center justify-center">
          <ClientLogo client={client} size="sm" />
        </li>
      ))}
    </ul>
  );

  return (
    <Reveal amount={0.1}>
      {label ? <p className="kicker mb-7 text-center">{label}</p> : null}
      <div className="group/marquee flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]">
        {track(false)}
        {track(true)}
      </div>
    </Reveal>
  );
}
