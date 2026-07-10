# Design: Pivot Lucid Web Studios to a Search-First Internet Marketing Studio

**Date:** 2026-07-10
**Status:** Approved (pricing figures deferred to final step)
**Topic:** Reposition Lucid Web Studios from a web design/development shop to an SEO-led internet marketing service for North County San Diego, add productized packages, and add a Sanity-managed blog.

## Summary

Lucid Web Studios currently positions as "Escondido Web Development" — a dev/mobile-app-centric shop with SEO listed as one service among several. This pivot repositions the brand as a **search-first internet marketing studio** for North County San Diego, leading with new businesses. Web design/development remains, but is reframed as the *foundation* rather than the headline. The business model shifts from one-time project revenue toward **one-time Launch/Foundation → recurring monthly retainer**.

The website itself becomes the flagship proof of the service being sold: a marketing company whose own site ranks and publishes content. A Sanity-managed blog is added as the content/proof engine.

The work is **phased**: Phase 1 repositions and makes the new model sellable within days; Phase 2 builds the credibility/proof engine (blog, reframed results, location pages).

The name **Lucid Web Studios stays**, and the "Lucid = clarity" brand equity is preserved.

## Goals

- Reposition the brand and site messaging around SEO / internet marketing for North County San Diego.
- Define productized packages: one-time Launch/Foundation on-ramp → tiered monthly retainer.
- Keep web design/dev as the launch foundation + ongoing maintenance, not the headline.
- Add a Sanity-managed blog to serve as the content marketing / SEO proof engine.
- Preserve existing SEO scaffolding and search equity (`[locationSlug]`, `service-areas`, `local-seo`, `seo-services`).

## Non-Goals

- Rebranding / renaming the company.
- Setting pricing figures in this pass (deferred to the final step; pages ship structure-only until then).
- Unrelated refactoring of the existing codebase.

## Target Customer

Lead with **new local North County San Diego businesses** (0–2 years) that need to get found — establishing a site + Google Business Profile + local SEO from scratch. Serve a **mix** (established local service pros, brick-and-mortar/retail) with upsell paths, but design flagship packages and messaging around new businesses first.

## Services In Scope (retainer)

Search intent / SEO is the core:

- **Local SEO + Google Business Profile** — GBP optimization, local citations / NAP consistency, maps ranking, review generation.
- **Organic / on-page SEO + content** — keyword & search-intent strategy, on-page optimization, blog/landing-page content, technical SEO.
- **Off-page brand building** — citations and link building to grow domain authority.
- **PPC / paid ads** — managed Google Ads / paid search, offered as top-tier inclusion + à-la-carte add-on.
- **Web design + dev** — kept as the launch/foundation offering and ongoing site maintenance.

---

## Section 1 — Positioning & Messaging

**From:** `Escondido Web Development | Lucid Web Studios` (dev shop)
**To:** a search-first internet marketing studio for North County San Diego.

- **Positioning statement:** *Lucid Web Studios helps North County San Diego businesses — especially new ones — get found on Google and turn searches into customers. We build the foundation (website + Google Business Profile) and grow it with ongoing SEO, content, and ads.*
- **Preserve the "Lucid = clarity" brand equity.** Hero direction: *"We solve the digital puzzle for your new business"* with subline *"SEO & internet marketing for North County San Diego."* The puzzle→clarity metaphor ties back to the Lucid brand and speaks directly to the new-business focus.
- **Metadata shift:** default title → `North County San Diego SEO & Internet Marketing | Lucid Web Studios`; description rewritten to lead with getting found on Google; keywords reordered to lead with local SEO, SEO services, Google Business Profile, content marketing, PPC.
- Web design/dev copy reframed as *"the foundation we build on."*

**Files touched:** `src/app/layout.tsx` (metadata), `src/components/Hero.tsx` (headline/subline/badges).

## Section 2 — Service Packages (Launch → Retainer)

**Launch / Foundation (one-time) — "Launchpad":** foundation website + Google Business Profile setup + on-page SEO baseline + core citations + conversion tracking. De-risks the build and is the on-ramp to the retainer.

**Monthly retainer tiers:**

| Tier | For | Core of what's included |
|------|-----|-------------------------|
| **Local Starter** | New businesses getting on the map | GBP management, citations / NAP, review generation, on-page upkeep, monthly reporting |
| **Growth** | Businesses ready to rank & publish | Starter + keyword-targeted content, on-page expansion, link building, more service/location pages |
| **Market Leader** | Businesses that want to dominate | Growth + aggressive link building / domain authority, PPC / Google Ads management, CRO |

- PPC offered as a **Market Leader inclusion + à-la-carte add-on** (ad spend billed separately).
- **Pricing:** deferred. Packages page ships with tier structure and "what's included" but **no figures** until the final step.

**Deliverable:** a Packages page. Reuse / extend the existing `src/app/pricing` route rather than creating a parallel route.

## Section 3 — Site Information Architecture

- **Nav reorder (SEO-led):** Home · Services · **Packages** · Results (reframed Case Studies) · **Blog** · About · Contact.
- **Homepage reorder** (`src/app/page.tsx` / components): Hero (SEO/results lead) → Proof/Results → Services (**Local SEO & SEO first**, web dev last) → Packages teaser → Testimonials → **Blog teaser** → About → CTA.
- **Services:** reorder `src/components/Services.tsx` and `src/app/services` to lead with `local-seo` + `seo-services`; demote `web-development`. Phase 2 may add **Content Marketing** and **PPC / Google Ads** pages, or fold them into `seo-services` to stay lean (YAGNI).
- **Location pages:** leverage existing `[locationSlug]` + `service-areas` scaffolding for North County location pages in Phase 2.

## Section 4 — Blog (Sanity-Managed)

Mirrors the existing `caseStudy` pattern (schema → queries in `src/lib/sanity.ts` → route pages). Additive, not new infrastructure.

**New Sanity schemas** (in `sanity/schemas/`, registered in `sanity/schemas/index.ts`):

- `post` — title, slug, excerpt, mainImage (with alt), **Portable Text body**, author reference, categories, `publishedAt`, SEO fields (meta title/description), `featured`.
- `author` — name, photo, bio, role.
- `category` — title, slug, description.

**Rendering:** add `@portabletext/react` + a Portable Text serializer component for the rich-text body (case studies use plain-text fields today, so this is the one net-new dependency).

**Queries & types:** add to `src/lib/sanity.ts` — `getAllPosts`, `getPostBySlug`, `getPostsByCategory`, plus `SanityPost` / `SanityAuthor` / `SanityCategory` interfaces, following the existing case-study conventions.

**Routes:**

- `src/app/blog/page.tsx` — post list with category filtering.
- `src/app/blog/[slug]/page.tsx` — `generateStaticParams`, `generateMetadata`, and **`BlogPosting` JSON-LD** structured data.
- `src/app/blog/layout.tsx` — metadata + canonical.

**SEO plumbing:** blog posts added to the sitemap; canonical URLs; homepage blog teaser component. This is the "proof we can rank" engine.

## Section 5 — Phasing

**Phase 1 — Reposition & sell (ship in days):**
Positioning/metadata rewrite, hero + homepage copy/order, Packages page (structure, no prices), services reordering, demote web-dev. *Outcome: the new model is sellable immediately.*

**Phase 2 — Proof engine:**
Sanity blog end-to-end, Results / case-study reframe toward measurable outcomes, North County location pages via `[locationSlug]`, new service pages (Content, PPC) or consolidation, internal linking.

**Final step (after both phases):** add pricing figures to the Packages page.

## Existing Assets To Build On

- `src/app/[locationSlug]/page.tsx`, `src/app/service-areas/` — location/local-SEO scaffolding.
- `src/app/services/local-seo/`, `src/app/services/seo-services/` — existing SEO service pages to elevate.
- `sanity/schemas/caseStudy.ts`, `src/lib/sanity.ts`, `/studio` route — the pattern the blog mirrors.
- `src/app/pricing/` — reuse/extend for the Packages page.
- `src/lib/local-seo/content/`, `src/lib/seo-pricing.ts` — existing local-SEO/pricing content libraries.

## Open Items

- **Pricing figures** — to be provided by owner and added to the Packages page in the final step.
- Whether to add dedicated **Content Marketing** and **PPC** service pages in Phase 2, or fold them into `seo-services` (decide during Phase 2 based on content volume).
