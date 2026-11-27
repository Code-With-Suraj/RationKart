import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { INDUSTRIES } from '@/lib/data';
import OperationalImage from '@/components/OperationalImage';

export default function IndustriesSection() {
  const [featured, ...rest] = INDUSTRIES;

  return (
    <section className="py-20 sm:py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-wider text-blue-700">
              Industries We Serve
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
              Designed for Businesses Where Stock Moves Every Day.
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Whenever a central store supplies multiple active locations, RationKart keeps material requirements, approvals, and stock movement organized.
            </p>
          </div>
          <Link
            href="/industries"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors whitespace-nowrap"
          >
            Explore All Industries
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Asymmetric Editorial Showcase: 1 Lead Spotlight + 4 Grid Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7">
            <OperationalImage
              mediaKey={featured.mediaKey}
              aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[340px]"
              className="rounded-xl"
            />
          </div>
          <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <p className="text-xs font-medium text-slate-500">Primary Operational Fit</p>
              <h3 className="text-2xl font-bold tracking-tight text-slate-950">
                {featured.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {featured.summary}
              </p>
              <p className="text-sm text-slate-700 leading-relaxed pt-1">
                {featured.solution}
              </p>
            </div>
            <div className="space-y-4 pt-4 border-t border-slate-200">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-600">
                {featured.workflows.map((wf, idx) => (
                  <span key={wf} className="inline-flex items-center gap-2.5">
                    <span>{wf}</span>
                    {idx < featured.workflows.length - 1 && (
                      <span className="text-slate-300" aria-hidden="true">·</span>
                    )}
                  </span>
                ))}
              </div>
              <Link
                href="/contact#demo-form"
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                Book a Free Demo
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {rest.map((industry) => (
            <article
              key={industry.id}
              className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between"
            >
              <div>
                <OperationalImage
                  mediaKey={industry.mediaKey}
                  aspectClass="aspect-[4/3]"
                  className="border-0 border-b border-slate-200"
                />
                <div className="p-5 space-y-2.5">
                  <h3 className="text-base font-bold text-slate-950">
                    {industry.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {industry.summary}
                  </p>
                </div>
              </div>
              <div className="px-5 pb-5 pt-2 border-t border-slate-100 text-xs text-slate-500">
                {industry.workflows.join(' · ')}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
