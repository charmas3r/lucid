import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type SanityImageSource = any;

export const sanityClient = createClient({
  projectId: 's6b35i15',
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: true, // Enable CDN for faster reads
});

// Image URL builder
const builder = createImageUrlBuilder(sanityClient);

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

// Types for Case Studies
export interface CaseStudyMetric {
  value: string;
  label: string;
  icon?: string;
}

export interface CaseStudyGoal {
  goal: string;
  isPrimary?: boolean;
}

export interface CaseStudyPhase {
  phaseName: string;
  description?: string;
}

export interface CaseStudyTestimonial {
  quote: string;
  author: string;
  role: string;
}

export interface CaseStudyCTA {
  text?: string;
  linkUrl?: string;
  linkText?: string;
}

export interface CaseStudyMobileSnapshot {
  _key: string;
  asset: {
    _ref: string;
  };
  alt?: string;
  label?: string;
}

export interface SanityCaseStudy {
  _id: string;
  title: string;
  slug: {
    current: string;
  };
  client: string;
  // New fields after Client Name
  clientIndustry?: string;
  clientLocation?: string;
  // Legacy industry field (for backward compatibility)
  industry?: string;
  category: 'web' | 'mobile' | 'ecommerce' | 'seo';
  description: string;
  // New fields after Short Description
  projectGoals?: CaseStudyGoal[];
  timeline?: string;
  challenge?: string;
  solution?: string;
  // New fields after Our Solution
  processApproach?: CaseStudyPhase[];
  techStack?: string[];
  services?: string[];
  metrics?: CaseStudyMetric[];
  // New field after Key Metrics
  resultsSummary?: string;
  testimonial?: CaseStudyTestimonial;
  // New CTA field
  callToAction?: CaseStudyCTA;
  featured: boolean;
  image?: {
    asset: {
      _ref: string;
    };
    alt?: string;
  };
  // Old website screenshot for before/after comparison
  oldWebsiteScreenshot?: {
    asset: {
      _ref: string;
    };
    alt?: string;
  };
  newWebsiteScreenshot?: {
    asset: {
      _ref: string;
    };
    alt?: string;
  };
  // Mobile snapshots of the new site — rendered as a fanned hero composition
  mobileSnapshots?: CaseStudyMobileSnapshot[];
  // Link to the new live website
  newSiteUrl?: string;
  gradient?: string;
  publishedAt: string;
}

// GROQ Queries - includes all fields for frontend rendering
export const caseStudiesQuery = `*[_type == "caseStudy"] | order(featured desc, publishedAt desc) {
  _id,
  title,
  slug,
  client,
  clientIndustry,
  clientLocation,
  industry,
  category,
  description,
  projectGoals,
  timeline,
  challenge,
  solution,
  processApproach,
  techStack,
  services,
  metrics,
  resultsSummary,
  testimonial,
  callToAction,
  featured,
  image,
  gradient,
  publishedAt
}`;

export const featuredCaseStudiesQuery = `*[_type == "caseStudy" && featured == true] | order(publishedAt desc)[0...3] {
  _id,
  title,
  slug,
  client,
  clientIndustry,
  clientLocation,
  industry,
  category,
  description,
  projectGoals,
  timeline,
  services,
  metrics,
  resultsSummary,
  testimonial,
  featured,
  image,
  gradient
}`;

// Query for case studies with testimonials (for "What Our Clients Say" sections)
export const caseStudyTestimonialsQuery = `*[_type == "caseStudy" && defined(testimonial.quote) && testimonial.quote != ""] | order(featured desc, publishedAt desc)[0...6] {
  _id,
  title,
  slug,
  client,
  clientLocation,
  testimonial,
  image,
  gradient
}`;

export const caseStudyBySlugQuery = `*[_type == "caseStudy" && slug.current == $slug][0] {
  _id,
  title,
  slug,
  client,
  clientIndustry,
  clientLocation,
  industry,
  category,
  description,
  projectGoals,
  timeline,
  challenge,
  solution,
  processApproach,
  techStack,
  services,
  metrics,
  resultsSummary,
  testimonial,
  callToAction,
  featured,
  image,
  oldWebsiteScreenshot,
  newWebsiteScreenshot,
  mobileSnapshots,
  newSiteUrl,
  gradient,
  publishedAt
}`;

// Type for testimonial data from case studies
export interface CaseStudyWithTestimonial {
  _id: string;
  title: string;
  slug: { current: string };
  client: string;
  clientLocation?: string;
  testimonial: CaseStudyTestimonial;
  image?: {
    asset: { _ref: string };
    alt?: string;
  };
  gradient?: string;
}

// Fetch functions
export async function getCaseStudies(): Promise<SanityCaseStudy[]> {
  return sanityClient.fetch(caseStudiesQuery);
}

export async function getFeaturedCaseStudies(): Promise<SanityCaseStudy[]> {
  return sanityClient.fetch(featuredCaseStudiesQuery);
}

export async function getCaseStudyBySlug(slug: string): Promise<SanityCaseStudy | null> {
  return sanityClient.fetch(caseStudyBySlugQuery, { slug });
}

export async function getCaseStudyTestimonials(): Promise<CaseStudyWithTestimonial[]> {
  return sanityClient.fetch(caseStudyTestimonialsQuery);
}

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

export async function getAllPosts(): Promise<SanityPost[]> {
  return sanityClient.fetch(postsQuery);
}

export async function getPostBySlug(slug: string): Promise<SanityPost | null> {
  return sanityClient.fetch(postBySlugQuery, { slug });
}

export async function getPostsByCategory(categorySlug: string): Promise<SanityPost[]> {
  return sanityClient.fetch(postsByCategoryQuery, { categorySlug });
}
