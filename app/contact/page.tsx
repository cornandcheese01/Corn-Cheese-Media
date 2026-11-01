import type { Metadata } from "next";

import { ContactForm } from "@/components/sections/contact-form";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal, RevealRule } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { WorkStrip } from "@/components/sections/work-grid";
import { contact, contactPage, work } from "@/content/site";
import { withLogos } from "@/lib/client-logos";

export const metadata: Metadata = {
  title: "Contact Now",
  description: contactPage.body,
};

const details = [
  { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
  { label: "Phone", value: contact.phoneDisplay, href: `tel:${contact.phoneHref}` },
  {
    label: "WhatsApp",
    value: contact.whatsappDisplay,
    href: `https://wa.me/${contact.whatsappHref}`,
    external: true,
  },
  { label: "Studio", value: contact.studio, href: null },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow={contactPage.eyebrow}
        headline={"Let's talk\nabout your brand."}
        intro={contactPage.body}
        tint
      />

      <Section className="pt-0 md:pt-0 lg:pt-0">
        <div className="shell">
          <div className="grid gap-16 lg:grid-cols-12 lg:gap-16">
            {/* Details */}
            <aside className="lg:col-span-4">
              <div className="rounded-[4px] bg-[linear-gradient(135deg,#1670F0_0%,#0B4FCC_100%)] p-8 shadow-[0_24px_50px_-24px_rgba(11,79,204,0.55)] md:p-10 lg:sticky lg:top-32">
                <dl className="space-y-8">
                  {details.map((detail, i) => (
                    <Reveal key={detail.label} delay={i * 0.07} amount={0.1}>
                      <dt className="kicker mb-2 !text-white/70">{detail.label}</dt>
                      <dd className="font-display text-[1.0625rem] font-semibold tracking-tight text-white">
                        {detail.href ? (
                          <a
                            href={detail.href}
                            data-cursor="link"
                            target={detail.external ? "_blank" : undefined}
                            rel={detail.external ? "noopener noreferrer" : undefined}
                            className="relative inline-block transition-colors duration-400 ease-brand hover:text-white/70"
                          >
                            {detail.value}
                          </a>
                        ) : (
                          detail.value
                        )}
                      </dd>
                    </Reveal>
                  ))}
                </dl>
              </div>
            </aside>

            {/* Form */}
            <div className="lg:col-span-7 lg:col-start-6">
              <Reveal amount={0.05}>
                <ContactForm />
              </Reveal>
            </div>
          </div>
        </div>
      </Section>

      {/* The brands that trusted us - last thing seen before someone writes. */}
      <Section tone="offwhite" className="py-16 md:py-20 lg:py-24">
        <div className="shell">
          <p className="kicker mb-10">{work.headline}</p>
          <WorkStrip clients={withLogos(work.clients)} />
        </div>
      </Section>
    </>
  );
}
