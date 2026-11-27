import type { Metadata } from 'next';
import HeroSection from '@/components/sections/HeroSection';
import ProblemSection from '@/components/sections/ProblemSection';
import WorkflowSection from '@/components/sections/WorkflowSection';
import ShowcaseSection from '@/components/sections/ShowcaseSection';
import FeaturesShowcase from '@/components/sections/FeaturesShowcase';
import IndustriesSection from '@/components/sections/IndustriesSection';
import BeforeAfterSection from '@/components/sections/BeforeAfterSection';
import FaqSection from '@/components/sections/FaqSection';
import DemoCtaSection from '@/components/sections/DemoCtaSection';
import JsonLd from '@/components/JsonLd';
import { HOMEPAGE_FAQS } from '@/lib/data';
import { buildPageMetadata, buildSoftwareApplicationSchema } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'RationKart – Store & Inventory Management Software',
  description:
    'Manage inventory, stock receiving, site-wise material requests, approvals, returns and closing stock with RationKart. Simplify store operations and improve stock visibility across locations.',
  path: '/',
  keywords: [
    'Store inventory management software for multiple locations',
    'Central store management software',
    'Material requisition software with approval',
    'Stock request management software',
    'Inventory software for multiple sites',
    'Stock inward and outward management software',
    'Material approval workflow software',
  ],
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildSoftwareApplicationSchema()} />
      <HeroSection />
      <ProblemSection />
      <WorkflowSection />
      <ShowcaseSection />
      <FeaturesShowcase />
      <IndustriesSection />
      <BeforeAfterSection />
      <FaqSection faqs={HOMEPAGE_FAQS} />
      <DemoCtaSection />
    </>
  );
}
