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
