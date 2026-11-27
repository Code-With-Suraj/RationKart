import Link from 'next/link';
import { ArrowRight, Check, AlertCircle } from 'lucide-react';
import { FEATURE_PAGES, type FeaturePageConfig } from '@/lib/data';
import { buildSoftwareApplicationSchema } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import Breadcrumbs from '@/components/Breadcrumbs';
import OperationalImage from '@/components/OperationalImage';
import ProductShowcase from '@/components/mockups/ProductShowcase';
import FaqSection from '@/components/sections/FaqSection';
import DemoCtaSection from '@/components/sections/DemoCtaSection';

export default function FeatureSeoPage({ config }: { config: FeaturePageConfig }) {
  const relatedPages = config.relatedSlugs
    .map((slug) => FEATURE_PAGES[slug])
    .filter(Boolean);

  return (
    <>
      <JsonLd data={buildSoftwareApplicationSchema(config.metaDescription)} />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-slate-50 to-white border-b border-slate-200/80 py-14 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: config.navTitle, path: `/${config.slug}` },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold tracking-wider text-blue-700">
                {config.kicker}
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-950 leading-[1.1]">
                {config.h1}
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                {config.subtitle}
              </p>
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="#book-demo"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap"
                >
                  Book a Free Demo
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="#module-preview"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
                >
                  Explore Live Preview
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <OperationalImage
                mediaKey={config.mediaKey}
                aspectClass="aspect-[4/3]"
                priority
                className="rounded-xl"
                showCaption
              />
            </div>
          </div>
        </div>
      </section>

      {/* Pain Points Solved */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-semibold tracking-wider text-blue-700">
              Problems Solved
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
              Why Teams Outgrow Manual Tracking Here
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {config.painPoints.map((pain) => (
              <div
                key={pain.title}
                className="rounded-xl border border-slate-200 bg-slate-50/60 p-6 space-y-2.5"
              >
                <AlertCircle className="w-5 h-5 text-slate-600" aria-hidden="true" />
                <h3 className="text-base font-bold text-slate-950">{pain.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{pain.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Module Showcase */}
      <section
        id="module-preview"
        className="py-16 sm:py-20 bg-slate-50/70 border-b border-slate-200/80 scroll-mt-16"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold tracking-wider text-blue-700">
              Inside RationKart
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
              See {config.navTitle} in Action
            </h2>
          </div>

          <ProductShowcase initialTab={config.showcaseTab} compactHeader />
        </div>
      </section>

      {/* Capabilities Breakdown */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-4">
              <p className="text-xs font-semibold tracking-wider text-blue-700">
                Structured Workflow
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                Key Operational Capabilities
              </h2>
              <ul className="space-y-2.5 pt-2">
                {config.workflowHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {config.capabilities.map((cap, i) => (
                <div
                  key={cap.title}
                  className="rounded-xl border border-slate-200 bg-white p-6 space-y-2"
                >
                  <div className="font-mono tabular-nums text-xs font-semibold text-blue-700">
                    0{i + 1}.
                  </div>
                  <h3 className="text-base font-bold text-slate-950">{cap.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{cap.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Related Modules Internal Linking */}
          <div className="pt-10 border-t border-slate-200 space-y-5">
            <h3 className="text-lg font-bold text-slate-950">
              Connected RationKart Workflows
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedPages.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/${rel.slug}`}
                  className="group rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-blue-300 p-5 transition-colors space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-950 group-hover:text-blue-700">
                      {rel.navTitle}
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 shrink-0" aria-hidden="true" />
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                    {rel.metaDescription}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FaqSection
        faqs={config.faqs}
        heading={`${config.navTitle} Questions`}
        subheading="Common questions from store teams and operational managers evaluating RationKart."
      />

      <DemoCtaSection
        heading={`See How RationKart Simplifies ${config.navTitle}`}
        defaultNeed={`Interested in ${config.navTitle.toLowerCase()} for our store operations.`}
      />
    </>
  );
}
