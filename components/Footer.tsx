import Link from 'next/link';
import { PhoneCall, MessageCircle } from 'lucide-react';
import { CANONICAL_PRODUCT_DESCRIPTION } from '@/lib/seo';
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  DEVELOPER_PROFILE,
  buildQuickWhatsAppUrl,
} from '@/lib/contact';

const PRODUCT_LINKS = [
  { label: 'Inventory Management Software', href: '/inventory-management-software' },
  { label: 'Material Requisition Software', href: '/material-requisition-software' },
  { label: 'Stock Receiving Software', href: '/stock-receiving-software' },
  { label: 'Stock Request Approval Workflow', href: '/stock-request-approval-workflow' },
  { label: 'Return Management', href: '/return-management' },
  { label: 'Multi-Location Inventory Management', href: '/multi-location-inventory-management' },
];

const COMPANY_LINKS = [
  { label: 'How RationKart Works', href: '/#how-it-works' },
  { label: 'Product Walkthrough', href: '/#product-showcase' },
  { label: 'Industries', href: '/industries' },
  { label: 'Operational Resources', href: '/resources' },
  { label: 'Frequently Asked Questions', href: '/#faq' },
  { label: 'Book a Free Demo', href: '/contact#demo-form' },
];

export default function Footer() {
  return (
    <footer className="bg-[#0B1324] text-slate-300 border-t border-slate-800/80">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <Link
              href="/"
              className="inline-block text-xl font-bold tracking-tight text-white"
              style={{ fontFamily: 'var(--font-jakarta)' }}
            >
              Ration<span className="text-blue-400">Kart</span>
            </Link>
            <p className="text-sm font-medium text-slate-200">
              Store Se Site Tak. Everything Under Control.
            </p>
            <p className="text-sm leading-relaxed text-slate-400 max-w-md">
              {CANONICAL_PRODUCT_DESCRIPTION}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4 text-sm">
              <a
                href={CONTACT_PHONE_HREF}
                className="inline-flex items-center gap-2 font-mono tabular-nums text-white hover:text-blue-400 transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                {CONTACT_PHONE_DISPLAY}
              </a>
              <span className="text-slate-600" aria-hidden="true">·</span>
              <a
                href={buildQuickWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                WhatsApp Enquiry
              </a>
            </div>
          </div>

          {/* Capabilities / SEO Pages */}
          <div className="md:col-span-4">
            <h2 className="text-sm font-semibold text-white mb-4">Platform Modules</h2>
            <ul className="space-y-2.5">
              {PRODUCT_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation & Demo */}
          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-white mb-4">Explore</h2>
            <ul className="space-y-2.5">
              {COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Developer Profile & Technical Support Strip */}
        <div className="mt-14 pt-6 border-t border-slate-800/90 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="text-slate-500">Developed by</span>
            <a
              href={DEVELOPER_PROFILE.websiteHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white hover:text-blue-400 transition-colors"
            >
              {DEVELOPER_PROFILE.name}
            </a>
            <span className="text-slate-600" aria-hidden="true">·</span>
            <span className="text-slate-300">{DEVELOPER_PROFILE.role}</span>
            <span className="text-slate-600" aria-hidden="true">·</span>
            <span className="text-slate-400">{DEVELOPER_PROFILE.copyright}</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="text-slate-500">Support:</span>
            <a
              href={DEVELOPER_PROFILE.emailHref}
              className="text-slate-300 hover:text-white transition-colors"
            >
              {DEVELOPER_PROFILE.email}
            </a>
            <span className="text-slate-600" aria-hidden="true">·</span>
            <a
              href={DEVELOPER_PROFILE.phoneHref}
              className="font-mono tabular-nums text-slate-300 hover:text-white transition-colors whitespace-nowrap"
            >
              {DEVELOPER_PROFILE.phoneDisplay}
            </a>
            <span className="text-slate-600" aria-hidden="true">·</span>
            <a
              href={DEVELOPER_PROFILE.websiteHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 font-medium transition-colors whitespace-nowrap"
            >
              {DEVELOPER_PROFILE.websiteDisplay}
            </a>
          </div>
        </div>

        <div className="mt-5 pt-5 border-t border-slate-800/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} RationKart. Store &amp; Inventory Management Software.</p>
          <div className="flex items-center gap-5">
            <Link href="/contact" className="hover:text-slate-200 transition-colors">
              Contact Sales
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/resources" className="hover:text-slate-200 transition-colors">
              Documentation &amp; Guides
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
