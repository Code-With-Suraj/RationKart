'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BookOpen, ArrowRight, Check } from 'lucide-react';
import { RESOURCE_ARTICLES, type ResourceArticle } from '@/lib/data';

export default function ResourceLibrary() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeArticle, setActiveArticle] = useState<ResourceArticle>(RESOURCE_ARTICLES[0]);

  const categories = ['All', ...Array.from(new Set(RESOURCE_ARTICLES.map((a) => a.category)))];

  const filtered =
    selectedCategory === 'All'
      ? RESOURCE_ARTICLES
      : RESOURCE_ARTICLES.filter((a) => a.category === selectedCategory);

  return (
    <div className="space-y-10">
      {/* Category Filter Bar */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-lg w-fit">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => {
              setSelectedCategory(cat);
              const nextList =
                cat === 'All'
                  ? RESOURCE_ARTICLES
                  : RESOURCE_ARTICLES.filter((a) => a.category === cat);
              if (nextList.length > 0 && !nextList.some((item) => item.id === activeArticle.id)) {
                setActiveArticle(nextList[0]);
              }
            }}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              selectedCategory === cat
                ? 'bg-white text-slate-950 shadow-xs'
                : 'text-slate-600 hover:text-slate-950'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Two-Column Editorial Library: Guide List + Full Reader */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-3">
          {filtered.map((article) => {
            const selected = article.id === activeArticle.id;
            return (
              <button
                key={article.id}
                type="button"
                onClick={() => setActiveArticle(article)}
                className={`w-full text-left rounded-xl border p-5 transition-colors cursor-pointer space-y-2 ${
                  selected
                    ? 'border-blue-600 bg-blue-50/40'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="text-xs text-slate-500 flex items-center gap-2">
                  <span className="font-semibold text-blue-700">{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>
                <h2 className="text-base font-bold text-slate-950 leading-snug">
                  {article.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {article.summary}
                </p>
              </button>
            );
          })}
        </div>

        <article className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
          <div className="space-y-3 border-b border-slate-200 pb-6">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <BookOpen className="w-4 h-4 text-blue-600" aria-hidden="true" />
              <span className="font-semibold text-blue-700">{activeArticle.category}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.readTime}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 leading-tight">
              {activeArticle.title}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {activeArticle.summary}
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50/80 p-5 space-y-2.5">
            <h3 className="text-xs font-bold text-slate-900">Key Operational Takeaways</h3>
            <ul className="space-y-2">
              {activeArticle.takeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            {activeArticle.sections.map((section) => (
              <div key={section.heading} className="space-y-2">
                <h3 className="text-lg font-bold text-slate-950">{section.heading}</h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {section.body}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-slate-600">
              Ready to put this workflow into practice with RationKart?
            </p>
            <Link
              href="/contact#demo-form"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap"
            >
              Book a Free Demo
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}
