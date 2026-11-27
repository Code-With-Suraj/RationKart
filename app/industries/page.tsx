import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { INDUSTRIES } from '@/lib/data';
import { buildPageMetadata, CANONICAL_PRODUCT_DESCRIPTION } from '@/lib/seo';
import Breadcrumbs from '@/components/Breadcrumbs';
import OperationalImage from '@/components/OperationalImage';
import DemoCtaSection from '@/components/sections/DemoCtaSection';

export const metadata: Metadata = buildPageMetadata({
  title: 'Industries – Store & Inventory Software Across Operations',
  description:
    'Explore how RationKart supports multi-location businesses, food and catering operations, central kitchens, manufacturing units, and hospitality facilities.',
  path: '/industries',
  keywords: [
    'Multi-location stock management software',
    'Central kitchen inventory management software',
    'Store inventory management software for multiple locations',
    'Hospitality store requisition software',
  ],
});

export default function IndustriesPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-slate-50 to-white border-b border-slate-200/80 py-14 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Industries', path: '/industries' },
            ]}
          />

          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-semibold tracking-wider text-blue-700">
              Industry Solutions
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-950 leading-[1.1]">
              Designed for Businesses Where Stock Moves Every Day.
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              {CANONICAL_PRODUCT_DESCRIPTION}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact#demo-form"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap"
              >
                Book a Free Demo
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/#product-showcase"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
              >
                Explore RationKart
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {INDUSTRIES.map((industry, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <article
                key={industry.id}
                id={industry.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center scroll-mt-24 pb-16 border-b border-slate-200/80 last:border-b-0 last:pb-0"
              >
                <div className={`lg:col-span-6 space-y-5 ${reverse ? 'lg:order-2' : ''}`}>
                  <div className="font-mono tabular-nums text-xs font-semibold text-blue-700">
                    0{idx + 1}. Industry Workflow
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                    {industry.title}
                  </h2>
                  <p className="text-base text-slate-600 leading-relaxed">
                    {industry.summary}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 space-y-1.5">
                      <h3 className="text-xs font-bold text-slate-900">Typical Bottleneck</h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {industry.challenge}
                      </p>
                    </div>
                    <div className="rounded-lg border border-blue-200/70 bg-blue-50/30 p-4 space-y-1.5">
                      <h3 className="text-xs font-bold text-blue-900">RationKart Workflow</h3>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {industry.solution}
                      </p>
                    </div>
                  </div>

                  <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm text-slate-800">
                    {industry.workflows.map((wf) => (
                      <li key={wf} className="inline-flex items-center gap-1.5">
                        <Check className="w-4 h-4 text-teal-600 shrink-0" aria-hidden="true" />
                        <span>{wf}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={`lg:col-span-6 ${reverse ? 'lg:order-1' : ''}`}>
                  <OperationalImage
                    mediaKey={industry.mediaKey}
                    aspectClass="aspect-[4/3]"
                    className="rounded-xl"
                    showCaption
                  />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <DemoCtaSection
        heading="See How RationKart Fits Your Industry Operations"
        defaultNeed="Looking to evaluate RationKart for our industry store and site workflows."
      />
    </>
  );
}
