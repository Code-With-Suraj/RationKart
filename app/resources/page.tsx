import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { buildPageMetadata, CANONICAL_PRODUCT_DESCRIPTION } from '@/lib/seo';
import Breadcrumbs from '@/components/Breadcrumbs';
import ResourceLibrary from '@/components/ResourceLibrary';
import DemoCtaSection from '@/components/sections/DemoCtaSection';

export const metadata: Metadata = buildPageMetadata({
  title: 'Resources & Store Inventory Guides – RationKart',
  description:
    'Practical guides, SOP checklists, and operational playbooks for replacing Excel and WhatsApp with structured store and inventory management.',
  path: '/resources',
  keywords: [
    'Store inventory management guide',
    'Material requisition SOP',
    'Closing stock reconciliation guide',
    'Central store operations checklist',
  ],
});

const MODULE_GUIDES = [
  { label: 'Inventory Management Software', href: '/inventory-management-software' },
  { label: 'Material Requisition Software', href: '/material-requisition-software' },
  { label: 'Stock Receiving Software', href: '/stock-receiving-software' },
  { label: 'Stock Request Approval Workflow', href: '/stock-request-approval-workflow' },
  { label: 'Return Management', href: '/return-management' },
  { label: 'Multi-Location Inventory Management', href: '/multi-location-inventory-management' },
];

export default function ResourcesPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-slate-50 to-white border-b border-slate-200/80 py-14 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Resources', path: '/resources' },
            ]}
          />

          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold tracking-wider text-blue-700">
              Store Operations Library
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-950 leading-[1.1]">
              Practical Guides for Organized Store &amp; Inventory Operations
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Playbooks and standard operating procedures for store keepers, operations managers, and multi-location business owners moving from manual spreadsheets to structured digital control.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <ResourceLibrary />
        </div>
      </section>

      {/* Canonical Product Summary & Deep-Dive Module Links */}
      <section className="py-16 bg-slate-50/70 border-b border-slate-200/80">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-semibold tracking-wider text-blue-700">
              About RationKart
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-slate-950">
              Store Se Site Tak. Everything Under Control.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {CANONICAL_PRODUCT_DESCRIPTION}
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {MODULE_GUIDES.map((guide) => (
              <Link
                key={guide.href}
                href={guide.href}
                className="group rounded-xl border border-slate-200 bg-white hover:border-blue-300 px-5 py-4 flex items-center justify-between gap-3 transition-colors"
              >
                <span className="text-sm font-semibold text-slate-900 group-hover:text-blue-700">
                  {guide.label}
                </span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 shrink-0" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <DemoCtaSection />
    </>
  );
}
