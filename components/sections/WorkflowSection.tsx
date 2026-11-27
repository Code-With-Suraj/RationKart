'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  FilePlus2,
  CheckSquare,
  Package,
  Truck,
  RotateCcw,
  BarChart3,
  ArrowRight,
  ChevronRight,
} from 'lucide-react';
import { WORKFLOW_STEPS } from '@/lib/data';

const STEP_ICONS = {
  request: FilePlus2,
  review: CheckSquare,
  stock: Package,
  receive: Truck,
  returns: RotateCcw,
  report: BarChart3,
} as const;

const STEP_PREVIEWS: Record<
  string,
  { heading: string; rows: { label: string; value: string; status: string }[] }
> = {
  request: {
    heading: 'REQ-4082 · Andheri Central Kitchen',
    rows: [
      { label: 'Refined Sunflower Oil 15L', value: '12 Tins', status: 'Urgent' },
      { label: 'Toor Dal Grade-A 10kg', value: '10 Bags', status: 'In Stock' },
      { label: 'Food Grade Container 750ml', value: '30 Packs', status: 'In Stock' },
    ],
  },
  review: {
    heading: 'Manager Approval · Vikram Mehta',
    rows: [
      { label: 'Refined Sunflower Oil 15L', value: 'Adjusted: 8 Tins', status: 'Approved' },
      { label: 'Toor Dal Grade-A 10kg', value: 'Approved: 10 Bags', status: 'Approved' },
      { label: 'Request Comment', value: 'Dispatch via morning van', status: '@StoreTeam' },
    ],
  },
  stock: {
    heading: 'Central Store Inventory Ledger',
    rows: [
      { label: 'Total Active SKUs', value: '418 Items', status: '12 Categories' },
      { label: 'Low-Stock Items', value: '2 Items', status: 'Reorder Flag' },
      { label: 'Stock Adjustment Log', value: 'Recorded by A. Patil', status: 'Audited' },
    ],
  },
  receive: {
    heading: 'Stock Receiving · Voucher #GRN-1924',
    rows: [
      { label: 'Supplier', value: 'Mahavir Agro Traders', status: '25 Nov 2026' },
      { label: 'Basmati Rice 25kg Bag', value: '+25 Bags', status: 'Verified' },
      { label: 'Receiving Voucher', value: 'Printable GRN Ready', status: 'Archived' },
    ],
  },
  returns: {
    heading: 'Material Return · RET-318 (Thane Unit)',
    rows: [
      { label: 'Refined Sunflower Oil 15L', value: '3 Tins Returned', status: 'Damaged Seal' },
      { label: 'Supporting Photos', value: '2 Photos Attached', status: 'Uploaded' },
      { label: 'Store Inspection', value: 'Pending Verification', status: 'Under Review' },
    ],
  },
  report: {
    heading: 'Operational Reports & Closing Stock',
    rows: [
      { label: 'Monthly Site Requests', value: '68 Requests', status: '64 Approved' },
      { label: 'Closing Stock Snapshots', value: '6 Locations Updated', status: 'Current Week' },
      { label: 'Data Export', value: 'Filtered CSV Download', status: 'Ready' },
    ],
  },
};

export default function WorkflowSection() {
  const [activeKey, setActiveKey] = useState<string>(WORKFLOW_STEPS[0].key);
  const currentStep = WORKFLOW_STEPS.find((s) => s.key === activeKey) ?? WORKFLOW_STEPS[0];
  const preview = STEP_PREVIEWS[currentStep.key];

  return (
    <section id="how-it-works" className="py-20 sm:py-24 bg-slate-50/70 border-b border-slate-200/80 scroll-mt-16">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-wider text-blue-700">
              How RationKart Works
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
              From Material Request to Stock Visibility
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Every step of your store-to-site cycle connects cleanly — eliminating manual handoffs between site teams, approvers, and store keepers.
            </p>
          </div>
          <Link
            href="/contact#demo-form"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap self-start lg:self-auto"
          >
            Book a Free Demo
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Connected 6-Step Horizontal Flow on Desktop / Vertical Stack on Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-3">
          {WORKFLOW_STEPS.map((step, index) => {
            const Icon = STEP_ICONS[step.key as keyof typeof STEP_ICONS];
            const isActive = step.key === activeKey;
            return (
              <div key={step.key} className="relative flex items-stretch">
                <button
                  type="button"
                  onClick={() => setActiveKey(step.key)}
                  aria-pressed={isActive}
                  className={`w-full text-left rounded-xl border p-4 transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                    isActive
                      ? 'bg-[#0B1324] border-[#0B1324] text-white'
                      : 'bg-white border-slate-200 text-slate-900 hover:border-blue-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono tabular-nums text-xs font-semibold ${
                        isActive ? 'text-blue-400' : 'text-slate-400'
                      }`}
                    >
                      Step {step.number}
                    </span>
                    <Icon
                      className={`w-4 h-4 ${isActive ? 'text-teal-400' : 'text-blue-600'}`}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm font-bold leading-snug">{step.title}</div>
                    <p
                      className={`text-xs leading-relaxed ${
                        isActive ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {step.description}
                    </p>
                  </div>
                </button>
                {index < WORKFLOW_STEPS.length - 1 && (
                  <ChevronRight
                    className="hidden lg:block w-4 h-4 text-slate-300 absolute -right-3.5 top-1/2 -translate-y-1/2 z-10 pointer-events-none"
                    aria-hidden="true"
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Interactive Selected Step Operational Preview */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-3">
            <div className="font-mono tabular-nums text-xs font-semibold text-blue-700">
              Step {currentStep.number} · {currentStep.shortTitle}
            </div>
            <h3 className="text-2xl font-bold tracking-tight text-slate-950">
              {currentStep.title}
            </h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {currentStep.description}
            </p>
            <p className="text-sm font-medium text-slate-900 pt-1">
              Operational outcome: <span className="font-normal text-slate-600">{currentStep.outcome}</span>
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-lg border border-slate-200 bg-slate-50/70 overflow-hidden">
              <div className="px-4 py-2.5 bg-[#0B1324] text-white text-xs font-semibold flex items-center justify-between">
                <span>{preview.heading}</span>
                <span className="font-mono text-slate-400">Live Workflow View</span>
              </div>
              <div className="divide-y divide-slate-200/80 bg-white">
                {preview.rows.map((row) => (
                  <div
                    key={row.label}
                    className="px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm"
                  >
                    <span className="font-medium text-slate-900">{row.label}</span>
                    <div className="flex items-center gap-3 font-mono tabular-nums text-xs">
                      <span className="text-slate-700">{row.value}</span>
                      <span className="text-slate-300" aria-hidden="true">·</span>
                      <span className="font-semibold text-teal-700">{row.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
