'use client';

import { useState, useMemo, type FormEvent } from 'react';
import {
  CheckCircle2,
  Loader2,
  AlertCircle,
  MessageCircle,
  PhoneCall,
  Copy,
  Check,
  ExternalLink,
} from 'lucide-react';
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  buildEnquiryWhatsAppMessage,
  buildWhatsAppUrl,
  type EnquiryFormFields,
} from '@/lib/contact';

interface DemoLeadFormProps {
  variant?: 'light' | 'dark';
  defaultNeed?: string;
}

const BUSINESS_TYPES = [
  'Multi-Location Business',
  'Food & Catering Operations',
  'Central Kitchen / Cloud Kitchen',
  'Manufacturing & Production',
  'Hospitality & Facilities',
  'Retail / Distribution Store',
  'Other Operations',
];

const LOCATION_COUNTS = [
  '1 – 3 Locations',
  '4 – 10 Locations',
  '11 – 25 Locations',
  '26 – 50 Locations',
  '50+ Locations',
];

interface SavedSubmission {
  referenceId: string;
  fullName: string;
  companyName: string;
  whatsappUrl: string;
  whatsappMessage: string;
}

const STORAGE_KEY = 'rationkart_saved_enquiries';

export default function DemoLeadForm({
  variant = 'light',
  defaultNeed = '',
}: DemoLeadFormProps) {
  const [formData, setFormData] = useState<EnquiryFormFields>({
    fullName: '',
    companyName: '',
    phone: '',
    workEmail: '',
    businessType: '',
    locationCount: '',
    managementNeed: defaultNeed,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [copied, setCopied] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<SavedSubmission | null>(null);

  const isDark = variant === 'dark';

  const hasAnyTypedInput = Boolean(
    formData.fullName.trim() ||
      formData.companyName.trim() ||
      formData.phone.trim() ||
      formData.workEmail.trim() ||
      formData.businessType ||
      formData.locationCount ||
      formData.managementNeed.trim()
  );

  // Updates live as the user types so filled form data can be sent to WhatsApp immediately
  const liveWhatsAppMessage = useMemo(
    () => buildEnquiryWhatsAppMessage(formData),
    [formData]
  );
  const liveWhatsAppUrl = useMemo(
    () => buildWhatsAppUrl(liveWhatsAppMessage),
    [liveWhatsAppMessage]
  );

  const labelClass = isDark
    ? 'block text-xs font-medium text-slate-300 mb-1.5'
    : 'block text-xs font-medium text-slate-700 mb-1.5';

  const inputClass = (hasErr: boolean) =>
    `w-full px-3.5 py-2.5 text-sm rounded-lg border transition-colors focus:outline-none focus:ring-2 ${
      isDark
        ? `bg-slate-900/80 text-white placeholder:text-slate-500 ${
            hasErr
              ? 'border-red-400 focus:ring-red-400/30'
              : 'border-slate-700 focus:border-blue-400 focus:ring-blue-500/30'
          }`
        : `bg-white text-slate-900 placeholder:text-slate-400 ${
            hasErr
              ? 'border-red-500 focus:ring-red-500/20'
              : 'border-slate-300 focus:border-blue-600 focus:ring-blue-600/20'
          }`
    }`;

  function saveToBrowserHistory(record: SavedSubmission) {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      const list = Array.isArray(parsed) ? parsed : [];
      list.unshift({
        ...record,
        ...formData,
        savedAt: new Date().toISOString(),
      });
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 20)));
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }

  function triggerWhatsAppLink(url: string) {
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  }

  async function handleCopy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be unavailable in restricted frames
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitError('');

    const clientErrors: Record<string, string> = {};
    if (formData.fullName.trim().length < 2) {
      clientErrors.fullName = 'Please enter your full name.';
    }
    if (formData.companyName.trim().length < 2) {
      clientErrors.companyName = 'Please enter your company name.';
    }
    if (!/^[+\d\s()-]{7,20}$/.test(formData.phone.trim())) {
      clientErrors.phone = 'Please enter a valid phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.workEmail.trim())) {
      clientErrors.workEmail = 'Please enter a valid work email.';
    }
    if (!formData.businessType) {
      clientErrors.businessType = 'Select a business type.';
    }
    if (!formData.locationCount) {
      clientErrors.locationCount = 'Select number of locations.';
    }
    if (formData.managementNeed.trim().length < 5) {
      clientErrors.managementNeed = 'Briefly share what you want to manage.';
    }

    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const res = await fetch('/api/demo-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const json = await res.json();

      if (!res.ok || !json.ok) {
        if (json.errors) setErrors(json.errors);
        setSubmitError(json.message || 'Please check the form fields and try again.');
        setSubmitting(false);
        return;
      }

      const whatsappMessage =
        json.whatsappMessage || buildEnquiryWhatsAppMessage(formData, json.referenceId);
      const whatsappUrl = json.whatsappUrl || buildWhatsAppUrl(whatsappMessage);

      const savedRecord: SavedSubmission = {
        referenceId: json.referenceId,
        fullName: formData.fullName.trim(),
        companyName: formData.companyName.trim(),
        whatsappUrl,
        whatsappMessage,
      };

      saveToBrowserHistory(savedRecord);
      setSubmittedRef(savedRecord);

      // Immediately open pre-filled WhatsApp enquiry on submit
      triggerWhatsAppLink(whatsappUrl);
    } catch {
      setSubmitError('Network issue while saving your enquiry. You can still send it directly on WhatsApp below.');
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedRef) {
    return (
      <div
        className={`rounded-xl border p-6 sm:p-8 space-y-5 ${
          isDark
            ? 'bg-[#101B33] border-slate-700 text-white'
            : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-teal-600/15 text-teal-600 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <h3 className="text-lg font-bold tracking-tight">
              Enquiry Saved &amp; Ready on WhatsApp
            </h3>
            <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              Thank you, <span className="font-semibold">{submittedRef.fullName}</span>. Your demo request for{' '}
              <span className="font-semibold">{submittedRef.companyName}</span> has been saved. Complete sending your pre-filled enquiry on WhatsApp to{' '}
              <span className="font-mono tabular-nums font-semibold">{CONTACT_PHONE_DISPLAY}</span>.
            </p>
            <div className={`pt-1 flex flex-wrap items-center gap-3 text-xs font-mono tabular-nums ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              <span>Reference: {submittedRef.referenceId}</span>
              <span aria-hidden="true">·</span>
              <span>Saved</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href={submittedRef.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            Send on WhatsApp ({CONTACT_PHONE_DISPLAY})
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => handleCopy(submittedRef.whatsappMessage)}
            className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
              isDark
                ? 'border-slate-700 text-slate-200 hover:bg-slate-800'
                : 'border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-teal-600" aria-hidden="true" />
                Copied Enquiry
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                Copy Details
              </>
            )}
          </button>
        </div>

        <div className={`pt-3 border-t flex flex-wrap items-center justify-between gap-3 text-xs ${isDark ? 'border-slate-800 text-slate-400' : 'border-slate-100 text-slate-500'}`}>
          <a
            href={CONTACT_PHONE_HREF}
            className={`inline-flex items-center gap-1.5 font-medium ${isDark ? 'text-slate-300 hover:text-white' : 'text-slate-700 hover:text-slate-950'}`}
          >
            <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
            Or call directly: <span className="font-mono tabular-nums">{CONTACT_PHONE_DISPLAY}</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedRef(null);
              setFormData({
                fullName: '',
                companyName: '',
                phone: '',
                workEmail: '',
                businessType: '',
                locationCount: '',
                managementNeed: '',
              });
            }}
            className={`font-semibold underline underline-offset-4 cursor-pointer ${
              isDark ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'
            }`}
          >
            Submit another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`rounded-xl border p-6 sm:p-8 space-y-4 ${
        isDark
          ? 'bg-[#101B33] border-slate-800'
          : 'bg-white border-slate-200'
      }`}
    >
      <div className="space-y-1 pb-2">
        <h3 className={`text-lg font-bold tracking-tight ${isDark ? 'text-white' : 'text-slate-950'}`}>
          Book Your Free Demo
        </h3>
        <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
          Fill the form below — your enquiry is saved automatically and synced live for WhatsApp ({CONTACT_PHONE_DISPLAY}).
        </p>
      </div>

      {submitError && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700"
        >
          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="rk-full-name" className={labelClass}>
            Full Name *
          </label>
          <input
            id="rk-full-name"
            name="fullName"
            type="text"
            autoComplete="name"
            placeholder="Rajesh Sharma"
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            className={inputClass(Boolean(errors.fullName))}
          />
          {errors.fullName && <p className="mt-1 text-xs text-red-500">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="rk-company" className={labelClass}>
            Company Name *
          </label>
          <input
            id="rk-company"
            name="companyName"
            type="text"
            autoComplete="organization"
            placeholder="Aarav Hospitality Pvt. Ltd."
            value={formData.companyName}
            onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
            className={inputClass(Boolean(errors.companyName))}
          />
          {errors.companyName && <p className="mt-1 text-xs text-red-500">{errors.companyName}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="rk-phone" className={labelClass}>
            Phone Number *
          </label>
          <input
            id="rk-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98200 12345"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className={inputClass(Boolean(errors.phone))}
          />
          {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="rk-email" className={labelClass}>
            Work Email *
          </label>
          <input
            id="rk-email"
            name="workEmail"
            type="email"
            autoComplete="email"
            placeholder="rajesh@company.in"
            value={formData.workEmail}
            onChange={(e) => setFormData({ ...formData, workEmail: e.target.value })}
            className={inputClass(Boolean(errors.workEmail))}
          />
          {errors.workEmail && <p className="mt-1 text-xs text-red-500">{errors.workEmail}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="rk-business-type" className={labelClass}>
            Business Type *
          </label>
          <select
            id="rk-business-type"
            name="businessType"
            value={formData.businessType}
            onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
            className={inputClass(Boolean(errors.businessType))}
          >
            <option value="">Select industry</option>
            {BUSINESS_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.businessType && <p className="mt-1 text-xs text-red-500">{errors.businessType}</p>}
        </div>

        <div>
          <label htmlFor="rk-locations" className={labelClass}>
            Number of Locations *
          </label>
          <select
            id="rk-locations"
            name="locationCount"
            value={formData.locationCount}
            onChange={(e) => setFormData({ ...formData, locationCount: e.target.value })}
            className={inputClass(Boolean(errors.locationCount))}
          >
            <option value="">Select locations</option>
            {LOCATION_COUNTS.map((count) => (
              <option key={count} value={count}>
                {count}
              </option>
            ))}
          </select>
          {errors.locationCount && <p className="mt-1 text-xs text-red-500">{errors.locationCount}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="rk-need" className={labelClass}>
          What are you looking to manage? *
        </label>
        <textarea
          id="rk-need"
          name="managementNeed"
          rows={3}
          placeholder="E.g., Central store inventory, daily site material requests, manager approvals, and closing stock across 8 locations."
          value={formData.managementNeed}
          onChange={(e) => setFormData({ ...formData, managementNeed: e.target.value })}
          className={inputClass(Boolean(errors.managementNeed))}
        />
        {errors.managementNeed && <p className="mt-1 text-xs text-red-500">{errors.managementNeed}</p>}
      </div>

      {/* Live WhatsApp Sync Bar — updates in real time as the visitor fills the form */}
      {hasAnyTypedInput && (
        <div
          className={`rounded-lg border p-3.5 space-y-2 text-xs ${
            isDark
              ? 'bg-slate-900/70 border-slate-700/90 text-slate-300'
              : 'bg-slate-50 border-slate-200 text-slate-700'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className={`font-semibold inline-flex items-center gap-1.5 ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`}>
              <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              Live WhatsApp Enquiry Preview
            </span>
            <a
              href={liveWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1 font-semibold underline underline-offset-4 whitespace-nowrap ${
                isDark ? 'text-emerald-400 hover:text-emerald-300' : 'text-emerald-700 hover:text-emerald-800'
              }`}
            >
              Send now on WhatsApp
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
          <pre
            className={`whitespace-pre-wrap font-sans text-xs leading-relaxed ${
              isDark ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            {liveWhatsAppMessage}
          </pre>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="sm:col-span-8 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-70 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              Saving &amp; Opening WhatsApp...
            </>
          ) : (
            <>
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              Save &amp; Send on WhatsApp
            </>
          )}
        </button>

        <a
          href={liveWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`sm:col-span-4 inline-flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap ${
            isDark
              ? 'border-emerald-500/40 bg-emerald-600/15 text-emerald-300 hover:bg-emerald-600/25'
              : 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
          }`}
        >
          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          WhatsApp
        </a>
      </div>

      <div className={`pt-2 flex flex-wrap items-center justify-between gap-2 text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
        <span>Enquiries saved &amp; sent to WhatsApp</span>
        <a
          href={CONTACT_PHONE_HREF}
          className={`inline-flex items-center gap-1.5 font-mono tabular-nums font-medium ${
            isDark ? 'text-slate-200 hover:text-white' : 'text-slate-800 hover:text-blue-600'
          }`}
        >
          <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
          {CONTACT_PHONE_DISPLAY}
        </a>
      </div>
    </form>
  );
}
