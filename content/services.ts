/**
 * SERVICES, CATEGORIES AND INDUSTRIES — ONE SOURCE FOR THE HOMEPAGE AND THE
 * SOLUTIONS PAGE
 * -----------------------------------------------------------------------
 * Three categories, eight numbered services. Edit copy here and both pages
 * follow; nothing below is duplicated in a component.
 *
 * Each service carries two sets of words because the two pages read
 * differently:
 *   - `summary` + `highlights`  - the short version on the homepage cards
 *     (the highlights are what a card reveals on hover / tap).
 *   - `tagline` + `description` + `capabilities` - the full version on the
 *     Solutions page.
 *
 * The three industries (Manufacturing, Deep Tech, Solar) are specialisations,
 * NOT numbered services - they live in `industries` and are never counted.
 */

export type Service = {
  number: string;
  slug: string;
  title: string;
  /** Homepage card: one line under the title. */
  summary: string;
  /** Homepage card: longer line for the compact (Growth & Digital) cards. Falls back to `summary`. */
  homeDescription?: string;
  /** Homepage card: revealed on hover / tap. */
  highlights: readonly string[];
  /** Solutions page. */
  tagline: string;
  description: string;
  capabilities: readonly string[];
  /** The service's photograph: the homepage card (Content & Production) and its block on the Solutions page. */
  image?: string;
  /** CSS object-position, to keep the subject in frame when a card or panel crops the photo. */
  imagePosition?: string;
};

export type ServiceCategory = {
  number: string;
  slug: string;
  title: string;
  /** Solutions page: category headline + description. */
  headline: string;
  description: string;
  items: readonly Service[];
};

export const serviceCategories: readonly ServiceCategory[] = [
  {
    number: "01",
    slug: "content-production",
    title: "Content & Production",
    headline: "We turn ideas into content people want to watch.",
    description:
      "Content is more than what a brand publishes. It's how people discover, understand and remember it. We help brands build original content properties, create video at scale and explore new possibilities with AI.",
    items: [
      {
        number: "01",
        slug: "end-to-end-ip-development",
        title: "End-to-End IP Development",
        summary: "From a blank page to a content property people come back to.",
        highlights: [
          "IP Research & Concept Development",
          "Content Strategy & Format Development",
          "Creative Direction & Branding",
          "Scripting & Storyboarding",
          "Production Planning",
          "Video Production",
          "Post-Production",
          "Channel Launch & Content Planning",
        ],
        tagline: "From an idea to an entire content property.",
        description:
          "We help brands create original digital content properties from the ground up. From researching opportunities and developing concepts to building formats, scripting, production and distribution planning, we manage the process end to end.",
        capabilities: [
          "IP Research & Concept Development",
          "Audience & Content Research",
          "Content Strategy",
          "Format Development",
          "Creative Direction & Branding",
          "Scripting & Storyboarding",
          "Production Planning",
          "Video Production",
          "Post-Production",
          "Channel Launch & Content Planning",
        ],
        image: "/services/end-to-end-ip.jpg",
        imagePosition: "52% 50%",
      },
      {
        number: "02",
        slug: "cc-edits",
        title: "C&C Edits",
        summary: "Raw footage in. Watch-worthy content out.",
        highlights: [
          "Long-Form Video Editing",
          "Short-Form Video Editing",
          "Podcast Editing",
          "Content Repurposing",
          "Hook & Retention Editing",
          "Motion Graphics & Subtitles",
          "Sound Design & Colour Grading",
          "Platform-Ready Content",
        ],
        tagline: "Editing that gives every second a purpose.",
        description:
          "Good editing doesn't just make videos look polished. It keeps people watching. We transform raw footage into engaging, platform-ready content with thoughtful pacing, strong storytelling and attention to retention.",
        capabilities: [
          "Long-Form Video Editing",
          "Short-Form Video Editing",
          "Podcast Editing",
          "Content Repurposing",
          "Hook & Retention Editing",
          "Motion Graphics",
          "Subtitles & Typography",
          "Sound Design",
          "Colour Grading",
          "Platform-Ready Delivery",
        ],
        image: "/services/cc-edits.jpg",
        imagePosition: "50% 50%",
      },
      {
        number: "03",
        slug: "ai-video-production",
        title: "AI Video Production",
        summary: "New ways to imagine, create and produce video.",
        highlights: [
          "AI Video Concepts & Scripting",
          "Storyboarding",
          "AI Image Generation",
          "AI Video Generation",
          "Product & Brand Films",
          "Custom Generative AI Workflows",
          "AI-Powered Visual Effects",
          "Video Editing & Finishing",
        ],
        tagline: "Create beyond the limits of traditional production.",
        description:
          "We use generative AI and creative workflows to develop video content that opens up new possibilities for brands. From product visuals and cinematic scenes to experimental storytelling, we bring ideas to life through AI-powered production.",
        capabilities: [
          "AI Video Concepts",
          "Scripting & Storyboarding",
          "AI Image Generation",
          "AI Video Generation",
          "Product Films",
          "Brand Films",
          "Generative AI Workflows",
          "Visual Effects",
          "AI Video Editing",
          "Final Video Production",
        ],
        image: "/services/ai-video.jpg",
        imagePosition: "47% 35%",
      },
    ],
  },
  {
    number: "02",
    slug: "growth-advertising",
    title: "Growth & Advertising",
    headline: "Attention is valuable. Growth is the goal.",
    description:
      "We combine audience understanding, content, advertising and performance insights to help brands reach the right people, generate demand and convert interest into measurable business outcomes.",
    items: [
      {
        number: "04",
        slug: "social-media-growth",
        title: "Social Media Growth",
        summary: "Build a social presence people actually care about.",
        homeDescription:
          "More than posting regularly. We build social presence with purpose, consistency and a clear understanding of what makes people engage.",
        highlights: [
          "Social Media Strategy",
          "Social Media Optimization",
          "Content Calendar & Planning",
          "Platform Management",
          "Organic Growth",
          "Community Management",
          "Content Performance Analysis",
        ],
        tagline: "Build a social presence people actually care about.",
        description:
          "We help brands build a consistent, recognizable and engaging social presence through strategic planning, platform optimization, content direction and ongoing performance analysis.",
        capabilities: [
          "Social Media Strategy",
          "Social Media Optimization",
          "Content Planning",
          "Content Calendar Development",
          "Platform Management",
          "Organic Growth",
          "Community Management",
          "Audience Engagement",
          "Social Media Analytics",
        ],
        image: "/solutions/solution_1.png",
      },
      {
        number: "05",
        slug: "performance-marketing-lead-generation",
        title: "Performance Marketing & Lead Generation",
        summary: "Every campaign should have a business purpose.",
        homeDescription:
          "Advertising built around business outcomes. We plan, launch and optimize campaigns that attract the right audience and turn interest into qualified enquiries.",
        highlights: [
          "Meta Advertising",
          "Google Advertising",
          "Campaign Strategy",
          "Audience Research & Targeting",
          "Lead Generation Campaigns",
          "Landing Page Optimization",
          "Conversion Rate Optimization",
          "Campaign Analytics & Reporting",
          "Lead Funnel Optimization",
          "Inbound Growth Strategy",
        ],
        tagline: "Every campaign should have a business purpose.",
        description:
          "We plan and manage digital advertising campaigns with a focus on attracting relevant audiences, generating qualified enquiries and improving conversion efficiency. From campaign strategy to lead funnels and optimization, we focus on what moves the business forward.",
        capabilities: [
          "Performance Marketing Strategy",
          "Meta Ads",
          "Google Ads",
          "Audience Research",
          "Campaign Planning",
          "Lead Generation",
          "Inbound Growth Strategy",
          "Landing Page Optimization",
          "Conversion Rate Optimization",
          "Funnel Optimization",
          "Analytics & Reporting",
        ],
        image: "/solutions/performance.jpg",
      },
      {
        number: "06",
        slug: "influencer-creator-marketing",
        title: "Influencer & Creator Marketing",
        summary: "People trust people. Let's make that work for your brand.",
        homeDescription:
          "Connecting brands with the creators, communities and conversations that matter.",
        highlights: [
          "Influencer Discovery",
          "Creator Research & Selection",
          "Influencer Campaign Strategy",
          "Creator Collaborations",
          "User-Generated Content",
          "Influencer Shoots",
          "Campaign Management",
          "Performance Tracking",
        ],
        tagline: "People trust people. Let's make that work for your brand.",
        description:
          "We connect brands with relevant creators and communities to build authentic brand conversations. From identifying the right creators to developing campaigns and managing execution, we help brands turn influence into meaningful engagement.",
        capabilities: [
          "Influencer Discovery",
          "Creator Research",
          "Influencer Strategy",
          "Creator Collaborations",
          "UGC Campaigns",
          "Influencer Shoots",
          "Campaign Management",
          "Content Coordination",
          "Performance Measurement",
        ],
        image: "/solutions/influencer.jpg",
      },
    ],
  },
  {
    number: "03",
    slug: "digital-experience-communications",
    title: "Digital Experience & Communications",
    headline: "Build experiences. Create visibility. Earn trust.",
    description:
      "Your website, brand communication and digital presence are all part of the same customer experience. We bring them together to create consistent brand experiences and stronger connections with your audience.",
    items: [
      {
        number: "07",
        slug: "website-design-development",
        title: "Website Design & Development",
        summary: "Digital experiences designed to move people forward.",
        homeDescription:
          "Digital experiences designed to communicate clearly, build trust and turn visitors into customers.",
        highlights: [
          "Website Strategy",
          "UI/UX Design",
          "Website Design",
          "Website Development",
          "Landing Page Development",
          "Conversion-Focused Design",
          "Website Optimization",
          "Technical Maintenance",
        ],
        tagline: "Digital experiences designed to move people forward.",
        description:
          "We design and develop websites that communicate your value, reflect your brand and make it easier for customers to take the next step. Our focus is on combining good design, functionality and conversion-focused experiences.",
        capabilities: [
          "Website Strategy",
          "UI/UX Design",
          "Website Design",
          "Website Development",
          "Business Websites",
          "Landing Pages",
          "Conversion-Focused Design",
          "Website Optimization",
          "Technical Maintenance",
        ],
        image: "/solutions/website.jpg",
      },
      {
        number: "08",
        slug: "pr-digital-communications",
        title: "PR & Digital Communications",
        summary: "Make your brand part of the conversation.",
        homeDescription:
          "Making sure your brand has something worth saying, and that the right people hear it.",
        highlights: [
          "Digital PR Strategy",
          "Media Outreach",
          "Brand Communications",
          "Online Brand Visibility",
          "Reputation Management",
          "Media Relations",
          "Integrated Digital Campaigns",
          "Thought Leadership & Brand Storytelling",
        ],
        tagline: "Make your brand part of the conversation.",
        description:
          "We help brands communicate clearly, build visibility and strengthen their presence across relevant digital and media channels. From brand messaging to media outreach, we develop communication initiatives that help brands build credibility and stay relevant.",
        capabilities: [
          "Digital PR Strategy",
          "Brand Communications",
          "Media Outreach",
          "Media Relations",
          "Online Brand Visibility",
          "Reputation Management",
          "Thought Leadership",
          "Brand Storytelling",
          "Integrated Digital Campaigns",
        ],
        image: "/solutions/default.jpg",
      },
    ],
  },
] as const;

/** Every service in display order, flattened. */
export const allServices: readonly Service[] = serviceCategories.flatMap((c) => c.items);

/** Where a service's details live on the Solutions page. */
export const serviceHref = (service: Pick<Service, "slug">) => `/solutions#${service.slug}`;

/* ------------------------------------------------------------------ */
/* HOMEPAGE SECTION COPY                                               */
/* ------------------------------------------------------------------ */

export const contentSection = {
  kicker: "Content & Production",
  headline: "Ideas deserve more than just execution.",
  body: "From building original content properties to editing at scale and creating AI-powered videos, we help brands plan, produce and distribute content that people actually want to watch.",
} as const;

export const growthSection = {
  kicker: "Growth, Advertising & Digital",
  headline: "And we make marketing work harder.",
  body: "Great content gets attention. Smart marketing turns that attention into business. We bring together strategy, advertising, digital experiences and creator partnerships to help brands reach the right people and move them to action.",
} as const;

/* ------------------------------------------------------------------ */
/* INDUSTRIES WE UNDERSTAND (specialisations - never counted as services) */
/* ------------------------------------------------------------------ */

export type Industry = {
  slug: string;
  title: string;
  image: string;
  /** Homepage panel. */
  headline: string;
  description: string;
  capabilities: readonly string[];
  /** Solutions page panel (shorter). */
  tagline: string;
  shortDescription: string;
};

export const industriesHome = {
  kicker: "Industry Expertise",
  headline:
    "Different industries. Different challenges. Marketing that understands the difference.",
  body: [
    "Every industry has its own audience, buying behaviour and growth challenges. We understand that marketing industrial machinery isn't the same as marketing an AI product or a renewable energy solution.",
    "We bring industry understanding, creative thinking, data and technology together to build marketing that works.",
  ],
  closing: "Different industries. One common goal: Meaningful business growth.",
} as const;

export const industriesSolutions = {
  kicker: "Industries",
  headline: "We understand that every industry plays by different rules.",
  body: "Our approach adapts to the way different businesses operate, sell and communicate. We bring the right combination of industry understanding, creative thinking, data and technology to every challenge.",
} as const;

export const industries: readonly Industry[] = [
  {
    slug: "manufacturing-industrial",
    title: "Manufacturing & Industrial",
    image: "/industries/manufacturing.jpg",
    headline: "Making complex products easier to understand, trust and buy.",
    description:
      "From industrial machinery and engineering products to B2B manufacturing brands, we help businesses turn technical capabilities into compelling brand stories, build digital visibility and generate qualified business enquiries.",
    capabilities: [
      "Industrial Branding",
      "B2B Marketing",
      "Lead Generation",
      "Product Films",
      "Performance Marketing",
    ],
    tagline: "Making complex products easier to understand, trust and buy.",
    shortDescription:
      "We work with industrial machinery, engineering and B2B manufacturing businesses to turn technical capabilities into compelling brand stories, build digital visibility and generate qualified business enquiries.",
  },
  {
    slug: "deep-tech-ai",
    title: "Deep Tech & AI",
    image: "/industries/deep-tech.jpg",
    headline:
      "Turning complex technology into ideas people understand and businesses invest in.",
    description:
      "Whether you're building AI products, software solutions or next-generation technologies, we help simplify complex innovations, communicate their value and reach the right decision-makers through strategic content, digital campaigns and creative storytelling.",
    capabilities: [
      "Technology Marketing",
      "Product Storytelling",
      "Content Strategy",
      "AI Videos",
      "Demand Generation",
    ],
    tagline:
      "Turning complex technology into ideas people understand and businesses invest in.",
    shortDescription:
      "We help AI, software and technology businesses simplify complex innovations, communicate their value and reach the right decision-makers through strategic content and digital campaigns.",
  },
  {
    slug: "solar-renewable-energy",
    title: "Solar & Renewable Energy",
    image: "/industries/solar.jpg",
    headline: "Bringing cleaner energy solutions closer to the people who need them.",
    description:
      "From solar manufacturers and EPC companies to renewable energy brands, we help businesses communicate the value of their solutions, build consumer trust, educate potential customers and generate qualified enquiries through digital-first marketing.",
    capabilities: [
      "Solar Marketing",
      "Consumer Education",
      "Digital Campaigns",
      "Video Production",
      "Lead Generation",
    ],
    tagline: "Bringing cleaner energy solutions closer to the people who need them.",
    shortDescription:
      "We help solar manufacturers, EPC companies, distributors and renewable energy businesses educate audiences, build trust and generate qualified enquiries through digital-first marketing.",
  },
] as const;

/* ------------------------------------------------------------------ */
/* SOLUTIONS PAGE                                                      */
/* ------------------------------------------------------------------ */

export const solutionsPage = {
  eyebrow: "What We Do",
  headline: "One team. Multiple ways to move your brand forward.",
  body: "From building original content properties and producing AI-powered videos to driving demand, developing digital experiences and building brand visibility, we bring the right capabilities together to help businesses grow.",
  cta: { label: "Let's Talk About Your Brand", href: "/contact" },
  closing: {
    headline: "Not sure what your brand needs next?",
    body: "Tell us where you want to go. We'll help you figure out the right combination of strategy, content, advertising and technology to get there.",
    cta: { label: "Let's Talk", href: "/contact" },
  },
} as const;
