import { Check, PhoneCall, MessageCircle } from 'lucide-react';
import DemoLeadForm from '@/components/DemoLeadForm';
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  buildQuickWhatsAppUrl,
} from '@/lib/contact';

interface DemoCtaSectionProps {
  heading?: string;
  subheading?: string;
  defaultNeed?: string;
}

export default function DemoCtaSection({
  heading = 'Ready to Bring Your Store Operations Under Control?',
  subheading = 'Move beyond scattered spreadsheets, WhatsApp requests, and manual stock registers. See how RationKart organizes inventory, material requests, approvals, stock receiving, returns, and reporting.',
  defaultNeed = '',
}: DemoCtaSectionProps) {
  return (
    <section
      id="book-demo"
      className="relative overflow-hidden bg-[#0B1324] text-white py-20 sm:py-24 scroll-mt-16"
    >
      {/* Subtle Architectural Blue Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 w-[560px] h-[560px] rounded-full bg-blue-600/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-0 w-[440px] h-[440px] rounded-full bg-teal-500/10 blur-3xl"
      />

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Narrative & Product Preview Summary */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold tracking-wider text-blue-400">
              Live Product Walkthrough
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-white leading-[1.12]">
              {heading}
            </h2>
            <p className="text-base text-slate-300 leading-relaxed max-w-xl">
              {subheading}
            </p>

            <ul className="space-y-3 pt-2">
              {[
                'See live site-to-store requisition and approval workflows',
                'Review how your existing Excel stock sheets import via CSV',
                'Map Admin, Manager, Area Manager, Store Keeper, and Staff roles',
                'Explore stock receiving vouchers, return photos, and closing stock',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-200">
                  <Check className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Compact Dark UI Summary Snapshot */}
            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 space-y-3 max-w-lg">
              <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-2.5">
                <span className="font-semibold text-slate-200">Store Se Site Tak · Connected Modules</span>
                <span className="font-mono tabular-nums">All-in-One</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs text-slate-300">
                <div>Inventory Master</div>
                <div>Site Requests</div>
                <div>Approvals</div>
                <div>Stock Receiving</div>
                <div>Returns</div>
                <div>Closing Stock</div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href={CONTACT_PHONE_HREF}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors whitespace-nowrap font-mono tabular-nums"
              >
                <PhoneCall className="w-4 h-4 text-blue-400" aria-hidden="true" />
                {CONTACT_PHONE_DISPLAY}
              </a>
              <a
                href={buildQuickWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                WhatsApp Enquiry
              </a>
            </div>
          </div>

          {/* Right Demo Lead Form */}
          <div className="lg:col-span-6">
            <DemoLeadForm variant="dark" defaultNeed={defaultNeed} />
          </div>
        </div>
      </div>
    </section>
  );
}
