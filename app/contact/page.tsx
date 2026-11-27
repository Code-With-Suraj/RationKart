import type { Metadata } from 'next';
import {
  Check,
  Clock,
  Users,
  Layers,
  PhoneCall,
  MessageCircle,
  Mail,
  Globe,
  Code2,
} from 'lucide-react';
import { buildPageMetadata, CANONICAL_PRODUCT_DESCRIPTION } from '@/lib/seo';
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  DEVELOPER_PROFILE,
  buildQuickWhatsAppUrl,
} from '@/lib/contact';
import Breadcrumbs from '@/components/Breadcrumbs';
import DemoLeadForm from '@/components/DemoLeadForm';
import OperationalImage from '@/components/OperationalImage';

export const metadata: Metadata = buildPageMetadata({
  title: 'Book a Free Demo & Contact Sales – RationKart',
  description:
    'Schedule a live RationKart walkthrough for your central store and operational locations. See inventory management, site requests, approvals, receiving, and reports.',
  path: '/contact',
  keywords: [
    'Book RationKart Demo',
    'Store management software demo',
    'Inventory management software inquiry',
  ],
});

const WALKTHROUGH_AGENDA = [
  {
    icon: Layers,
    title: 'Central Store & Site Setup',
    detail: 'See how your existing Excel item master imports via CSV and links to multiple operational locations.',
  },
  {
    icon: Users,
    title: 'Role-Based Request & Approval Flow',
    detail: 'Walk through how site staff submit requisitions and how managers review, modify quantities, and approve.',
  },
  {
    icon: Clock,
    title: 'Inward, Returns & Closing Stock',
    detail: 'Explore supplier receiving vouchers, photo-documented returns, closing stock history, and CSV exports.',
  },
];

export default function ContactPage() {
  return (
    <section className="bg-gradient-to-b from-slate-50 via-white to-white py-14 sm:py-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: 'Home', path: '/' },
            { name: 'Book a Demo', path: '/contact' },
          ]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Context Column */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-semibold tracking-wider text-blue-700">
                Schedule Your Walkthrough
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-950 leading-[1.1]">
                Book a Free RationKart Demo
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                See how RationKart replaces WhatsApp requests, Excel stock sheets, and manual registers with one structured workflow from store to site.
              </p>

              {/* Direct Call & WhatsApp Contact Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <a
                  href={CONTACT_PHONE_HREF}
                  className="rounded-xl border border-slate-200 bg-white hover:border-blue-300 p-4 flex items-center gap-3.5 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    <PhoneCall className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-slate-500">Call Directly</div>
                    <div className="text-sm font-bold font-mono tabular-nums text-slate-950">
                      {CONTACT_PHONE_DISPLAY}
                    </div>
                  </div>
                </a>

                <a
                  href={buildQuickWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-emerald-200 bg-emerald-50/60 hover:bg-emerald-50 p-4 flex items-center gap-3.5 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#15803D] text-white flex items-center justify-center shrink-0">
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-emerald-800">WhatsApp Enquiry</div>
                    <div className="text-sm font-bold font-mono tabular-nums text-emerald-950">
                      {CONTACT_PHONE_DISPLAY}
                    </div>
                  </div>
                </a>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-sm font-bold text-slate-950">
                What We Cover in Your Live Demo
              </h2>
              <div className="space-y-3.5">
                {WALKTHROUGH_AGENDA.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-xl border border-slate-200 bg-white p-4 flex items-start gap-3.5"
                    >
                      <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-sm font-bold text-slate-950">{item.title}</h3>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <OperationalImage
              mediaKey="manufacturingSupplyStore"
              aspectClass="aspect-[16/10]"
              className="rounded-xl"
              showCaption
            />

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 space-y-2.5">
              <p className="text-xs font-bold text-slate-900">About RationKart</p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {CANONICAL_PRODUCT_DESCRIPTION}
              </p>
              <ul className="pt-2 flex flex-wrap gap-x-5 gap-y-1.5 text-xs font-medium text-slate-700">
                <li className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-teal-600" aria-hidden="true" />
                  Tailored to your operational locations
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-teal-600" aria-hidden="true" />
                  Live workflow walkthrough
                </li>
              </ul>
            </div>

            {/* Developer Profile & Technical Support */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3.5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#0B1324] text-blue-400 flex items-center justify-center shrink-0">
                    <Code2 className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      Developer &amp; Technical Support
                    </p>
                    <h2 className="text-sm font-bold text-slate-950">
                      {DEVELOPER_PROFILE.name}
                    </h2>
                    <p className="text-xs text-slate-600">
                      {DEVELOPER_PROFILE.role}
                    </p>
                  </div>
                </div>
                <span className="text-xs text-slate-400 whitespace-nowrap">
                  {DEVELOPER_PROFILE.copyright}
                </span>
              </div>

              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-600">
                <a
                  href={DEVELOPER_PROFILE.emailHref}
                  className="inline-flex items-center gap-1.5 hover:text-blue-600 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                  {DEVELOPER_PROFILE.email}
                </a>
                <a
                  href={DEVELOPER_PROFILE.phoneHref}
                  className="inline-flex items-center gap-1.5 font-mono tabular-nums hover:text-blue-600 transition-colors whitespace-nowrap"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                  {DEVELOPER_PROFILE.phoneDisplay}
                </a>
                <a
                  href={DEVELOPER_PROFILE.websiteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-blue-600 hover:text-blue-700 transition-colors whitespace-nowrap"
                >
                  <Globe className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  {DEVELOPER_PROFILE.websiteDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div id="demo-form" className="lg:col-span-6 lg:sticky lg:top-24 scroll-mt-24">
            <DemoLeadForm variant="light" />
          </div>
        </div>
      </div>
    </section>
  );
}
