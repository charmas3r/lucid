import dynamic from 'next/dynamic';
import { Navigation, Hero, Footer, BlogTeaser } from '@/components';
import { HomeBusinessSchema } from '@/components/local-seo';

// Lazy load below-the-fold components to improve LCP
const FeaturedWork = dynamic(() => import('@/components/FeaturedWork').then(m => m.FeaturedWork), { ssr: true });
const Services = dynamic(() => import('@/components/Services').then(m => m.Services), { ssr: true });
const SeoPackages = dynamic(() => import('@/components/SeoPackages').then(m => m.SeoPackages), { ssr: true });
const ToolStack = dynamic(() => import('@/components/ToolStack').then(m => m.ToolStack), { ssr: true });
const Testimonials = dynamic(() => import('@/components/Testimonials').then(m => m.Testimonials), { ssr: true });
const About = dynamic(() => import('@/components/About').then(m => m.About), { ssr: true });
const CTA = dynamic(() => import('@/components/CTA').then(m => m.CTA), { ssr: true });

export default function Home() {
  return (
    <>
      <HomeBusinessSchema />
      <Navigation />
      <main>
        <Hero />
        <FeaturedWork />
        <Services />
        <SeoPackages />
        <ToolStack />
        <Testimonials />
        <BlogTeaser />
        <About />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
