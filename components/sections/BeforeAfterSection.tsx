import Link from 'next/link';
import { Check, Minus, ArrowRight } from 'lucide-react';
import { BEFORE_AFTER_COMPARISON, WHY_RATIONKART_PILLARS } from '@/lib/data';

export default function BeforeAfterSection() {
  return (
    <section className="py-20 sm:py-24 bg-slate-50/70 border-b border-slate-200/80">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Before vs After Comparison */}
        <div className="space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-wider text-blue-700">
              Operational Shift
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
              What Changes When You Move From Manual Tracking to RationKart
            </h2>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            {/* Desktop Header Row */}
            <div className="hidden md:grid grid-cols-12 border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
              <div className="col-span-2 px-6 py-3.5">Operation</div>
              <div className="col-span-5 px-6 py-3.5 border-l border-slate-200">
                Without RationKart
              </div>
              <div className="col-span-5 px-6 py-3.5 border-l border-slate-200 bg-[#0B1324] text-white">
                With RationKart
              </div>
            </div>

            <div className="divide-y divide-slate-200/80">
              {BEFORE_AFTER_COMPARISON.map((row) => (
                <div
                  key={row.context}
                  className="grid grid-cols-1 md:grid-cols-12 text-sm items-stretch"
                >
                  <div className="md:col-span-2 px-5 sm:px-6 pt-4 md:py-4 font-semibold text-slate-900 flex items-center">
                    {row.context}
                  </div>
                  <div className="md:col-span-5 px-5 sm:px-6 py-2.5 md:py-4 md:border-l border-slate-200 text-slate-600 flex items-center gap-2.5">
                    <Minus className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                    <span>
                      <span className="md:hidden text-xs font-semibold text-slate-400 block">
                        Without RationKart
                      </span>
                      {row.without}
                    </span>
                  </div>
                  <div className="md:col-span-5 px-5 sm:px-6 pb-4 pt-2 md:py-4 md:border-l border-slate-200 bg-blue-50/40 text-slate-950 font-medium flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-teal-600 shrink-0" aria-hidden="true" />
                    <span>
                      <span className="md:hidden text-xs font-semibold text-blue-700 block">
                        With RationKart
                      </span>
                      {row.withRationKart}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Why RationKart — 4 Value Pillars */}
        <div className="space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-xs font-semibold tracking-wider text-blue-700">
                Why RationKart
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
                More Than an Inventory Register.
              </h2>
            </div>
            <Link
              href="/contact#demo-form"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap self-start md:self-auto"
            >
              Book a Free Demo
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_RATIONKART_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="rounded-xl border border-slate-200 bg-white p-6 space-y-3"
              >
                <div className="font-mono tabular-nums text-xs font-semibold text-blue-700">
                  {pillar.number}.
                </div>
                <h3 className="text-lg font-bold text-slate-950">{pillar.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
