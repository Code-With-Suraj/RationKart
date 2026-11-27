import {
  MessageSquareOff,
  FileSpreadsheet,
  BookOpen,
  PhoneCall,
  EyeOff,
  CheckCircle2,
  XCircle,
} from 'lucide-react';

const FRAGMENTED_PAIN_POINTS = [
  {
    icon: MessageSquareOff,
    title: 'WhatsApp Messages',
    description: 'Site material requests get buried in group chats, voice notes, and forwarded lists.',
  },
  {
    icon: FileSpreadsheet,
    title: 'Scattered Excel Sheets',
    description: 'Multiple copies of stock sheets fall out of sync the moment daily dispatches begin.',
  },
  {
    icon: BookOpen,
    title: 'Manual Registers',
    description: 'Handwritten inward and outward logs make stock movement verification slow and error-prone.',
  },
  {
    icon: PhoneCall,
    title: 'Phone Call Follow-Ups',
    description: 'Verbal approvals cause constant delays and zero record of who authorized what quantity.',
  },
  {
    icon: EyeOff,
    title: 'No Central Visibility',
    description: 'Nobody knows exactly what was requested, approved, issued, returned, or left on shelves.',
  },
];

const OLD_WAY_LIST = [
  'WhatsApp messages and verbal site requests',
  'Multiple spreadsheets maintained by different people',
  'Manual stock updates after dispatches',
  'Approval delays and unclear quantity changes',
  'Lost return slips and missing delivery records',
  'No clear history when discrepancies appear',
];

const RATIONKART_WAY_LIST = [
  'Structured site-wise material requests with priority',
  'Centralized inventory item master and live availability',
  'Digital manager approvals with item-level adjustments',
  'Real-time visibility across store and site stock',
  'Organized stock receiving vouchers and photo-backed returns',
  'Searchable audit trail, closing stock, and CSV reports',
];

export default function ProblemSection() {
  return (
    <section className="py-20 sm:py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold tracking-wider text-blue-700">
            The Operational Reality
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
            Still Managing Your Store Through Excel and WhatsApp?
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            When every site requests materials differently and store balances live across notebooks and spreadsheets, store teams spend their day chasing updates instead of keeping operations moving.
          </p>
        </div>

        {/* 5 Fragmented Channels Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {FRAGMENTED_PAIN_POINTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 space-y-2.5"
              >
                <Icon className="w-5 h-5 text-slate-700" aria-hidden="true" />
                <h3 className="text-sm font-bold text-slate-950">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Visual Before vs After Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* LEFT: The Old Way */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-5">
              <div className="space-y-1 border-b border-slate-200 pb-4">
                <p className="text-xs font-semibold text-slate-500">Disconnected Coordination</p>
                <h3 className="text-xl font-bold text-slate-900">The Old Way</h3>
              </div>

              <ul className="space-y-3.5">
                {OLD_WAY_LIST.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-slate-700">
                    <XCircle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-200 text-xs text-slate-500">
              Result: Unclear stock status, repeat follow-up calls, and time-consuming month-end reconciliation.
            </div>
          </div>

          {/* RIGHT: The RationKart Way */}
          <div className="rounded-xl border border-blue-200 bg-[#0B1324] text-white p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-5">
              <div className="space-y-1 border-b border-slate-800 pb-4">
                <p className="text-xs font-semibold text-blue-400">Connected Store-to-Site System</p>
                <h3 className="text-xl font-bold text-white">The RationKart Way</h3>
              </div>

              <ul className="space-y-3.5">
                {RATIONKART_WAY_LIST.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-800 text-xs text-slate-300">
              Result: One organized workflow from site request to approval, stock receiving, returns, and management reports.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
