/**
 * SINGLE SOURCE OF TRUTH FOR ALL WEBSITE COPY.
 *
 * Every string below is transcribed verbatim from the approved
 * "Corn & Cheese Media — Website Content" PDF (docs/website-content.txt).
 *
 * Do not add claims, statistics, clients, case studies, pricing or services
 * that are not in that document.
 *
 * ONE EXCEPTION: the homepage hero line, the services / categories /
 * industries and the closing call to action come from later client briefs
 * rather than the PDF. Services, categories and industries are in
 * content/services.ts. If copy needs to change, change it there or here —
 * components read from these files and never hardcode copy.
 */

import { allServices } from "./services";

export const site = {
  name: "Corn & Cheese Media",
  /** Home is not a menu item — the logo returns users here from any page. */
  nav: [
    { label: "What We Do", href: "/what-we-do" },
    { label: "Who We Are", href: "/who-we-are" },
    { label: "Solutions", href: "/solutions" },
    { label: "Work", href: "/work" },
  ],
  cta: { label: "Contact Now", href: "/contact" },
} as const;

export const contact = {
  email: "hello@cornandcheese.com",
  /**
   * NOTE FROM THE CONTENT PDF: phone number pulled from the official brochure.
   * Reconfirm against the dictated version (93222 59284) before publishing —
   * the last six digits differ.
   */
  phoneDisplay: "+91 93225 59284",
  phoneHref: "+919322559284",
  whatsappDisplay: "+91 93225 59284",
  whatsappHref: "919322559284",
  studio: "Mumbai. Pune.",
} as const;

/* ------------------------------------------------------------------ */
/* PAGE 1 — HOMEPAGE                                                   */
/* ------------------------------------------------------------------ */

export const opening = {
  quote:
    "A man who stops advertising to save money is like a man who stops a clock to save time.",
  attribution: "David Ogilvy",
} as const;

/**
 * HERO - client-supplied copy (not in the original content PDF). The three
 * figures are the client's own claims; keep them accurate and current.
 * `subheadline` is no longer shown in the hero but still feeds the page's
 * search/social description (see app/layout.tsx).
 */
export const hero = {
  /** The small brand line above the big headline. */
  headline: "We're Corn & Cheese Media.",
  title: "We are Content Makers.",
  tagline: "Built to capture attention. Designed to drive action.",
  body: "From building original content IPs to creating AI-powered videos, executing advertising campaigns and building growth systems, we bring strategy, creativity and technology together to help brands move forward.",
  stats: [
    { value: "5+", unit: "Years", label: "Of Content Experience" },
    { value: "500+", unit: "Videos", label: "Produced in a Month" },
    { value: "500M+", unit: "Views", label: "In a Month" },
  ],
  subheadline:
    "We use data, not just trends, to build better marketing. By combining consumer insights, creative thinking, and performance-driven execution, we help manufacturing, deep tech, and ambitious businesses grow across India and globe.",
  ctas: [
    { label: "Explore What We Do", href: "/what-we-do" },
    { label: "Let's Talk", href: "/contact" },
  ],
} as const;

export const whatWeDoTeaser = {
  kicker: "What We Do",
  headline: "We look at data before we look for ideas.",
  body: [
    "We're a data + advertising company. Before we build a strategy, design a campaign or launch an ad, we study how people think, what they value and what drives their decisions.",
    "We turn those insights into smarter strategies, sharper creative and advertising that delivers real business results.",
  ],
  cta: { label: "See What We Do", href: "/what-we-do" },
} as const;

/**
 * THE FOUNDER - homepage section between "Who We Are" and the closing CTA.
 * Copy supplied by the founder. `linkedin` is left empty until a URL is
 * given; the LinkedIn link only renders when it is set.
 */
export const founder = {
  eyebrow: "The Founder",
  headline: ["Words are my currency.", "Data is how I spend them."],
  nameLine: "Amey Sarode, Founder, Corn & Cheese Media",
  story: [
    "I spent the first part of my career in two rooms that rarely talk to each other. In one, I was a research analyst at NielsenIQ, reading consumer behaviour in raw data. In the other, I was writing: blogs, social campaigns, print ads, packaging, exhibition stalls, for brands from The Times of India to Meril.",
    "Corn & Cheese is what happens when you put those two rooms together. We don't guess what your audience wants. We find out, then make the thing they can't scroll past. Two ordinary things, put together the right way.",
  ],
  path: [
    { label: "NielsenIQ", role: "Research" },
    { label: "The Big Rich Group", role: "Business Strategy" },
    { label: "Bestow", role: "Copy & Content" },
    { label: "Corn & Cheese", role: "Founder" },
  ],
  proof: [
    { value: "5+", label: "Years where words meet numbers" },
    { value: "16+", label: "Brands written for" },
    { value: "850+", label: "Blogs & social copies shipped" },
    { value: "3", label: "Degrees: Analytics, Tech, Commerce", caption: "MBA Business Analytics · MCA · B.Com" },
  ],
  brands: [
    "The Times of India",
    "Meril",
    "INOX CVA",
    "Noble University",
    "UCMAS",
    "Signature Eyewear",
    "Clocare",
    "Ratnam Group",
  ],
  quote: "Some people write because they have to. I write because I can't help it.",
  photo: {
    src: "/images/founder.jpg",
    alt: "Amey Sarode, Founder of Corn & Cheese Media",
  },
  caption: "Amey Sarode · Founder",
  cta: { label: "Talk to Amey", href: `https://wa.me/${contact.whatsappHref}` },
  /** Paste the founder's LinkedIn URL here to show the LinkedIn link. */
  linkedin: "",
} as const;

export const whoWeAreTeaser = {
  kicker: "Who We Are",
  headline: "Corn & Cheese Media",
  body: "Two ordinary things, put together the right way, can create something extraordinary. That's the power of combining data, creativity, and strategy to make marketing work harder.",
  cta: { label: "Know Us Better", href: "/who-we-are" },
} as const;

/* Services, categories and industries live in content/services.ts. */

export const workTeaser = {
  kicker: "Work",
  headline: "Brands who trusted us with the truth.",
} as const;

/** The platform strip under the homepage Solutions cards. Marks live in /public/platforms. */
export const platforms = {
  headline: "Platforms and partners we work across.",
  items: [
    { name: "Google AI Search", logo: "/platforms/google.svg" },
    { name: "ChatGPT", logo: "/platforms/openai.svg" },
    { name: "Meta", logo: "/platforms/meta.svg" },
    { name: "Gemini", logo: "/platforms/googlegemini.svg" },
    { name: "Claude", logo: "/platforms/claude.svg" },
  ],
} as const;

export const closing = {
  kicker: "Let's build something that works.",
  headline: "Ready to make your brand matter?",
  body: "Whether you need a content engine, a smarter advertising strategy or a complete digital growth partner, let's figure out what's next for your brand.",
  cta: { label: "Start a Conversation", href: "/contact" },
} as const;

/* ------------------------------------------------------------------ */
/* PAGE 2 — WHAT WE DO                                                 */
/* ------------------------------------------------------------------ */

export const whatWeDo = {
  eyebrow: "What We Do",
  headline: "We start with your consumer.",
  intro:
    "We're a data plus advertising company. Every project we take on begins the same way, by understanding your consumer before anything else gets built.",
  /* Step photos reuse existing site photography (see /public/solutions); swap `image` per step. */
  processTitle: "Our Process",
  steps: [
    {
      number: "01",
      step: "Step One",
      title: "We Look At The Data",
      image: "/solutions/performance.jpg",
      imagePosition: "50% 50%",
      body: "We start by getting into real data and real behaviour, not internal assumptions about who your customer is or what they want.",
    },
    {
      number: "02",
      step: "Step Two",
      title: "We Find What Matters",
      image: "/solutions/influencer.jpg",
      imagePosition: "50% 28%",
      body: "From that data we pull out the pattern that actually explains why people buy your product, or don't. That becomes the one truth everything else is built on.",
    },
    {
      number: "03",
      step: "Step Three",
      title: "We Build The Strategy",
      image: "/solutions/default.jpg",
      imagePosition: "50% 50%",
      body: "AI helps us move through this fast, but every strategic call on your brand is made by our team, not a machine.",
    },
  ],
  practiceTitle: "What This Looks Like In Practice",
  practiceBody:
    "This process runs behind everything we do for a client. That includes brand strategy and identity, always on social, paid influencer and performance campaigns, and the website that has to carry all of it. We don't split the brand side from the growth side. One team runs both, so nothing gets built apart from everything else.",
  cta: { label: "See Our Solutions", href: "/solutions" },
} as const;

/* ------------------------------------------------------------------ */
/* PAGE 3 — WHO WE ARE                                                 */
/* ------------------------------------------------------------------ */

export const whoWeAre = {
  eyebrow: "Who We Are",
  headline: "Why we're called Corn & Cheese Media.",
  corn: {
    word: "Corn",
    body: "Corn is raw, pulled straight from the ground. It's the real, unfiltered evidence of how people actually think, choose and behave.",
  },
  cheese: {
    word: "Cheese",
    body: "Cheese is crafted using that same raw material, transformed through time and skill into something richer than where it started. It's strategy, design and creative judgement.",
  },
  fusion:
    "On their own, both are ordinary. Put together, they become something people can't leave alone. That's the only kind of brand building we do. Insight and craft, fused into one process, not split across two departments.",
  noteTitle: "A Note, Directly From Us",
  note: [
    "We started Corn & Cheese Media because we kept watching good businesses hire marketing before they'd earned the right to be understood.",
    "Every founder we respect makes decisions on evidence: unit economics, retention, customer calls. Then hands their brand to an agency that works entirely on instinct. We built the version of this company that treats brand building with the same rigor: research first, strategy second, creativity in service of both.",
    "AI gives us the speed to do this without the old cost or timeline. It has never been an excuse to skip the thinking.",
  ],
  signature: "The Founding Team, Corn & Cheese Media",
} as const;

/* ------------------------------------------------------------------ */
/* PAGE 5 — WORK                                                       */
/* ------------------------------------------------------------------ */

/**
 * NOTE FROM THE CONTENT PDF: this page displays client logos only, no case
 * study copy. Logos are to be supplied separately (Kasturi Pakka logo pending),
 * so each brand renders as an equally sized wordmark placeholder until a file
 * is dropped into /public/brand/clients and referenced by `logo` below.
 */
export const work = {
  eyebrow: "Work",
  headline: "Brands who trusted us with the truth.",
  /**
   * `slug` is the logo's file name: put `kalpataru.png` (or .svg/.webp/.jpg)
   * in /public/work and it is picked up everywhere automatically - see
   * lib/client-logos.ts. No logo file = the brand name shows as a wordmark.
   * `shape: "circle"` crops a logo that comes on its own coloured background
   * (rather than white/transparent) to a clean circle.
   */
  clients: [
    { name: "Vega Beauty", slug: "vega" },
    { name: "Neurobroma", slug: "neurobroma", shape: "circle" },
    { name: "Viraj Profiles Limited", slug: "viraj" },
    { name: "Kasturi Pakka", slug: "kasturi-pakka", shape: "circle" },
    { name: "Kalpataru Homeopathy Clinic", slug: "kalpatru-homoeo-clinic" },
  ],
  ctaLead: "Want to be the next name here?",
  cta: { label: "Contact Now", href: "/contact" },
} as const;

/* ------------------------------------------------------------------ */
/* PAGE 6 — CONTACT NOW                                                */
/* ------------------------------------------------------------------ */

export const contactPage = {
  eyebrow: "Contact Now",
  headline: "Let's talk about your brand.",
  body: "Tell us where your brand is stuck, or where it's ready to grow. We'll get back to you.",
  serviceOptions: allServices.map((s) => s.title),
} as const;
