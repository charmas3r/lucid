# Sanity-Managed Blog (Phase 2 — Proof Engine) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a Sanity-managed blog to lucidweb.studio — new `post`/`author`/`category` schemas, a Portable Text renderer, `/blog` and `/blog/[slug]` routes with SEO metadata + `BlogPosting` JSON-LD, a homepage teaser, nav link, and sitemap inclusion — so the site publishes content and becomes the "proof we can rank" engine for the SEO-led positioning.

**Architecture:** Mirror the existing case-study pattern exactly. Content lives in Sanity (Studio already mounted at `/studio`, project `s6b35i15`, dataset `production`). Data access is centralized in `src/lib/sanity.ts` (GROQ query strings + typed `getX` async functions using the existing `sanityClient`). Route pages are **server components** that fetch by slug/list with `export const revalidate = 60`, call `notFound()` on missing content, and hand data to a colocated **client presentational component**. Sanity images render via `next/image` + `urlFor()` (the `cdn.sanity.io` remote pattern is already configured in `next.config.ts`). The one net-new dependency is `@portabletext/react` for the rich-text body (case studies use plain-text fields, so nothing renders Portable Text yet).

**Tech Stack:** Next.js 16 (App Router, server components), React 19, Mantine 8, Sanity v5 (`next-sanity`, `@sanity/client`, `@sanity/image-url`), `@portabletext/react` (new), TypeScript.

## Global Constraints

- **No test framework exists.** Verify every task with `npm run build` (objective gate — TypeScript, imports, and Sanity schema validity all compile through it) and `npm run lint`. Do NOT add a test framework.
- **Mirror the case-study pattern** already in the repo — do not invent a new data-access or routing style:
  - Schemas in `sanity/schemas/*.ts` using `defineType`/`defineField`, registered in `sanity/schemas/index.ts`.
  - Query strings + typed `getX()` functions in `src/lib/sanity.ts`, reusing the existing `sanityClient` and `urlFor` (do NOT create a second client).
  - Route pages: server component with `generateStaticParams`, `generateMetadata`, `export const revalidate = 60`, `notFound()` on missing content, rendering a colocated `*Content` client component. Reference: `src/app/case-studies/page.tsx` and `src/app/case-studies/[slug]/page.tsx`.
- **Only one new dependency:** `@portabletext/react`. No other packages.
- **Sanity config is fixed:** projectId `s6b35i15`, dataset `production`, apiVersion `2024-01-01` — all via the existing `sanityClient` in `src/lib/sanity.ts`.
- **Routes:** `/blog` (list) and `/blog/[slug]` (detail). Detail pages MUST emit `BlogPosting` JSON-LD and a canonical URL, and posts MUST be added to `src/app/sitemap.ts`.
- **Styling:** follow the dark-theme Mantine conventions used across `src/components` (background `#0A1A3F`/`#081430`, body text `#A5B4CF`, headings `#FFFFFF`, accent `#4DA3FF`, gradient `linear-gradient(135deg, #1F4FD8 0%, #4DA3FF 100%)`).
- **Positioning:** the blog is the SEO proof engine for a North County San Diego SEO/internet-marketing studio; default copy (empty states, teaser heading) should read in that voice.
- **Do not touch** the Phase 1 pricing/positioning work or the case-study code.
- Branch: `feat/sanity-blog` (already checked out).
- **Content dependency:** the build succeeds with zero posts (queries return `[]`, `generateStaticParams` returns `[]`). Full visual verification requires creating at least one sample post in `/studio` — this is a manual step called out in the final task, done by a human, not automated.

---

## File Structure

- `sanity/schemas/post.ts` — Blog Post document schema (Portable Text body). CREATE.
- `sanity/schemas/author.ts` — Author document schema. CREATE.
- `sanity/schemas/category.ts` — Category document schema. CREATE.
- `sanity/schemas/index.ts` — register the three new schemas. MODIFY.
- `src/lib/sanity.ts` — add `SanityAuthor`/`SanityCategory`/`SanityPost` types, GROQ queries, and `getAllPosts`/`getPostBySlug`/`getPostsByCategory` functions. MODIFY.
- `src/components/PortableTextRenderer.tsx` — Mantine-styled Portable Text serializer. CREATE.
- `src/app/blog/layout.tsx` — static metadata for the blog section. CREATE.
- `src/app/blog/page.tsx` — server component, fetches posts + categories. CREATE.
- `src/app/blog/BlogContent.tsx` — client list + category filter. CREATE.
- `src/app/blog/[slug]/page.tsx` — server component, static params + metadata + JSON-LD. CREATE.
- `src/app/blog/[slug]/PostContent.tsx` — client post renderer (hero, author, body). CREATE.
- `src/components/BlogTeaser.tsx` — homepage "latest from the blog" section. CREATE.
- `src/components/index.ts` — export `BlogTeaser`. MODIFY.
- `src/app/page.tsx` — render `<BlogTeaser />`. MODIFY.
- `src/components/Navigation.tsx` — add `BLOG` nav link. MODIFY.
- `src/app/sitemap.ts` — add `/blog` + dynamic post URLs. MODIFY.

---

### Task 1: Sanity schemas — author, category, post

**Files:**
- Create: `sanity/schemas/author.ts`, `sanity/schemas/category.ts`, `sanity/schemas/post.ts`
- Modify: `sanity/schemas/index.ts`

**Interfaces:**
- Consumes: nothing.
- Produces: three Sanity document types (`author`, `category`, `post`). The `post` document exposes fields: `title` (string), `slug` (slug), `excerpt` (text), `author` (reference→author), `categories` (array of reference→category), `publishedAt` (datetime), `body` (Portable Text array of `block`+`image`), `featured` (bool), `seoTitle` (string), `seoDescription` (text), `mainImage` (image with `alt`). These field names are the contract every later task's GROQ query and rendering relies on.

- [ ] **Step 1: Create the author schema**

Create `sanity/schemas/author.ts`:

```ts
import { defineField, defineType } from 'sanity';

export const author = defineType({
  name: 'author',
  title: 'Author',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'name', maxLength: 96 },
    }),
    defineField({ name: 'role', title: 'Role / Title', type: 'string' }),
    defineField({ name: 'bio', title: 'Bio', type: 'text', rows: 3 }),
    defineField({
      name: 'image',
      title: 'Photo',
      type: 'image',
      options: { hotspot: true },
      fields: [{ name: 'alt', title: 'Alt Text', type: 'string' }],
    }),
  ],
  preview: { select: { title: 'name', subtitle: 'role', media: 'image' } },
});
```

- [ ] **Step 2: Create the category schema**

Create `sanity/schemas/category.ts`:

```ts
import { defineField, defineType } from 'sanity';

export const category = defineType({
  name: 'category',
  title: 'Category',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 2 }),
  ],
  preview: { select: { title: 'title' } },
});
```

- [ ] **Step 3: Create the post schema**

Create `sanity/schemas/post.ts`:

```ts
import { defineField, defineType } from 'sanity';

export const post = defineType({
  name: 'post',
  title: 'Blog Post',
  type: 'document',
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'meta', title: 'Meta & SEO' },
    { name: 'visuals', title: 'Visuals' },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      group: 'content',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'content',
      options: { source: 'title', maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'excerpt',
      title: 'Excerpt',
      type: 'text',
      rows: 3,
      group: 'content',
      description: 'Short summary shown on cards; falls back to the meta description.',
      validation: (rule) => rule.max(300),
    }),
    defineField({
      name: 'author',
      title: 'Author',
      type: 'reference',
      to: [{ type: 'author' }],
      group: 'content',
    }),
    defineField({
      name: 'categories',
      title: 'Categories',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'category' }] }],
      group: 'content',
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published Date',
      type: 'datetime',
      group: 'content',
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'array',
      group: 'content',
      of: [
        { type: 'block' },
        {
          type: 'image',
          options: { hotspot: true },
          fields: [{ name: 'alt', title: 'Alt Text', type: 'string' }],
        },
      ],
    }),
    defineField({
      name: 'featured',
      title: 'Featured',
      type: 'boolean',
      group: 'meta',
      initialValue: false,
    }),
    defineField({
      name: 'seoTitle',
      title: 'SEO Title',
      type: 'string',
      group: 'meta',
      description: 'Overrides the browser <title>; falls back to Title.',
    }),
    defineField({
      name: 'seoDescription',
      title: 'SEO Description',
      type: 'text',
      rows: 2,
      group: 'meta',
      description: 'Overrides the meta description; falls back to Excerpt.',
      validation: (rule) => rule.max(160),
    }),
    defineField({
      name: 'mainImage',
      title: 'Main Image',
      type: 'image',
      group: 'visuals',
      options: { hotspot: true },
      fields: [{ name: 'alt', title: 'Alt Text', type: 'string' }],
    }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'author.name', media: 'mainImage' },
  },
  orderings: [
    {
      title: 'Newest First',
      name: 'publishedAtDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }],
    },
    {
      title: 'Featured First',
      name: 'featuredDesc',
      by: [
        { field: 'featured', direction: 'desc' },
        { field: 'publishedAt', direction: 'desc' },
      ],
    },
  ],
});
```

- [ ] **Step 4: Register the schemas**

Replace `sanity/schemas/index.ts` with:

```ts
import { caseStudy } from './caseStudy';
import { post } from './post';
import { author } from './author';
import { category } from './category';

export const schemaTypes = [caseStudy, post, author, category];
```

- [ ] **Step 5: Build to verify**

Run: `npm run build`
Expected: build completes successfully (the `/studio` route compiles the schema; a schema type error would fail here).

- [ ] **Step 6: Commit**

```bash
git add sanity/schemas/author.ts sanity/schemas/category.ts sanity/schemas/post.ts sanity/schemas/index.ts
git commit -m "feat(blog): add post, author, category Sanity schemas"
```

---

### Task 2: Blog queries + types in the data layer

**Files:**
- Modify: `src/lib/sanity.ts` (append after the existing case-study exports)

**Interfaces:**
- Consumes: `sanityClient` (already exported in this file).
- Produces:
  - `SanityAuthor`, `SanityCategory`, `SanityPost` interfaces.
  - `getAllPosts(): Promise<SanityPost[]>` — all posts, featured first then newest.
  - `getPostBySlug(slug: string): Promise<SanityPost | null>` — one post with full `body` + author bio.
  - `getPostsByCategory(categorySlug: string): Promise<SanityPost[]>` — posts in a category, newest first.
  - `SanityPost` shape: `{ _id, title, slug: {current}, excerpt?, publishedAt, featured?, seoTitle?, seoDescription?, mainImage?: {asset:{_ref}, alt?}, author?: SanityAuthor, categories?: SanityCategory[], body?: any[] }`. Later tasks rely on exactly these names.

- [ ] **Step 1: Add the blog interfaces**

Append to `src/lib/sanity.ts`:

```ts
// ---- Blog types ----

export interface SanityAuthor {
  _id: string;
  name: string;
  slug?: { current: string };
  role?: string;
  bio?: string;
  image?: { asset: { _ref: string }; alt?: string };
}

export interface SanityCategory {
  _id: string;
  title: string;
  slug: { current: string };
  description?: string;
}

export interface SanityPost {
  _id: string;
  title: string;
  slug: { current: string };
  excerpt?: string;
  publishedAt: string;
  featured?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  mainImage?: { asset: { _ref: string }; alt?: string };
  author?: SanityAuthor;
  categories?: SanityCategory[];
  // Portable Text — kept loosely typed to match this file's existing convention.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  body?: any[];
}
```

- [ ] **Step 2: Add the GROQ queries**

Append to `src/lib/sanity.ts`:

```ts
export const postsQuery = `*[_type == "post" && defined(slug.current)] | order(featured desc, publishedAt desc) {
  _id, title, slug, excerpt, publishedAt, featured, mainImage,
  author->{_id, name, slug, role, image},
  categories[]->{_id, title, slug}
}`;

export const postBySlugQuery = `*[_type == "post" && slug.current == $slug][0] {
  _id, title, slug, excerpt, publishedAt, featured, seoTitle, seoDescription, mainImage, body,
  author->{_id, name, slug, role, bio, image},
  categories[]->{_id, title, slug}
}`;

export const postsByCategoryQuery = `*[_type == "post" && $categorySlug in categories[]->slug.current] | order(publishedAt desc) {
  _id, title, slug, excerpt, publishedAt, featured, mainImage,
  author->{_id, name, slug, role, image},
  categories[]->{_id, title, slug}
}`;
```

- [ ] **Step 3: Add the fetch functions**

Append to `src/lib/sanity.ts`:

```ts
export async function getAllPosts(): Promise<SanityPost[]> {
  return sanityClient.fetch(postsQuery);
}

export async function getPostBySlug(slug: string): Promise<SanityPost | null> {
  return sanityClient.fetch(postBySlugQuery, { slug });
}

export async function getPostsByCategory(categorySlug: string): Promise<SanityPost[]> {
  return sanityClient.fetch(postsByCategoryQuery, { categorySlug });
}
```

- [ ] **Step 4: Build + lint to verify**

Run: `npm run build && npm run lint`
Expected: both succeed. No unused-export or type errors.

- [ ] **Step 5: Commit**

```bash
git add src/lib/sanity.ts
git commit -m "feat(blog): add post types, GROQ queries, and fetch functions"
```

---

### Task 3: Portable Text renderer

**Files:**
- Create: `src/components/PortableTextRenderer.tsx`
- Modify: `package.json` / `package-lock.json` (via `npm install @portabletext/react`)

**Interfaces:**
- Consumes: `urlFor` from `src/lib/sanity.ts`; `@portabletext/react`.
- Produces: `PortableTextRenderer({ value }: { value: any[] })` — a client component that renders a Sanity Portable Text array with Mantine dark-theme styling (paragraphs, h2/h3, lists, blockquote, links, bold/italic, and embedded images via `next/image`). Consumed by Task 5.

- [ ] **Step 1: Install the dependency**

Run: `npm install @portabletext/react`
Expected: installs successfully; `@portabletext/react` appears in `package.json` dependencies.

- [ ] **Step 2: Create the renderer**

Create `src/components/PortableTextRenderer.tsx`:

```tsx
'use client';

import { PortableText, type PortableTextComponents } from '@portabletext/react';
import { Title, Text, List, Anchor, Blockquote, Box } from '@mantine/core';
import Image from 'next/image';
import { urlFor } from '@/lib/sanity';

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <Text mb="md" style={{ color: '#A5B4CF', lineHeight: 1.8, fontSize: '1.05rem' }}>
        {children}
      </Text>
    ),
    h2: ({ children }) => (
      <Title order={2} mt={44} mb="md" style={{ color: '#FFFFFF' }}>
        {children}
      </Title>
    ),
    h3: ({ children }) => (
      <Title order={3} mt={32} mb="sm" style={{ color: '#FFFFFF' }}>
        {children}
      </Title>
    ),
    blockquote: ({ children }) => (
      <Blockquote color="#4DA3FF" mb="lg" style={{ color: '#A5B4CF' }}>
        {children}
      </Blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <List mb="md" spacing="xs" style={{ color: '#A5B4CF' }}>
        {children}
      </List>
    ),
    number: ({ children }) => (
      <List type="ordered" mb="md" spacing="xs" style={{ color: '#A5B4CF' }}>
        {children}
      </List>
    ),
  },
  listItem: {
    bullet: ({ children }) => <List.Item>{children}</List.Item>,
    number: ({ children }) => <List.Item>{children}</List.Item>,
  },
  marks: {
    strong: ({ children }) => (
      <Text component="span" fw={700} style={{ color: '#FFFFFF' }}>
        {children}
      </Text>
    ),
    em: ({ children }) => (
      <Text component="span" fs="italic">
        {children}
      </Text>
    ),
    link: ({ children, value }) => {
      const href: string = value?.href || '#';
      const external = /^https?:\/\//.test(href);
      return (
        <Anchor
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          style={{ color: '#4DA3FF' }}
        >
          {children}
        </Anchor>
      );
    },
  },
  types: {
    image: ({ value }) => {
      if (!value?.asset?._ref) return null;
      const url = urlFor(value).width(1200).quality(85).url();
      return (
        <Box my={32} style={{ borderRadius: 12, overflow: 'hidden' }}>
          <Image
            src={url}
            alt={value.alt || ''}
            width={1200}
            height={675}
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </Box>
      );
    },
  },
};

export function PortableTextRenderer({ value }: { value: unknown[] }) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return <PortableText value={value as any} components={components} />;
}
```

- [ ] **Step 3: Build + lint to verify**

Run: `npm run build && npm run lint`
Expected: both succeed. If a Mantine or `@portabletext/react` type mismatch surfaces on a component signature, fix it narrowly (keep the Mantine markup); do not change the exported `PortableTextRenderer` signature.

- [ ] **Step 4: Commit**

```bash
git add src/components/PortableTextRenderer.tsx package.json package-lock.json
git commit -m "feat(blog): add Mantine-styled Portable Text renderer"
```

---

### Task 4: Blog list route (`/blog`)

**Files:**
- Create: `src/app/blog/layout.tsx`, `src/app/blog/page.tsx`, `src/app/blog/BlogContent.tsx`

**Interfaces:**
- Consumes: `getAllPosts`, `SanityPost`, `SanityCategory`, `urlFor` from `src/lib/sanity.ts`; `Navigation`, `Footer` from `@/components`.
- Produces: the `/blog` route. `BlogContent({ posts }: { posts: SanityPost[] })` renders the list with a category filter derived from the posts' `categories`.

- [ ] **Step 1: Create the blog section metadata**

Create `src/app/blog/layout.tsx` (mirrors `src/app/case-studies/layout.tsx`):

```tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Blog',
    template: '%s | Lucid Web Studios',
  },
  description:
    'SEO, local marketing, and web strategy for North County San Diego businesses — practical guides from the Lucid Web Studios team.',
  keywords: [
    'SEO blog',
    'local SEO tips',
    'North County San Diego marketing',
    'Google Business Profile',
    'content marketing',
    'small business SEO',
  ],
  alternates: {
    canonical: '/blog',
  },
  openGraph: {
    title: 'Blog | Lucid Web Studios',
    description:
      'SEO, local marketing, and web strategy for North County San Diego businesses.',
    type: 'website',
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
```

- [ ] **Step 2: Create the server page**

Create `src/app/blog/page.tsx` (mirrors `src/app/case-studies/page.tsx`):

```tsx
import { getAllPosts, SanityPost } from '@/lib/sanity';
import { BlogContent } from './BlogContent';

export const revalidate = 60;

export default async function BlogPage() {
  let posts: SanityPost[] = [];

  try {
    posts = await getAllPosts();
  } catch (error) {
    console.error('Error fetching posts from Sanity:', error);
  }

  return <BlogContent posts={posts} />;
}
```

- [ ] **Step 3: Create the client list component**

Create `src/app/blog/BlogContent.tsx`. It renders the hero, a category filter (derived from the posts), and a responsive card grid; empty state when there are no posts.

```tsx
'use client';

import { useMemo, useState } from 'react';
import {
  Box, Container, Title, Text, SimpleGrid, Card, Badge, Group, Stack, Button,
} from '@mantine/core';
import Image from 'next/image';
import Link from 'next/link';
import { Navigation, Footer } from '@/components';
import { urlFor, SanityPost, SanityCategory } from '@/lib/sanity';

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
  });
}

export function BlogContent({ posts }: { posts: SanityPost[] }) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const categories = useMemo(() => {
    const map = new Map<string, SanityCategory>();
    posts.forEach((p) => (p.categories || []).forEach((c) => map.set(c.slug.current, c)));
    return Array.from(map.values());
  }, [posts]);

  const visible = activeCategory
    ? posts.filter((p) => (p.categories || []).some((c) => c.slug.current === activeCategory))
    : posts;

  return (
    <>
      <Navigation />
      <main>
        <Box component="section" pt={{ base: 140, md: 180 }} pb={60} style={{ background: '#0A1A3F' }}>
          <Container size="xl">
            <Stack gap="md" align="center" ta="center">
              <Badge size="lg" radius="xl" tt="uppercase" fw={600}
                style={{ background: 'rgba(77, 163, 255, 0.15)', color: '#4DA3FF' }}>
                The Lucid Blog
              </Badge>
              <Title order={1} style={{ color: '#FFFFFF', fontSize: 'clamp(2rem, 5vw, 3rem)' }}>
                SEO & marketing that gets you found
              </Title>
              <Text maw={620} style={{ color: '#A5B4CF' }}>
                Practical SEO, local marketing, and web strategy for North County San Diego businesses.
              </Text>
            </Stack>
          </Container>
        </Box>

        <Box component="section" pb={100} style={{ background: '#081430' }}>
          <Container size="xl">
            {categories.length > 0 && (
              <Group gap="xs" justify="center" mb={40} pt={40}>
                <Button size="xs" radius="xl"
                  variant={activeCategory === null ? 'filled' : 'default'}
                  onClick={() => setActiveCategory(null)}>
                  All
                </Button>
                {categories.map((c) => (
                  <Button key={c.slug.current} size="xs" radius="xl"
                    variant={activeCategory === c.slug.current ? 'filled' : 'default'}
                    onClick={() => setActiveCategory(c.slug.current)}>
                    {c.title}
                  </Button>
                ))}
              </Group>
            )}

            {visible.length === 0 ? (
              <Text ta="center" pt={60} style={{ color: '#A5B4CF' }}>
                New articles are on the way — check back soon.
              </Text>
            ) : (
              <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="lg">
                {visible.map((post) => {
                  const img = post.mainImage?.asset?._ref
                    ? urlFor(post.mainImage).width(800).height(450).quality(85).url()
                    : null;
                  return (
                    <Card key={post._id} component={Link} href={`/blog/${post.slug.current}`}
                      radius="lg" padding="lg"
                      style={{ background: '#0A1A3F', border: '1px solid rgba(77,163,255,0.12)' }}>
                      {img && (
                        <Card.Section>
                          <Image src={img} alt={post.mainImage?.alt || post.title}
                            width={800} height={450}
                            style={{ width: '100%', height: 'auto', display: 'block' }} />
                        </Card.Section>
                      )}
                      <Stack gap="xs" mt="md">
                        {post.categories?.[0] && (
                          <Text size="xs" tt="uppercase" fw={600} style={{ color: '#4DA3FF' }}>
                            {post.categories[0].title}
                          </Text>
                        )}
                        <Title order={3} style={{ color: '#FFFFFF', fontSize: '1.25rem' }}>
                          {post.title}
                        </Title>
                        {post.excerpt && (
                          <Text size="sm" lineClamp={3} style={{ color: '#A5B4CF' }}>
                            {post.excerpt}
                          </Text>
                        )}
                        <Text size="xs" style={{ color: '#6B7A99' }}>
                          {formatDate(post.publishedAt)}
                          {post.author?.name ? ` · ${post.author.name}` : ''}
                        </Text>
                      </Stack>
                    </Card>
                  );
                })}
              </SimpleGrid>
            )}
          </Container>
        </Box>
      </main>
      <Footer />
    </>
  );
}
```

- [ ] **Step 4: Build + lint to verify**

Run: `npm run build && npm run lint`
Expected: both succeed. `/blog` appears in the build route list. With no posts, the page renders the empty state (build still passes).

- [ ] **Step 5: Commit**

```bash
git add src/app/blog/layout.tsx src/app/blog/page.tsx src/app/blog/BlogContent.tsx
git commit -m "feat(blog): add /blog list route with category filter"
```

---

### Task 5: Blog detail route (`/blog/[slug]`) with SEO + JSON-LD

**Files:**
- Create: `src/app/blog/[slug]/page.tsx`, `src/app/blog/[slug]/PostContent.tsx`

**Interfaces:**
- Consumes: `getAllPosts`, `getPostBySlug`, `urlFor`, `SanityPost` from `src/lib/sanity.ts`; `PortableTextRenderer` from `@/components/PortableTextRenderer`; `Navigation`, `Footer` from `@/components`.
- Produces: the `/blog/[slug]` route with `generateStaticParams`, `generateMetadata` (article OG + canonical), `revalidate = 60`, `BlogPosting` JSON-LD, and a client `PostContent` renderer.

- [ ] **Step 1: Create the server page (static params, metadata, JSON-LD)**

Create `src/app/blog/[slug]/page.tsx` (mirrors `src/app/case-studies/[slug]/page.tsx`):

```tsx
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { getAllPosts, getPostBySlug, urlFor } from '@/lib/sanity';
import { PostContent } from './PostContent';

interface PageProps {
  params: Promise<{ slug: string }>;
}

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.lucidweb.studio';

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug?.current || post._id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return { title: 'Post Not Found' };
  }

  const description = post.seoDescription || post.excerpt || '';
  const imageUrl = post.mainImage?.asset?._ref
    ? urlFor(post.mainImage).width(1200).height(630).quality(90).url()
    : null;

  return {
    title: post.seoTitle || post.title,
    description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title: post.seoTitle || post.title,
      description,
      type: 'article',
      publishedTime: post.publishedAt,
      images: imageUrl ? [{ url: imageUrl, width: 1200, height: 630 }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.seoTitle || post.title,
      description,
      images: imageUrl ? [imageUrl] : [],
    },
  };
}

export const revalidate = 60;

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const imageUrl = post.mainImage?.asset?._ref
    ? urlFor(post.mainImage).width(1200).height(630).quality(90).url()
    : undefined;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.seoDescription || post.excerpt || '',
    datePublished: post.publishedAt,
    image: imageUrl ? [imageUrl] : undefined,
    author: post.author?.name
      ? { '@type': 'Person', name: post.author.name }
      : { '@type': 'Organization', name: 'Lucid Web Studios' },
    publisher: {
      '@type': 'Organization',
      name: 'Lucid Web Studios',
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${BASE_URL}/blog/${slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PostContent post={post} />
    </>
  );
}
```

- [ ] **Step 2: Create the client post renderer**

Create `src/app/blog/[slug]/PostContent.tsx`:

```tsx
'use client';

import { Box, Container, Title, Text, Group, Stack, Badge, Button, Divider } from '@mantine/core';
import Image from 'next/image';
import Link from 'next/link';
import { Navigation, Footer } from '@/components';
import { PortableTextRenderer } from '@/components/PortableTextRenderer';
import { urlFor, SanityPost } from '@/lib/sanity';

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  });
}

export function PostContent({ post }: { post: SanityPost }) {
  const heroImg = post.mainImage?.asset?._ref
    ? urlFor(post.mainImage).width(1600).height(800).quality(90).url()
    : null;

  return (
    <>
      <Navigation />
      <main>
        <Box component="section" pt={{ base: 140, md: 180 }} pb={40} style={{ background: '#0A1A3F' }}>
          <Container size="md">
            <Stack gap="md">
              <Group gap="xs">
                {(post.categories || []).map((c) => (
                  <Badge key={c.slug.current} radius="xl"
                    style={{ background: 'rgba(77,163,255,0.15)', color: '#4DA3FF' }}>
                    {c.title}
                  </Badge>
                ))}
              </Group>
              <Title order={1} style={{ color: '#FFFFFF', fontSize: 'clamp(2rem, 5vw, 3rem)', lineHeight: 1.2 }}>
                {post.title}
              </Title>
              <Text size="sm" style={{ color: '#6B7A99' }}>
                {formatDate(post.publishedAt)}
                {post.author?.name ? ` · ${post.author.name}` : ''}
                {post.author?.role ? `, ${post.author.role}` : ''}
              </Text>
            </Stack>
          </Container>
        </Box>

        {heroImg && (
          <Container size="md" pb={20}>
            <Box style={{ borderRadius: 16, overflow: 'hidden' }}>
              <Image src={heroImg} alt={post.mainImage?.alt || post.title}
                width={1600} height={800}
                style={{ width: '100%', height: 'auto', display: 'block' }} priority />
            </Box>
          </Container>
        )}

        <Box component="section" pb={80} style={{ background: '#081430' }}>
          <Container size="md" pt={40}>
            {post.body && post.body.length > 0 ? (
              <PortableTextRenderer value={post.body} />
            ) : (
              <Text style={{ color: '#A5B4CF' }}>{post.excerpt}</Text>
            )}

            <Divider my={48} color="rgba(77,163,255,0.15)" />

            <Stack align="center" gap="md">
              <Title order={3} ta="center" style={{ color: '#FFFFFF' }}>
                Want results like this for your business?
              </Title>
              <Button component={Link} href="/contact" size="lg" radius="xl"
                style={{ background: 'linear-gradient(135deg, #1F4FD8 0%, #4DA3FF 100%)' }}>
                Get a free quote
              </Button>
            </Stack>
          </Container>
        </Box>
      </main>
      <Footer />
    </>
  );
}
```

- [ ] **Step 3: Build + lint to verify**

Run: `npm run build && npm run lint`
Expected: both succeed. `/blog/[slug]` appears as an SSG route. With zero posts, `generateStaticParams` returns `[]` and no detail pages are pre-rendered — build still passes.

- [ ] **Step 4: Commit**

```bash
git add "src/app/blog/[slug]/page.tsx" "src/app/blog/[slug]/PostContent.tsx"
git commit -m "feat(blog): add /blog/[slug] detail route with BlogPosting JSON-LD"
```

---

### Task 6: Surface the blog — nav, homepage teaser, sitemap

**Files:**
- Create: `src/components/BlogTeaser.tsx`
- Modify: `src/components/index.ts`, `src/app/page.tsx`, `src/components/Navigation.tsx`, `src/app/sitemap.ts`

**Interfaces:**
- Consumes: `getAllPosts`, `SanityPost`, `urlFor` from `src/lib/sanity.ts`.
- Produces: `BlogTeaser` (async server component showing up to 3 latest posts), a `BLOG` nav link, and sitemap entries for `/blog` + each post.

- [ ] **Step 1: Create the homepage teaser (async server component)**

Create `src/components/BlogTeaser.tsx`:

```tsx
import { Box, Container, Title, Text, SimpleGrid, Card, Stack, Group, Button } from '@mantine/core';
import Image from 'next/image';
import Link from 'next/link';
import { IconArrowRight } from '@tabler/icons-react';
import { getAllPosts, urlFor, SanityPost } from '@/lib/sanity';

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
  });
}

export async function BlogTeaser() {
  let posts: SanityPost[] = [];
  try {
    posts = (await getAllPosts()).slice(0, 3);
  } catch (error) {
    console.error('Error fetching posts for teaser:', error);
  }

  if (posts.length === 0) return null;

  return (
    <Box component="section" py={100} style={{ background: '#0A1A3F' }}>
      <Container size="xl">
        <Group justify="space-between" align="flex-end" mb={40}>
          <Stack gap="xs">
            <Text tt="uppercase" fw={600} size="sm" style={{ color: '#4DA3FF' }}>
              From the blog
            </Text>
            <Title order={2} style={{ color: '#FFFFFF' }}>
              SEO & marketing insights
            </Title>
          </Stack>
          <Button component={Link} href="/blog" variant="subtle"
            rightSection={<IconArrowRight size={16} />} style={{ color: '#4DA3FF' }}>
            View all
          </Button>
        </Group>

        <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="lg">
          {posts.map((post) => {
            const img = post.mainImage?.asset?._ref
              ? urlFor(post.mainImage).width(800).height(450).quality(85).url()
              : null;
            return (
              <Card key={post._id} component={Link} href={`/blog/${post.slug.current}`}
                radius="lg" padding="lg"
                style={{ background: '#081430', border: '1px solid rgba(77,163,255,0.12)' }}>
                {img && (
                  <Card.Section>
                    <Image src={img} alt={post.mainImage?.alt || post.title}
                      width={800} height={450}
                      style={{ width: '100%', height: 'auto', display: 'block' }} />
                  </Card.Section>
                )}
                <Stack gap="xs" mt="md">
                  <Title order={3} style={{ color: '#FFFFFF', fontSize: '1.15rem' }}>
                    {post.title}
                  </Title>
                  {post.excerpt && (
                    <Text size="sm" lineClamp={2} style={{ color: '#A5B4CF' }}>
                      {post.excerpt}
                    </Text>
                  )}
                  <Text size="xs" style={{ color: '#6B7A99' }}>{formatDate(post.publishedAt)}</Text>
                </Stack>
              </Card>
            );
          })}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
```

- [ ] **Step 2: Export the teaser**

In `src/components/index.ts`, add:

```ts
export { BlogTeaser } from './BlogTeaser';
```

- [ ] **Step 3: Render the teaser on the homepage**

`BlogTeaser` is an **async server component** that fetches from Sanity, so import it directly — do NOT wrap it in `next/dynamic` (that helper is for lazy-loading client components and misbehaves with async server components). The homepage `src/app/page.tsx` is already a server component, so it can render an async server component inline.

Add `BlogTeaser` to the existing direct import from `@/components` at the top of `src/app/page.tsx`:

```tsx
import { Navigation, Hero, Footer, BlogTeaser } from '@/components';
```

(Keep the existing `HomeBusinessSchema` import as-is. `BlogTeaser` is exported from the barrel in Step 2.)

Then place `<BlogTeaser />` between `<Testimonials />` and `<About />` so the order is `Hero → FeaturedWork → Services → SeoPackages → ToolStack → Testimonials → BlogTeaser → About → CTA`:

```tsx
        <Testimonials />
        <BlogTeaser />
        <About />
        <CTA />
```

Note: `BlogTeaser` fetches at build/revalidation time and returns `null` when there are no posts, so it adds no visible section until content exists. The current homepage import line is `import { Navigation, Hero, Footer } from '@/components';` — verify the exact existing import before editing and extend it rather than duplicating.

- [ ] **Step 4: Add the BLOG nav link**

In `src/components/Navigation.tsx`, add a `BLOG` entry to the `navLinks` array (after `CASE STUDIES`), keeping the existing shape:

```tsx
const navLinks = [
  { label: 'SERVICES', href: '/services', hasDropdown: true },
  { label: 'CASE STUDIES', href: '/case-studies' },
  { label: 'BLOG', href: '/blog' },
  { label: 'PACKAGES', href: '/pricing' },
  { label: 'ABOUT', href: '/about' },
];
```

- [ ] **Step 5: Add blog URLs to the sitemap**

In `src/app/sitemap.ts`: (a) add a `/blog` entry to the `staticPages` array; (b) fetch posts and map them to sitemap entries, mirroring the existing case-study block.

Add to `staticPages` (after the `/case-studies` entry):

```tsx
    {
      url: `${BASE_URL}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
```

Update the import line to include `getAllPosts`:

```tsx
import { getCaseStudies, getAllPosts } from '@/lib/sanity';
```

After the `caseStudyPages` block, add:

```tsx
  let blogPages: MetadataRoute.Sitemap = [];
  try {
    const posts = await getAllPosts();
    blogPages = posts.map((post) => ({
      url: `${BASE_URL}/blog/${post.slug.current}`,
      lastModified: new Date(post.publishedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    }));
  } catch (error) {
    console.error('Error fetching posts for sitemap:', error);
  }
```

And include `blogPages` in the final return:

```tsx
  return [...staticPages, ...localSeoPages, ...caseStudyPages, ...blogPages];
```

- [ ] **Step 6: Build + lint to verify**

Run: `npm run build && npm run lint`
Expected: both succeed. The nav shows BLOG; `/sitemap.xml` builds without error (blog posts included when they exist).

- [ ] **Step 7: Commit**

```bash
git add src/components/BlogTeaser.tsx src/components/index.ts src/app/page.tsx src/components/Navigation.tsx src/app/sitemap.ts
git commit -m "feat(blog): surface blog in nav, homepage teaser, and sitemap"
```

---

### Task 7: Manual verification with real content

**Files:** none (content authoring + visual QA).

This task is a human-run verification, since blog rendering needs at least one real post and the build passes with zero posts.

- [ ] **Step 1: Create sample content in Studio**

Run `npm run dev`, open `http://localhost:3000/studio`. Create: one **Author**, one **Category**, and one **Blog Post** (title, slug, excerpt, main image, a body with a couple of headings/paragraphs/a list/a link/an image, assign the author + category, publish).

- [ ] **Step 2: Verify the list page**

Open `http://localhost:3000/blog`. Confirm: the post card renders (image, category, title, excerpt, date/author); the category filter appears and filters correctly; clicking the card navigates to the post.

- [ ] **Step 3: Verify the detail page**

On the post page confirm: hero image, title, category badges, author/date line, the Portable Text body renders (headings, paragraphs, list, link styled in accent, embedded image), and the CTA shows. View source / DevTools: confirm one `<script type="application/ld+json">` with `"@type":"BlogPosting"`, and a `<link rel="canonical" href=".../blog/<slug>">`.

- [ ] **Step 4: Verify homepage teaser + nav + sitemap**

Confirm the homepage now shows the "From the blog" section with the post; the `BLOG` nav link works; and `http://localhost:3000/sitemap.xml` includes `/blog` and the post URL.

- [ ] **Step 5: Record results**

Note any rendering issues found; if the body/styling needs adjustment, that feeds back into Task 3 (renderer) or Task 5 (PostContent). No commit unless a fix is made.

---

## Definition of Done

- `npm run build` and `npm run lint` pass.
- Studio exposes Blog Post / Author / Category document types.
- `/blog` lists posts with a working category filter and empty state; `/blog/[slug]` renders the Portable Text body with `BlogPosting` JSON-LD + canonical.
- Homepage shows a blog teaser (hidden when no posts); `BLOG` is in the nav; posts are in `sitemap.xml`.
- Only one new dependency added (`@portabletext/react`); the case-study and Phase 1 code are untouched.

## Deferred / follow-on (separate plans)

- Reframe Case Studies → "Results" around measurable outcomes.
- Expand North County location pages via the existing `[locationSlug]` scaffolding.
- Dedicated Content Marketing / PPC service pages (or consolidate into `seo-services`).
- The Phase 1 final pricing pass (restore real figures per the `FINAL-STEP` comment in `seo-pricing.ts`).
- Known deferred Minors from Phase 1 review: dead `ADDON_LABELS` in `src/app/api/free/route.ts`; the `seo-pricing.ts:22` JSDoc example.
