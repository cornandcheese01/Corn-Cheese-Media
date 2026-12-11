# Corn & Cheese Media — Website

Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · Lenis

---

## Running it

```bash
npm install
```

```bash
npm run dev
```

Then open <http://localhost:3000>.

```bash
npm run build && npm run start
```

```bash
npm run typecheck
npm run lint
```

> **Windows note:** keep the project in a folder whose name has no `&` in it.
> npm's `.cmd` shims split on `&`, so from a path like `D:\Corn&cheese` every
> script fails with *"'cheese\node_modules\.bin\' is not recognized"*. If you
> ever hit that, either rename the folder or call Node directly:
> `node node_modules/next/dist/bin/next dev`.

Do not run `build` while `dev` is running — they share `.next` and the dev
server will start serving unstyled pages. Stop dev first, or `rm -rf .next`
afterwards.

---

## Content

**`content/site.ts` is the single source of truth for all website copy.**
Every string is transcribed verbatim from the approved Website Content PDF,
which is kept alongside its extracted text in `docs/`. Components read from
this file and never hardcode copy.

All 46 substantive copy strings were audited against the PDF and match
verbatim. Do not add pricing, statistics, clients, case studies or services
that are not in that document.

Two content items need the client's attention:

| Item | Status |
| --- | --- |
| Phone number | The PDF flags that the brochure number (`93225 59284`) and the dictated version (`93222 59284`) differ in the last six digits. The brochure number is live in `content/site.ts` — reconfirm before publishing. |
| Client logos | The PDF states logos are supplied separately (Kasturi Pakka pending). All five brands render as equally sized wordmark plates. Drop files into `public/brand/clients/` and set `logo` in `work.clients`. |
| Testimonials | **The PDF contains no testimonial copy.** See below. |

### Testimonials

The Testimonials section is fully built but runs on clearly marked
placeholders, because inventing quotes or attributing them to real clients
would break the content rules. See `content/testimonials.ts`:

- Replace each entry with the real quote, name and designation.
- Add photos to `public/testimonials/` and set `src`. `src: null` renders a
  typographic monogram plate instead, so the section works before the
  photography arrives.
- To hide the section until sign-off, set `testimonialsEnabled = false`.

### Copy not taken from the PDF

Structural and navigational labels only — no claims: `Scroll`, `Navigate`,
`Get in touch`, `Category 01–03`, `Let's talk & data`, form field labels,
validation messages and aria-labels. The footer tagline ("A data plus
advertising") and the hero copy and figures (client-supplied, see below)
are the content decisions made after the PDF; everything else in
`content/site.ts` is unchanged.

---

## Brand assets

`public/brand/` holds three files derived from the supplied logo — the artwork,
its proportions and its blue are untouched:

| File | Use |
| --- | --- |
| `logo-dark.png` | Original black wordmark. White and off-white backgrounds. |
| `logo-light.png` | White wordmark. The near-black hero and dark sections. |
| `mark.png` | The mark alone. Favicon and the quiet motif on Who We Are. |

The flat paper background was matted out with a background flood fill. The
white logo is never placed on a white background — the header cross-fades
between the two variants depending on what it is currently over.

---

## Structure

```
app/
  page.tsx            Homepage - 01 opening · 02 hero · 03 what we do
                      04 content & production · 05 growth & digital
                      06 industries · 07 platforms · 08 work
                      09 testimonials · 10 who we are · 11 closing CTA
  what-we-do/         "We start with your consumer." + pinned 3-step process
  who-we-are/         "Why we're called Corn & Cheese Media."
  solutions/          Three categories -> eight services, then industries
  work/               Client grid (logos only - no case studies)
  contact/            Details + premium form
components/
  ui/                 halftone-flow · circular-testimonials · glass-button
                      magnetic · reveal · use-reveal · logo · section
                      page-hero · service-card (flagship + compact cards)
                      motifs (original SVG illustrations)
  layout/             site-header · site-footer · cursor · smooth-scroll
  sections/           hero · hero-reel · home-services
                      service-detail · industries · platforms-strip
                      founder · work-grid · process-story · testimonials
                      closing-cta · contact-form · logo-marquee
content/              site.ts (page copy) · services.ts (services, categories,
                      industries) · testimonials.ts (placeholders)
docs/                 The approved content PDF + extracted text
lib/                  utils.ts (cn helper) · highlight-word.tsx (see below)
```

### Section-specific specs

- **Hero** — copy and layout on the left, two rows of short videos sliding
  in opposite directions on the right (`components/sections/hero-reel.tsx`).
  Small tiles (tall ones, plus columns of two stacked landscape ones) travel
  at 50 px/s, like the reference site. The whole site is one dark theme set in
  Space Grotesk (headlines, figures) and Inter (text), the pairing that site
  uses. The theme lives in the colour tokens in `tailwind.config.ts` and the
  section tones in `components/ui/section.tsx`.
  The clips are in `public/hero/` (see "Hero videos" below). The Halftone Flow
  WebGL component from `heroic.txt` (`components/ui/halftone-flow.tsx`) is
  still used by the closing banner and Solutions visuals.
- **Opening quote** — the Ogilvy quote and portrait play on every page load
  and refresh (not once per session). Navigating away and back within the same
  load skips it.
- **Testimonials** — built to `testomonial.txt`. The circular plate
  arrangement, centre-active state, rotateY offsets, arrow and keyboard
  navigation, autoplay, Framer Motion transition and word-by-word blur reveal
  are all preserved; only the palette, typography and surroundings are ours.

---

## Two implementation decisions worth knowing

**The halftone runs on brand blue, not the reference's red/orange.**
`heroic.txt` specifies a dark-red-to-orange ramp; the master brief mandates
white / near-black / blue. The colour ramp is a `palette` prop —
`palette="ember"` is the original reference ramp, `palette="brand"` is the same
ramp on `#1677FF`. The site ships on `brand`. Nothing about the flow, the
halftone grid or the motion differs between them.

**Scroll reveals are geometry-based, not IntersectionObserver-based.**
See the long comment in `components/ui/use-reveal.ts`. Every reveal starts
hidden, so a trigger that fails to fire renders a blank page rather than a
missing animation — and IO has two failure modes that bite here: it is not
delivered at all in some embedded/in-app browsers, and its intersection rect is
clipped by ancestor `overflow`, which is exactly the shape of this site's
masked-line reveal. One shared rAF loop that drains to empty avoids both.

---

## Hero videos

Nine 6-second clips (about 900 KB in total) slide across the hero. They come
from Pexels, which licenses its videos for free commercial use without
attribution (credit is optional). Each was downloaded in a small rendition,
trimmed to its first 6 seconds, stripped of audio and re-encoded to a few
hundred KB; a poster frame sits beside each so a tile is never blank.

| Pexels video | File |
| --- | --- |
| social-media-icons-8940663 | `01-social-media-icons` |
| coffee-smartphone-laptop-lunch-4318554 | `02-coffee-smartphone-laptop` |
| a-man-sitting-on-a-couch-holding-a-cell-phone-17781721 | `03-man-on-couch-phone` |
| a-woman-video-recording-a-makeup-application-tutorial-8371258 | `04-makeup-tutorial-recording` |
| woman-setting-up-her-smartphone-and-ring-light-9384669 | `05-smartphone-ring-light` |
| a-man-doing-an-online-selling-6595465 | `06-online-selling` |
| a-man-explaining-on-his-vlog-6332572 | `07-vlog-explaining` |
| capturing-moments-with-professional-camera-setup-35285878 | `08-professional-camera-setup` |
| professional-video-shoot-with-child-in-santa-costume-29620281 | `09-professional-video-shoot` |

`woman-scrolling-social-media-10238038` was not used: Pexels served it behind
a bot check, which was not worked around.

**Adding or swapping a clip:** drop a short, compressed, audio-free video into
`public/hero/`. It is picked up automatically as a 16:9 tile. To give it its
true shape (portrait, square), add `{ "src", "poster", "w", "h" }` for it to
`public/hero/clips.json`. With the folder empty the hero falls back to
animated placeholder tiles. Videos play only while the hero is on screen, and
not at all with reduced motion on.

---

## Services, categories and industries

Three categories, **eight** numbered services. `content/services.ts` is the
single source: the homepage cards, the Solutions page, the contact form's
service options and the deep links between them all read from it, so copy,
numbering and order can't drift apart.

| Category | Services |
| --- | --- |
| 01 Content & Production | 01 End-to-End IP Development · 02 C&C Edits · 03 AI Video Production |
| 02 Growth & Advertising | 04 Social Media Growth · 05 Performance Marketing & Lead Generation · 06 Influencer & Creator Marketing |
| 03 Digital Experience & Communications | 07 Website Design & Development · 08 PR & Digital Communications |

Each service has two sets of words: `summary` + `highlights` (the short
version on the homepage cards, the list is what a card opens to) and
`tagline` + `description` + `capabilities` (the full version on the Solutions
page). Inbound growth is a capability of service 05, not a service of its own.

**Industries** (Manufacturing & Industrial, Deep Tech & AI, Solar & Renewable
Energy) are specialisations, not services: they live in `industries`, show on
the homepage and on the Solutions page, and are never numbered or counted.

- **Homepage**: Content & Production shows the three flagship services as tall
  visual cards (`FlagshipCard`); Growth & Digital shows the other five as
  quieter text cards (`CompactCard`). Each card links to its block on the
  Solutions page (`/solutions#<slug>`).
- **Solutions page**: hero + category menu, one chapter per category with each
  service in full (all capabilities listed in the open), the industries, and a
  closing CTA.
- **Cards**: hover (only on devices that can hover), or tap / click / Enter /
  Space to open. The capability list stays in the document when collapsed, so
  it is readable by screen readers and nothing is hover-only.
- **Photos**: each service carries its own `image` (and `imagePosition`, the
  crop point) in `content/services.ts`; the homepage cards and the Solutions
  page blocks both read it. The three Content & Production photos are in
  `public/services/`, industry photographs in `public/industries/`.
- Tailwind only emits classes it can read as whole strings: never build a
  class name with a template literal (`${x}:hover:...`) - write it out.

**Needs your attention before publishing**

- All service and industry copy comes from the client's implementation brief,
  not the approved PDF. Reconcile it with the content document.
- The industry photographs and the Social / Performance / Influencer / Website /
  PR photographs on the Solutions page are existing stock images. Replace them
  with commissioned photography when it exists (one `image` line each).

---

## Refinement pass (this session)

Typography, colour, navigation, footer and page-level polish across the
existing site — no rebuild, no new pages, no touched sections beyond what was
asked. The full list:

- **Raleway** replaces Karla as the body font (`--font-raleway`, `font-body`).
  Headings stay on Montserrat, unchanged.
- **Corn = light blue (`#4FADFF`), Cheese = dark blue (`#0B3D91`)** — new
  `corn`/`cheese` Tailwind tokens, separate from `brand` (`#1677FF`), which
  stays the one general accent colour used everywhere else. Applied to: the
  Corn/Cheese headings on Who We Are (bold + underlined), "consumer" on What
  We Do, "Data"/"Matters"/"Strategy" on Our Process, the Testimonials headline,
  and the "Talk to us" accent on Solutions' closing CTA.
- **Navigation is italic + bold** — Montserrat's real italic face is loaded
  (`style: ["normal", "italic"]`), not a browser-synthesised oblique.
- **The header's Contact Now button is a pill** (`rounded-full`, desktop +
  mobile). Every other glass button on the site keeps its original
  `rounded-[10px]` — this was scoped to the one persistent chrome button, not
  every CTA that happens to point at `/contact`.
- **Solutions page**: each of the six titles turns brand blue on hovering its
  section (`group-hover/solution:text-brand`); each solution now has a visual
  icon.
- **Faded right-hand motifs** on What We Do (consumer/behaviour) and Who We
  Are (strategy/evidence) — see the substitution note below.
- **Footer**: soft grey ground (`#F0F1F3`), phone/mail/WhatsApp/map-pin icons,
  tagline shortened to "A data plus advertising", Studio now appears exactly
  once (moved out of the "Get in touch" list into its own labelled line).
- **Work page**: headline is one sentence with no forced line break (wraps
  naturally instead); "Want to be the next name here?" roughly doubled in size.
- Checked and confirmed already satisfied, no change needed: the contact
  form's service list already only has the six approved solutions (no "Other").

### A substitution worth flagging: no photography

Section 7 of the brief asks for "premium editorial photography" per solution,
plus faded lifestyle imagery on What We Do and Who We Are. This build has no
licensed photography to draw from, and pulling images from the open web for a
client's commercial site isn't something this build does (licensing risk, and
it's exactly the kind of untrusted-source download this setup avoids). Instead,
every image on the site is an **original SVG illustration** — hand-drawn line
art in `components/ui/motifs.tsx`, one accent colour, one stroke weight, so the
six solution icons and the two page motifs read as one curated system rather
than six unrelated photos. If real photography becomes available, each spot is
a single, clearly-marked swap: `SOLUTION_ICON` in `app/solutions/page.tsx`, and
the `visual` prop passed to `PageHero` on What We Do / Who We Are.

---

## Verification

Verified in real Chrome (headless, 1440×900 and 390×844):

- All six pages render with no console or page errors.
- No masked line is left stuck hidden on any page, desktop or mobile.
- Opening screen shows the Ogilvy quote, releases on hold/scroll/click, and
  plays once per session.
- Testimonial arrows advance the active entry.
- Contact form blocks empty submits with per-field errors, and a valid submit
  composes `mailto:hello@cornandcheese.com` with every field and the selected
  services in the body.
- WhatsApp button resolves to `https://wa.me/919322559284`.
- Mobile menu opens with all four nav items.
- (This session) `npm run typecheck`, `npm run lint` and `npm run build` all
  pass clean; all nine routes prerender with no console/page errors.
- (This session) Solutions heading colour confirmed with a real Chrome mouse
  hover (not just the class list): ink at rest, `rgb(22, 118, 254)` ≈
  `#1677FF` while hovered.
- (This session) Corn/Cheese, consumer, Data/Matters/Strategy and the
  Testimonials headline all confirmed at their exact target colours via
  computed styles, not just visual inspection.
- (This session) Footer confirmed: grey background, 4 icons, single Studio
  mention, exact tagline text.
- (This session) Contact form re-submitted end to end after the surrounding
  changes — still composes the same `mailto:` correctly; service list
  unchanged (six approved options, no "Other").

The contact form needs no backend: it hands a formatted message to the
visitor's mail client, addressed to the official address, so no third party
receives enquiries. To move to a server endpoint, replace the body of
`handleSubmit` in `components/sections/contact-form.tsx` with a POST — the
field set and validation stay as they are.
