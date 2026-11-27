'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import HeroDashboardMockup from '@/components/mockups/HeroDashboardMockup';

const VALUE_HIGHLIGHTS = [
  'Inventory Visibility',
  'Site-Wise Requests',
  'Approval Workflows',
  'Stock Movement Tracking',
];

export default function HeroSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50/90 via-white to-white border-b border-slate-200/80">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <p className="text-xs font-semibold tracking-wider text-blue-700">
              Store &amp; Inventory Operations Platform
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-slate-950 leading-[1.08]">
              Store Se Site Tak.{' '}
              <span className="text-blue-600">Everything Under Control.</span>
            </h1>

            <p className="text-base sm:text-lg font-medium text-slate-800 leading-snug">
              Simplify store &amp; inventory management across every location — manage material requests, approvals, stock receiving, returns, and closing stock from one connected platform.
            </p>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Stop managing stock through spreadsheets, WhatsApp messages, and disconnected registers. RationKart gives your store team and operational sites a structured digital workflow with complete operational visibility.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/contact#demo-form"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-600"
              >
                Book a Free Demo
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <Link
                href="/#features"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:border-slate-400 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
              >
                Explore Features
              </Link>
            </div>

            {/* Clean Unboxed Trust/Value Highlights */}
            <div className="pt-4 border-t border-slate-200/80">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-slate-600">
                {VALUE_HIGHLIGHTS.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-3">
                    <span>{item}</span>
                    {idx < VALUE_HIGHLIGHTS.length - 1 && (
                      <span className="text-slate-300" aria-hidden="true">·</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Centerpiece Interactive Dashboard */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <HeroDashboardMockup />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
