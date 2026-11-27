import type { Metadata } from 'next';

export const SITE_NAME = 'RationKart';
export const CANONICAL_PRODUCT_DESCRIPTION =
  'RationKart is a store and inventory management software designed to help businesses organize inventory, stock receiving, site-wise material requests, approval workflows, returns, closing stock management, and operational reporting. It helps businesses replace manual stock registers, Excel-based tracking, and WhatsApp coordination with a centralized digital workflow for store operations and material distribution across multiple locations.';

export function getSiteUrl(): string {
  const envUrl = process.env.APP_URL;
  if (envUrl && envUrl.startsWith('http')) {
    return envUrl.replace(/\/$/, '');
  }
  return 'https://rationkart.com';
}

export function buildPageMetadata({
  title,
  description,
  path = '/',
  keywords = [],
}: {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
}): Metadata {
  const baseUrl = getSiteUrl();
  const canonicalUrl = path === '/' ? baseUrl : `${baseUrl}${path}`;

  return {
    title,
    description,
    keywords: [
      'Store and Inventory Management Software',
      'Inventory Management Software',
      'Store Management Software',
      'Material Requisition Software',
      'Multi-Location Inventory Management',
      ...keywords,
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'website',
      url: canonicalUrl,
      siteName: SITE_NAME,
      title,
      description,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export function buildOrganizationSchema() {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: siteUrl,
    description: CANONICAL_PRODUCT_DESCRIPTION,
  };
}

export function buildWebsiteSchema() {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: siteUrl,
    description: CANONICAL_PRODUCT_DESCRIPTION,
  };
}

export function buildSoftwareApplicationSchema(pageDescription?: string) {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: SITE_NAME,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: siteUrl,
    description: pageDescription || CANONICAL_PRODUCT_DESCRIPTION,
    featureList: [
      'Centralized Inventory Management & Item Master',
      'Site-Wise Material Requisition Workflow',
      'Structured Manager Approval Workflow',
      'Real-Time Stock Availability Indicators',
      'Stock Receiving & Receiving Vouchers',
      'Material Return Management with Photo Records',
      'Location-Wise Closing Stock Tracking',
      'Operational Reports & CSV Exports',
      'Bulk CSV Inventory Import with Validation',
      'Role-Based Team Access Control',
      'Chronological Audit Trail',
      'Request-Level Comments & Team Mentions',
    ],
  };
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.path === '/' ? siteUrl : `${siteUrl}${item.path}`,
    })),
  };
}

export function buildFaqSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
