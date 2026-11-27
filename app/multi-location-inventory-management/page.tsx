import type { Metadata } from 'next';
import FeatureSeoPage from '@/components/FeatureSeoPage';
import { FEATURE_PAGES } from '@/lib/data';
import { buildPageMetadata } from '@/lib/seo';

const config = FEATURE_PAGES['multi-location-inventory-management'];

export const metadata: Metadata = buildPageMetadata({
  title: config.metaTitle,
  description: config.metaDescription,
  path: `/${config.slug}`,
  keywords: config.keywords,
});

export default function MultiLocationInventoryPage() {
  return <FeatureSeoPage config={config} />;
}
