# Internet Marketing Pivot — Phase 1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reposition the Lucid Web Studios site from "Escondido Web Development" to a search-first internet marketing studio for North County San Diego, adopt the spec package names (Launchpad + Local Starter / Growth / Market Leader), and hide retainer prices until the final pricing pass — making the new model sellable immediately.

**Architecture:** Copy/positioning/IA changes on an existing Next.js 16 App Router + Mantine marketing site. No new pages or infrastructure in Phase 1 — the Launch→retainer package model already exists in `src/lib/seo-pricing.ts` (single source of truth) and is rendered by the `/pricing` page, `/services` page, `/free` page, and the `SeoPackages` component. Work is: rewrite metadata + hero + homepage/services/nav ordering, rename package tiers in the single source, and neutralize retainer prices.

**Tech Stack:** Next.js 16 (App Router), React 19, Mantine 8, framer-motion, TypeScript, Sanity (untouched in Phase 1).

## Global Constraints

- **No test framework exists.** Verify every task with `npm run build` (objective gate — catches TypeScript/import errors) and a described visual check via `npm run dev`. Do NOT add a test framework.
- **Company name is unchanged:** "Lucid Web Studios".
- **Preserve the "Lucid = clarity" brand equity** in all rewritten copy.
- **Single source of truth for packages is `src/lib/seo-pricing.ts`.** Never hardcode tier names or prices in consuming components — edit the source.
- **Hide retainer prices until the final pass.** Retainer/one-time package prices must not show numbers after Phase 1. Show "Custom quote" / "Get a quote" instead. This is temporary; a FINAL-STEP task (outside Phase 1) restores real figures.
- **Out of scope for the price hold:** the `/free` page report-request wizard's add-on prices ($10–$50) — that is a separate product, leave it untouched.
- **Adopted tier names (from the approved spec):** one-time `SEO Foundation Fix` → **Launchpad**; retainers `Maintain` → **Local Starter**, `Grow` → **Growth**, `Dominate` → **Market Leader**. Keep the existing `id` values (`seo-fix`, `maintain`, `grow`, `dominate`) unchanged to avoid breaking references — only display `name` changes.
- **Hero headline (approved):** "We solve the digital puzzle for your new business" with subline "SEO & internet marketing for North County San Diego."
- Branch: `feat/internet-marketing-pivot` (already checked out).

---

## File Structure

Files created/modified in Phase 1:

- `src/app/layout.tsx` — root metadata (title/description/keywords). MODIFY.
- `src/components/Hero.tsx` — badge, H1, subline, trust badges. MODIFY.
- `src/app/page.tsx` — homepage section order (add `SeoPackages` teaser). MODIFY.
- `src/components/Services.tsx` — reorder + reframe the services array, SEO-first. MODIFY.
- `src/components/Navigation.tsx` — reorder service sub-links (SEO first), relabel `PRICING` → `PACKAGES`. MODIFY.
- `src/lib/seo-pricing.ts` — rename tiers to spec names; neutralize prices. MODIFY.
- `src/components/SeoPackages.tsx` — render neutralized price fields cleanly (hide bundle % math). MODIFY.
- `src/app/pricing/page.tsx` + `src/app/pricing/layout.tsx` — reframe as "Packages", neutralize the SEO retainer price display and FAQ price mention. MODIFY.
- `src/app/services/page.tsx` — neutralize the SEO retainer card `startingPrice`/`priceLabel` and the FAQ price answer. MODIFY.

---

### Task 1: Reposition global metadata

**Files:**
- Modify: `src/app/layout.tsx:18-36`

**Interfaces:**
- Consumes: nothing.
- Produces: the site-wide default `<title>` template and description that all pages inherit.

- [ ] **Step 1: Rewrite the root metadata block**

In `src/app/layout.tsx`, replace the `title.default`, `description`, and `keywords` inside the existing `export const metadata` object:

```tsx
export const metadata: Metadata = {
  metadataBase: new URL('https://www.lucidweb.studio'),
  title: {
    default: 'North County San Diego SEO & Internet Marketing | Lucid Web Studios',
    template: '%s | Lucid Web Studios',
  },
  description:
    'Lucid Web Studios helps North County San Diego businesses get found on Google and turn searches into customers — local SEO, content, link building, PPC, and the website foundation to grow on.',
  keywords: [
    'local SEO',
    'SEO services',
    'Google Business Profile',
    'internet marketing',
    'North County San Diego SEO',
    'content marketing',
    'PPC',
    'web design',
  ],
  alternates: {
    canonical: '/',
  },
};
```

- [ ] **Step 2: Build to verify no type/import errors**

Run: `npm run build`
Expected: build completes successfully (exit 0), no TypeScript errors.

- [ ] **Step 3: Visual check**

Run: `npm run dev`, open `http://localhost:3000`, view the browser tab title and page source `<title>`.
Expected: tab title reads "North County San Diego SEO & Internet Marketing | Lucid Web Studios".

- [ ] **Step 4: Commit**

```bash
git add src/app/layout.tsx
git commit -m "feat: reposition global metadata to North County SEO/internet marketing"
```

---

### Task 2: Reposition the hero

**Files:**
- Modify: `src/components/Hero.tsx:64-69` (trust badges), `src/components/Hero.tsx:117-168` (badge, title, subline)

**Interfaces:**
- Consumes: nothing.
- Produces: the above-the-fold hero copy. No exported symbols change.

- [ ] **Step 1: Update the eyebrow badge text**

In `src/components/Hero.tsx`, replace the badge text (currently `Your reliable digital partner`, ~line 131):

```tsx
                  SEO & Internet Marketing · North County San Diego
```

- [ ] **Step 2: Rewrite the H1 title**

Replace the `<Title order={1}>` inner content (currently `Escondido <Text ...>Web Development</Text>`, ~lines 145-152) with:

```tsx
                  We solve the{' '}
                  <Text
                    component="span"
                    inherit
                    className="metallic-text"
                  >
                    digital puzzle
                  </Text>{' '}
                  for your new business
```

- [ ] **Step 3: Rewrite the subline**

Replace the descriptive `<Text>` (currently "From new digital projects to process optimization...", ~lines 163-166) with:

```tsx
                  SEO & internet marketing for North County San Diego. We get new
                  businesses found on Google — building your site and Google
                  Business Profile foundation, then growing it with local SEO,
                  content, and ads.
```

- [ ] **Step 4: Update trust badges to marketing signals**

Replace the `trustBadges` array (lines 64-69). Keep the same icon imports already in the file:

```tsx
const trustBadges = [
  { icon: IconMapPin, label: 'North County San Diego' },
  { icon: IconCurrencyDollar, label: 'Transparent Pricing' },
  { icon: IconCalendarCheck, label: '10+ Years Experience' },
  { icon: IconCode, label: 'Websites Built to Rank' },
];
```

- [ ] **Step 5: Build to verify**

Run: `npm run build`
Expected: build completes successfully, no errors (all four icons — `IconMapPin`, `IconCurrencyDollar`, `IconCalendarCheck`, `IconCode` — are already imported in this file).

- [ ] **Step 6: Visual check**

Run: `npm run dev`, open `http://localhost:3000`.
Expected: hero reads "We solve the digital puzzle for your new business", new subline and badge, and the four trust badges render without a missing-icon error.

- [ ] **Step 7: Commit**

```bash
git add src/components/Hero.tsx
git commit -m "feat: reposition hero around new-business SEO/internet marketing"
```

---

### Task 3: Reorder + reframe the Services section

**Files:**
- Modify: `src/components/Services.tsx:23-64` (the `services` array)

**Interfaces:**
- Consumes: nothing.
- Produces: the homepage Services grid content. The array shape stays `{ icon, title, subtitle, description, techs }` — do not change the shape, only order and content.

- [ ] **Step 1: Verify the icons you need are imported**

Run: `grep -n "IconSearch\|IconMapPin\|IconChartBar\|IconWorld\|IconDeviceMobile\|IconSettings" src/components/Services.tsx`
Expected: note which of these are already imported. `IconSearch` and `IconMapPin` may NOT be imported yet — if a grep line is missing, add it to the existing `@tabler/icons-react` import at the top of the file in the next step.

- [ ] **Step 2: Ensure required icons are imported**

In the `@tabler/icons-react` import block at the top of `src/components/Services.tsx`, make sure `IconMapPin`, `IconSearch`, `IconChartBar`, `IconWorld`, `IconDeviceMobile`, and `IconSettings` are all present. Add any missing ones to the import list.

- [ ] **Step 3: Replace the `services` array (SEO-first order)**

Replace lines 23-64 (`const services = [ ... ];`) with:

```tsx
const services = [
  {
    icon: IconMapPin,
    title: 'Local SEO & Google Business Profile',
    subtitle: 'GET FOUND',
    description:
      'We put your business on the map — Google Business Profile optimization, local citations, reviews, and "near me" rankings across North County San Diego.',
    techs: ['GBP', 'CITATIONS', 'REVIEWS', 'MAPS'],
  },
  {
    icon: IconSearch,
    title: 'SEO & Content',
    subtitle: 'RANK & GROW',
    description:
      'Search-intent keyword strategy, on-page optimization, and content that ranks — turning organic search into a steady stream of qualified leads.',
    techs: ['KEYWORD RESEARCH', 'ON-PAGE', 'CONTENT', 'TECHNICAL SEO'],
  },
  {
    icon: IconChartBar,
    title: 'Link Building & PPC',
    subtitle: 'AUTHORITY & ADS',
    description:
      'Grow domain authority with citations and link building, and drive immediate leads with managed Google Ads while your SEO compounds.',
    techs: ['LINK BUILDING', 'GOOGLE ADS', 'DOMAIN AUTHORITY'],
  },
  {
    icon: IconWorld,
    title: 'Website Foundation',
    subtitle: 'BUILD & SUPPORT',
    description:
      'Fast, modern, SEO-ready websites that give your marketing a foundation to grow on — plus ongoing support to keep it converting.',
    techs: ['NEXTJS', 'SEO-READY', 'MOBILE-FIRST'],
  },
  {
    icon: IconDeviceMobile,
    title: 'Mobile Apps',
    subtitle: 'BUILD & SUPPORT',
    description:
      'When your business needs more than a website, we build modern mobile applications that enhance the customer experience.',
    techs: ['IOS', 'ANDROID', 'REACT NATIVE'],
  },
];
```

- [ ] **Step 4: Build to verify**

Run: `npm run build`
Expected: build completes successfully, no missing-icon or type errors.

- [ ] **Step 5: Visual check**

Run: `npm run dev`, open `http://localhost:3000`, scroll to the Services section.
Expected: the first card is "Local SEO & Google Business Profile"; web/mobile appear last; all icons render.

- [ ] **Step 6: Commit**

```bash
git add src/components/Services.tsx
git commit -m "feat: reorder services SEO-first, demote web/mobile"
```

---

### Task 4: Add the Packages teaser to the homepage & confirm order

**Files:**
- Modify: `src/app/page.tsx`

**Interfaces:**
- Consumes: the `SeoPackages` component (`src/components/SeoPackages.tsx`, exported from `src/components/index.ts` as `SeoPackages`).
- Produces: the homepage section order.

- [ ] **Step 1: Add a lazy import for `SeoPackages`**

In `src/app/page.tsx`, alongside the other `dynamic(() => import(...))` declarations near the top, add:

```tsx
const SeoPackages = dynamic(() => import('@/components/SeoPackages').then(m => m.SeoPackages), { ssr: true });
```

- [ ] **Step 2: Insert `<SeoPackages />` into the homepage flow**

In the returned `<main>`, place `<SeoPackages />` between `<Services />` and `<Testimonials />` so the order becomes: `Hero → FeaturedWork → Services → SeoPackages → ToolStack → Testimonials → About → CTA`:

```tsx
        <Hero />
        <FeaturedWork />
        <Services />
        <SeoPackages />
        <ToolStack />
        <Testimonials />
        <About />
        <CTA />
```

- [ ] **Step 3: Build to verify**

Run: `npm run build`
Expected: build completes successfully.

- [ ] **Step 4: Visual check**

Run: `npm run dev`, open `http://localhost:3000`, scroll past Services.
Expected: the SEO packages section renders on the homepage after Services and before Testimonials.

- [ ] **Step 5: Commit**

```bash
git add src/app/page.tsx
git commit -m "feat: surface SEO packages teaser on homepage"
```

---

### Task 5: Reorder + relabel the navigation

**Files:**
- Modify: `src/components/Navigation.tsx:23-36` (`serviceSubLinks` and `navLinks`)

**Interfaces:**
- Consumes: the existing service route paths (unchanged in Phase 1).
- Produces: the desktop + mobile nav link order and labels.

- [ ] **Step 1: Reorder `serviceSubLinks` (SEO first)**

Replace the `serviceSubLinks` array (lines 23-30) — keep the same `href`/`icon` pairs, reorder so SEO leads and web/mobile trail:

```tsx
const serviceSubLinks = [
  { label: 'Local SEO', href: '/services/local-seo', icon: IconMapPin },
  { label: 'SEO Services', href: '/services/seo-services', icon: IconSearch },
  { label: 'Conversion Optimization', href: '/services/conversion-optimization', icon: IconChartBar },
  { label: 'Web Development', href: '/services/web-development', icon: IconCode },
  { label: 'E-Commerce', href: '/services/ecommerce', icon: IconShoppingCart },
  { label: 'Mobile Apps', href: '/services/mobile-apps', icon: IconDeviceMobile },
];
```

- [ ] **Step 2: Relabel `PRICING` → `PACKAGES` in `navLinks`**

Replace the `navLinks` array (lines 32-36) — keep the `/pricing` href, change the label only:

```tsx
const navLinks = [
  { label: 'SERVICES', href: '/services', hasDropdown: true },
  { label: 'CASE STUDIES', href: '/case-studies' },
  { label: 'PACKAGES', href: '/pricing' },
  { label: 'ABOUT', href: '/about' },
];
```

- [ ] **Step 3: Build to verify**

Run: `npm run build`
Expected: build completes successfully (all icons already imported in Navigation.tsx).

- [ ] **Step 4: Visual check**

Run: `npm run dev`, open `http://localhost:3000`, hover the SERVICES dropdown and read the top nav.
Expected: dropdown lists Local SEO / SEO Services first; the top-nav item reads "PACKAGES" and links to `/pricing`.

- [ ] **Step 5: Commit**

```bash
git add src/components/Navigation.tsx
git commit -m "feat: SEO-first nav order, relabel Pricing to Packages"
```

---

### Task 6: Adopt spec package names in the single source of truth

**Files:**
- Modify: `src/lib/seo-pricing.ts:29-97`

**Interfaces:**
- Consumes: nothing.
- Produces: the `name` fields on `seoOneTimeFix` and each entry of `seoRetainerTiers`. `id` values are UNCHANGED (`seo-fix`, `maintain`, `grow`, `dominate`) so all consumers that key on `id` keep working.

- [ ] **Step 1: Rename the one-time package**

In `src/lib/seo-pricing.ts`, change `seoOneTimeFix.name` (line 31) from `'SEO Foundation Fix'` to:

```ts
  name: 'Launchpad',
```

- [ ] **Step 2: Rename the three retainer tiers**

Change the `name` field on each `seoRetainerTiers` entry, leaving `id` untouched:
- entry with `id: 'maintain'` → `name: 'Local Starter'`
- entry with `id: 'grow'` → `name: 'Growth'`
- entry with `id: 'dominate'` → `name: 'Market Leader'`

- [ ] **Step 3: Build to verify**

Run: `npm run build`
Expected: build completes successfully.

- [ ] **Step 4: Visual check**

Run: `npm run dev`, open `http://localhost:3000/pricing` and `http://localhost:3000/free`.
Expected: package/tier names now read Launchpad, Local Starter, Growth, Market Leader everywhere (pricing page, SeoPackages section, and the free page's tier dropdown).

- [ ] **Step 5: Commit**

```bash
git add src/lib/seo-pricing.ts
git commit -m "feat: adopt Launchpad + Local Starter/Growth/Market Leader tier names"
```

---

### Task 7: Hide retainer prices until the final pass

**Files:**
- Modify: `src/lib/seo-pricing.ts:29-111` (price/cadence/bundle fields)
- Modify: `src/components/SeoPackages.tsx` (bundle % display, if it renders a discount badge)
- Modify: `src/app/services/page.tsx:78-135` (SEO retainer card `startingPrice`/`priceLabel`) and `:260` (FAQ price answer)
- Modify: `src/app/free/page.tsx:683` (retainer dropdown label with hardcoded `/mo`)

**Interfaces:**
- Consumes: `seoStartingPrice` (string), `seoRetainerTiers[].price`/`.cadence`, `seoBundleOffer` from `src/lib/seo-pricing.ts`.
- Produces: neutralized price display strings so no retainer numbers render. Keep the exported symbol names and types identical (all still `string`) so consumers compile unchanged.

- [ ] **Step 1: Record the real figures before hiding them**

At the top of `src/lib/seo-pricing.ts`, add a comment block preserving the numbers for the FINAL-STEP restore (so they are not lost):

```ts
/**
 * FINAL-STEP TODO (restore before launch): retainer prices are hidden during
 * the Phase 1 repositioning. Original figures to restore:
 *   Local Starter — $500/mo (priceValue 500)
 *   Growth        — $850/mo (priceValue 850)
 *   Market Leader — $1,200/mo (priceValue 1200)
 *   seoStartingPrice — '500'
 *   seoBundleOffer — '30% off' the one-time fix with a 6-month Growth+ commitment
 */
```

- [ ] **Step 2: Neutralize the retainer tier prices**

For each entry in `seoRetainerTiers`, set `price: 'Get a quote'`, `cadence: ''`, and remove the `priceValue` field. (The one-time `seoOneTimeFix` already reads `price: 'Custom quote'` / `cadence: 'scoped per site'` — leave it as-is; it shows no number.)

- [ ] **Step 3: Neutralize the starting-price teaser and bundle offer**

Change `seoStartingPrice` (line 111) to:

```ts
export const seoStartingPrice = 'a custom quote';
```

And change `seoBundleOffer` so it carries no percentage/number:

```ts
export const seoBundleOffer = {
  label: 'Bundle & save',
  headline: 'Bundle your Launchpad with a retainer and save',
  description:
    'Pair your one-time Launchpad foundation with a 6-month commitment to Growth or higher and save on the upfront cost. Ask us for a bundled quote.',
};
```

- [ ] **Step 4: Fix any consumer that assumed a `$`/number**

Run: `grep -rn "seoStartingPrice\|seoBundleOffer\|priceValue\|starting at \$\|30%" src`
For each hit, confirm the surrounding copy still reads correctly with the neutralized values. In `src/app/services/page.tsx`, the SEO retainer service card uses `startingPrice: seoStartingPrice` with `priceLabel: '/month'` (lines ~111-112 and ~134-135) — remove the `priceLabel: '/month'` from those two SEO entries so it doesn't render "a custom quote/month". In `SeoPackages.tsx`, if a discount/percent badge renders `seoBundleOffer.label`, confirm "Bundle & save" displays cleanly (no leftover "%").

- [ ] **Step 5: Neutralize the hardcoded FAQ price answer**

In `src/app/services/page.tsx` (~line 260), replace the answer that mentions "$500/month" and "$150/hr" with a version that carries no numbers:

```tsx
    answer: 'Minor tweaks in the first 30 days are included. After that, we offer monthly retainer packages for ongoing SEO, content, and updates, or one-off changes on request. Many clients also manage their own content through the CMS we set up. Ask us for a quote.',
```

- [ ] **Step 6: Fix the `/free` retainer dropdown label**

The `/free` page renders the retainer tiers too (it maps `seoRetainerTiers`). At `src/app/free/page.tsx:683`, the dropdown label hardcodes `/mo`, which would render "Growth — Get a quote/mo". Change:

```tsx
                  ...seoTiers.map((tier) => ({ value: tier.id, label: `${tier.name} — ${tier.price}` })),
```

(The tier cards at ~line 1332 render `{tier.price}` with no adjacent `/mo`, so they need no change. Leave the report add-on prices `$10`–`$50` on this page untouched — separate product.)

- [ ] **Step 7: Build to verify**

Run: `npm run build`
Expected: build completes successfully (all symbols keep their `string`/object types).

- [ ] **Step 8: Visual check — confirm no retainer numbers remain**

Run: `npm run dev`, then check `http://localhost:3000/pricing`, `http://localhost:3000/services`, `http://localhost:3000`, the SEO packages section, and `http://localhost:3000/free` (open the tier dropdown).
Expected: no `$500` / `$850` / `$1,200` / `$150` / "30%" anywhere in the retainer packages; tiers show "Get a quote"; the `/free` dropdown reads "Growth — Get a quote" (no trailing "/mo"). (The `/free` report add-on prices $10–$50 are intentionally still present — that is a separate product.)

- [ ] **Step 9: Commit**

```bash
git add src/lib/seo-pricing.ts src/components/SeoPackages.tsx src/app/services/page.tsx src/app/free/page.tsx
git commit -m "feat: hide retainer prices until final pricing pass"
```

---

### Task 8: Reframe the pricing page as "Packages"

**Files:**
- Modify: `src/app/pricing/layout.tsx` (page metadata)
- Modify: `src/app/pricing/page.tsx` (page heading + intro copy)

**Interfaces:**
- Consumes: nothing new.
- Produces: the `/pricing` route's metadata title and on-page headline.

- [ ] **Step 1: Inspect the current pricing metadata and hero copy**

Run: `sed -n '1,40p' src/app/pricing/layout.tsx` and `grep -n "<Title\|Pricing\|pricing\|Badge\|order={1}\|our pricing\|transparent" src/app/pricing/page.tsx`
Expected: locate the metadata `title`/`description` in the layout and the top `<Title>`/intro `<Text>` in the page.

- [ ] **Step 2: Update the pricing page metadata**

In `src/app/pricing/layout.tsx`, set the metadata `title` and `description` to reflect Packages/positioning (keep the existing `Metadata` structure and any canonical/alternates already present):

```tsx
  title: 'Packages',
  description:
    'Simple packages for North County San Diego businesses — start with a Launchpad foundation, then grow with a monthly Local Starter, Growth, or Market Leader SEO & marketing retainer.',
```

(The root template appends " | Lucid Web Studios" automatically.)

- [ ] **Step 3: Reframe the on-page headline + intro**

In `src/app/pricing/page.tsx`, update the main `<Title order={1}>` and its intro `<Text>` (found in Step 1) to the Launch→retainer narrative. Use copy equivalent to:

- Title: `Packages built to get you found`
- Intro: `Start with a Launchpad foundation — your website and Google Business Profile, set up to rank. Then grow with a monthly retainer sized to your goals. Every engagement is scoped to your business, so reach out for a quote.`

Preserve the surrounding Mantine markup/props; only change the text content of the title and intro nodes.

- [ ] **Step 4: Build to verify**

Run: `npm run build`
Expected: build completes successfully.

- [ ] **Step 5: Visual check**

Run: `npm run dev`, open `http://localhost:3000/pricing`; check the browser tab title and page heading.
Expected: tab title "Packages | Lucid Web Studios"; headline reads "Packages built to get you found"; intro references Launchpad + retainer; no price numbers.

- [ ] **Step 6: Commit**

```bash
git add src/app/pricing/layout.tsx src/app/pricing/page.tsx
git commit -m "feat: reframe pricing page as Packages with Launch->retainer narrative"
```

---

## Phase 1 Definition of Done

- `npm run build` passes.
- Homepage, metadata, hero, services, and nav all read as a North County San Diego SEO / internet marketing studio; web/mobile are present but demoted.
- Packages use the names Launchpad + Local Starter / Growth / Market Leader everywhere (via `seo-pricing.ts`).
- No retainer price numbers appear anywhere; tiers show "Get a quote"; a FINAL-STEP comment in `seo-pricing.ts` records the figures to restore.
- The `/free` report-wizard add-on prices are untouched.

## Deferred to Phase 2 (not in this plan)

- Sanity-managed blog (schemas, queries, `/blog` routes, `@portabletext/react`).
- Reframing Case Studies → "Results" (nav label + page) around measurable outcomes.
- North County location pages via `[locationSlug]`; dedicated Content Marketing / PPC service pages.

## Final step (after Phase 2)

- Restore/confirm real pricing figures on the Packages surfaces per the FINAL-STEP comment in `seo-pricing.ts`.
