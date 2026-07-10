import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Packages',
  description:
    'Simple packages for North County San Diego businesses — start with a Launchpad foundation, then grow with a monthly Local Starter, Growth, or Market Leader SEO & marketing retainer.',
  alternates: {
    canonical: '/pricing',
  },
  openGraph: {
    title: 'Pricing | Lucid Web Studios',
    description:
      'Quality work at fair, transparent rates for web design, development, mobile apps, e-commerce, and SEO.',
    type: 'website',
    siteName: 'Lucid Web Studios',
  },
};

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
