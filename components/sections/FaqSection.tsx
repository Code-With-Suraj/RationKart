'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import JsonLd from '@/components/JsonLd';
import { buildFaqSchema } from '@/lib/seo';

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqSectionProps {
  faqs: FaqItem[];
  heading?: string;
  subheading?: string;
  includeSchema?: boolean;
}

export default function FaqSection({
  faqs,
  heading = 'Frequently Asked Questions',
  subheading = 'Clear answers about how RationKart handles store inventory, site material requests, approvals, receiving, returns, and reports.',
  includeSchema = true,
}: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 sm:py-24 bg-white border-b border-slate-200/80 scroll-mt-16">
      {includeSchema && <JsonLd data={buildFaqSchema(faqs)} />}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs font-semibold tracking-wider text-blue-700">
              Product Clarity
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-950">
              {heading}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {subheading}
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-slate-200 border-t border-b border-slate-200">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-sm"
                  >
                    <span className="text-base font-semibold text-slate-950 group-hover:text-blue-700 transition-colors">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-blue-600' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
