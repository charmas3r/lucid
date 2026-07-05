import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Local SEO Services in Escondido & North County San Diego',
  description:
    'Get your business into the Google Map Pack. Local SEO from Lucid Web Studios — Google Business Profile optimization, citations, reviews, and location content for Escondido & North County San Diego.',
  alternates: {
    canonical: '/services/local-seo',
  },
  openGraph: {
    title: 'Local SEO Services | Lucid Web Studios',
    description:
      'Google Business Profile optimization, citations, reviews, and locally-targeted content that put Escondido businesses in the Map Pack.',
    type: 'website',
    siteName: 'Lucid Web Studios',
  },
};

export default function LocalSeoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
