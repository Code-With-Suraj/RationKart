import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, DM_Sans, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsAppButton from '@/components/FloatingWhatsAppButton';
import JsonLd from '@/components/JsonLd';
import {
  buildOrganizationSchema,
  buildWebsiteSchema,
  getSiteUrl,
  SITE_NAME,
} from '@/lib/seo';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const ibmMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-mono',
  display: 'swap',
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'RationKart – Store & Inventory Management Software',
    template: '%s | RationKart',
  },
  description:
    'Manage inventory, stock receiving, site-wise material requests, approvals, returns and closing stock with RationKart. Simplify store operations and improve stock visibility across locations.',
  keywords: [
    'Store and Inventory Management Software',
    'Inventory Management Software',
    'Store Management Software',
    'Material Requisition Software',
    'Stock Request Approval Software',
    'Multi-Location Inventory Management',
    'Central Store Management Software',
    'Stock Receiving Software',
  ],
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: SITE_NAME,
    title: 'RationKart – Store & Inventory Management Software',
    description:
      'Manage inventory, stock receiving, site-wise material requests, approvals, returns and closing stock with RationKart.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RationKart – Store & Inventory Management Software',
    description:
      'Manage inventory, stock receiving, site-wise material requests, approvals, returns and closing stock with RationKart.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${dmSans.variable} ${ibmMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-white text-slate-900 antialiased selection:bg-blue-100 selection:text-blue-900"
      >
        <JsonLd data={buildOrganizationSchema()} />
        <JsonLd data={buildWebsiteSchema()} />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsAppButton />
      </body>
    </html>
  );
}
