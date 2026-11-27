import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import OperationalImage from '@/components/OperationalImage';
import {
  ClosingStockMiniUI,
  BulkCsvImportMiniUI,
  UserRolesMiniUI,
  AuditTrailMiniUI,
  RequestCommentsMiniUI,
} from '@/components/mockups/FeatureMiniMockups';

const MARQUEE_SPOTLIGHTS = [
  {
    index: '01 & 04',
    category: 'Inventory Management & Stock Availability',
    headline: 'Know What You Have. Before You Need It.',
    description:
      'Maintain a centralized item master with categories, units, quantities, and stock values. Check real-time stock availability while creating material requests so teams see warnings before over-ordering.',
    benefit:
      'Replace multiple spreadsheets with one searchable ledger featuring low-stock indicators, out-of-stock alerts, stock adjustments, and movement history.',
    bullets: [
      'Centralized item master with live valuation and stock status',
      'Instant low-stock and out-of-stock visibility',
      'Real-time available vs requested quantity checks during ordering',
      'Complete stock adjustment and movement history',
    ],
    href: '/inventory-management-software',
    linkLabel: 'Explore Inventory Management',
    mediaKey: 'storeManagerTablet' as const,
  },
  {
    index: '02 & 03',
    category: 'Site-Wise Requests & Approval Workflow',
    headline: 'Every Location Organized. Every Approval Accountable.',
    description:
      'Give operational teams a structured form to submit location-wise material requests with priority and notes. Managers review a clean approval queue to approve, reject, or adjust individual item quantities.',
    benefit:
      'Create a clear record of what every site requested, who reviewed it, and what quantity was authorized for dispatch.',
    bullets: [
      'Site selection, multi-item requisitions, priority levels, and drafts',
      'Dedicated pending approvals queue for managers and area managers',
      'Item-wise quantity modification without rejecting the entire request',
      'Previous request history visible by location',
    ],
    href: '/material-requisition-software',
    linkLabel: 'Explore Material Requisitions',
    secondaryHref: '/stock-request-approval-workflow',
    secondaryLabel: 'Approval Workflow',
    mediaKey: 'materialDispatchLoading' as const,
  },
  {
    index: '05 & 06',
    category: 'Stock Receiving & Return Management',
    headline: 'Know What Comes In — And Keep Returns Traceable.',
    description:
      'Record incoming supplier stock with supplier details, receiving dates, verified item quantities, and printable receiving vouchers. Track material returns from sites with reasons, supporting photos, and structured reviews.',
    benefit:
      'Maintain audit-ready inward and reverse-movement records so store balances reflect physical reality.',
    bullets: [
      'Supplier receiving logs with searchable receiving history',
      'Printable receiving vouchers for store filing and accounts',
      'Site return requests with clear reasons and condition photos',
      'Structured return review status from submission to verification',
    ],
    href: '/stock-receiving-software',
    linkLabel: 'Explore Stock Receiving',
    secondaryHref: '/return-management',
    secondaryLabel: 'Return Management',
    mediaKey: 'warehouseCentralStore' as const,
  },
];

export default function FeaturesShowcase() {
  return (
    <section id="features" className="py-20 sm:py-24 bg-white border-b border-slate-200/80 scroll-mt-16">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Header */}
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold tracking-wider text-blue-700">
            Core Platform Capabilities
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
            Everything Required to Run Store-to-Site Operations Cleanly
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Purpose-built workflows for store keepers, site teams, and operations managers — uniting inventory control, requisitions, approvals, receiving, returns, closing stock, and reporting.
          </p>
        </div>

        {/* Marquee Alternating Spotlights (Features 01-06) */}
        <div className="space-y-20">
          {MARQUEE_SPOTLIGHTS.map((item, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <div
                key={item.headline}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div className={`lg:col-span-6 space-y-5 ${reverse ? 'lg:order-2' : ''}`}>
                  <div className="text-xs font-medium text-slate-500 flex items-center gap-2">
                    <span className="font-mono tabular-nums font-semibold text-blue-700">
                      Features {item.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.category}</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                    {item.headline}
                  </h3>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {item.description}
                  </p>

                  <ul className="space-y-2.5 pt-1">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 text-sm text-slate-800">
                        <Check className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="text-xs sm:text-sm text-slate-600 pt-2 border-t border-slate-100">
                    <span className="font-semibold text-slate-900">Business benefit: </span>
                    {item.benefit}
                  </p>

                  <div className="flex flex-wrap items-center gap-5 pt-1">
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
                    >
                      {item.linkLabel}
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    {item.secondaryHref && item.secondaryLabel && (
                      <Link
                        href={item.secondaryHref}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-slate-950 transition-colors"
                      >
                        {item.secondaryLabel}
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </div>

                <div className={`lg:col-span-6 ${reverse ? 'lg:order-1' : ''}`}>
                  <OperationalImage
                    mediaKey={item.mediaKey}
                    aspectClass="aspect-[4/3]"
                    className="rounded-xl"
                    showCaption
                  />
                </div>
              </div>
            );
          })}

          {/* Spotlight 4: Features 07 & 08 — Closing Stock + Reports & Exports */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 lg:order-2 space-y-5">
              <div className="text-xs font-medium text-slate-500 flex items-center gap-2">
                <span className="font-mono tabular-nums font-semibold text-blue-700">
                  Features 07 &amp; 08
                </span>
                <span aria-hidden="true">·</span>
                <span>Closing Stock &amp; Operational Reports</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                Make Closing Stock Easier to Track. Turn Records Into Useful Reports.
              </h3>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Record closing stock by operational location and date while preserving full historical snapshots. Filter request and return reports by date or status and export clean CSV files whenever management needs them.
              </p>

              <ul className="space-y-2.5 pt-1">
                {[
                  'Location-wise and date-wise closing stock entries with history',
                  'Summary metrics alongside detailed request and return tables',
                  'Flexible date range, site, and approval status filters',
                  'One-click CSV export for accounts and management reviews',
                ].map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5 text-sm text-slate-800">
                    <Check className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-1">
                <Link
                  href="/multi-location-inventory-management"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
                >
                  Explore Multi-Location Management
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 lg:order-1">
              <ClosingStockMiniUI />
            </div>
          </div>
        </div>

        {/* Features 09 – 12: Operational Governance & Onboarding Grid */}
        <div className="pt-12 border-t border-slate-200 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold tracking-wider text-blue-700">
              Built for Teams &amp; Governance
            </p>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
              Faster Onboarding, Clear Permissions, and Complete Accountability
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Feature 09: Bulk CSV Import */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between gap-5">
              <div className="space-y-2">
                <div className="text-xs font-mono tabular-nums font-semibold text-blue-700">
                  09. Bulk CSV Import
                </div>
                <h4 className="text-lg font-bold text-slate-950">
                  Bring Your Inventory Into RationKart Faster.
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Import existing stock sheets using CSV files with downloadable templates, row previews, automatic error detection, and clear import status.
                </p>
              </div>
              <BulkCsvImportMiniUI />
            </div>

            {/* Feature 10: User Roles */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between gap-5">
              <div className="space-y-2">
                <div className="text-xs font-mono tabular-nums font-semibold text-blue-700">
                  10. User Roles
                </div>
                <h4 className="text-lg font-bold text-slate-950">
                  Give Teams Access to What They Need.
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Organize your workforce around clear operational responsibilities across Admin, Manager, Area Manager, Store Keeper, Staff, and Viewer roles.
                </p>
              </div>
              <UserRolesMiniUI />
            </div>

            {/* Feature 11: Audit Trail */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between gap-5">
              <div className="space-y-2">
                <div className="text-xs font-mono tabular-nums font-semibold text-blue-700">
                  11. Audit Trail
                </div>
                <h4 className="text-lg font-bold text-slate-950">
                  Know What Happened. And When.
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Maintain a chronological record of material requests, approvals, stock adjustments, receiving vouchers, and returns to strengthen accountability.
                </p>
              </div>
              <AuditTrailMiniUI />
            </div>

            {/* Feature 12: Comments & Team Collaboration */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between gap-5">
              <div className="space-y-2">
                <div className="text-xs font-mono tabular-nums font-semibold text-blue-700">
                  12. Comments &amp; Team Collaboration
                </div>
                <h4 className="text-lg font-bold text-slate-950">
                  Keep Discussions Connected to the Request.
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Discuss specific material requisitions with inline comments, @mentions, notifications, and preserved discussion history — instead of hunting through separate chat apps.
                </p>
              </div>
              <RequestCommentsMiniUI />
            </div>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-slate-50 border border-slate-200 px-6 py-5">
            <div>
              <h4 className="text-base font-bold text-slate-950">
                Want to see these workflows configured for your store structure?
              </h4>
              <p className="text-sm text-slate-600">
                Walk through inventory, site requests, approvals, receiving, and reports with our product team.
              </p>
            </div>
            <Link
              href="/contact#demo-form"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap"
            >
              Book a Free Demo
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
