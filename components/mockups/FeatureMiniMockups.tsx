'use client';

import { useState } from 'react';
import {
  UploadCloud,
  CheckCircle2,
  AlertTriangle,
  Shield,
  History,
  MessageSquare,
  Calendar,
} from 'lucide-react';

export function ClosingStockMiniUI() {
  const [selectedLoc, setSelectedLoc] = useState('Andheri Kitchen');

  const records: Record<string, { item: string; opening: string; closing: string; date: string }[]> = {
    'Andheri Kitchen': [
      { item: 'Basmati Rice 25kg', opening: '18 Bags', closing: '6 Bags', date: '25 Nov' },
      { item: 'Sunflower Oil 15L', opening: '12 Tins', closing: '4 Tins', date: '25 Nov' },
      { item: 'Toor Dal 10kg', opening: '14 Bags', closing: '9 Bags', date: '25 Nov' },
    ],
    'Thane Unit': [
      { item: 'Basmati Rice 25kg', opening: '12 Bags', closing: '5 Bags', date: '25 Nov' },
      { item: 'Sunflower Oil 15L', opening: '9 Tins', closing: '3 Tins', date: '25 Nov' },
      { item: 'Sanitizer 5L Can', opening: '8 Cans', closing: '6 Cans', date: '25 Nov' },
    ],
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
          <Calendar className="w-4 h-4 text-blue-600" aria-hidden="true" />
          Closing Stock Ledger
        </div>
        <div className="flex items-center gap-1 p-0.5 bg-slate-200/70 rounded-md">
          {(['Andheri Kitchen', 'Thane Unit'] as const).map((loc) => (
            <button
              key={loc}
              type="button"
              onClick={() => setSelectedLoc(loc)}
              className={`px-2 py-1 text-[11px] font-medium rounded cursor-pointer ${
                selectedLoc === loc ? 'bg-white text-slate-950' : 'text-slate-600'
              }`}
            >
              {loc}
            </button>
          ))}
        </div>
      </div>
      <div className="divide-y divide-slate-100 text-xs">
        {records[selectedLoc].map((r) => (
          <div key={r.item} className="px-4 py-2.5 flex items-center justify-between gap-2">
            <span className="font-medium text-slate-900">{r.item}</span>
            <div className="font-mono tabular-nums text-slate-600 flex items-center gap-3">
              <span>Open: {r.opening}</span>
              <span className="font-semibold text-slate-950">Close: {r.closing}</span>
              <span className="text-slate-400">{r.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function BulkCsvImportMiniUI() {
  const [validated, setValidated] = useState(true);

  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
          <UploadCloud className="w-4 h-4 text-blue-600" aria-hidden="true" />
          store_inventory_master.csv
        </div>
        <button
          type="button"
          onClick={() => setValidated((v) => !v)}
          className="text-[11px] font-medium text-blue-600 hover:text-blue-700 cursor-pointer"
        >
          {validated ? 'Show Error Example' : 'Re-Validate Rows'}
        </button>
      </div>
      <div className="bg-white border border-slate-200 rounded-md divide-y divide-slate-100 text-xs">
        <div className="px-3 py-2 flex items-center justify-between">
          <span className="font-mono tabular-nums text-slate-700">Row 1 · Basmati Rice 25kg · Bag</span>
          <span className="inline-flex items-center gap-1 text-teal-700 font-medium">
            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
            Valid
          </span>
        </div>
        <div className="px-3 py-2 flex items-center justify-between">
          <span className="font-mono tabular-nums text-slate-700">Row 2 · Sunflower Oil 15L · Tin</span>
          {validated ? (
            <span className="inline-flex items-center gap-1 text-teal-700 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              Valid
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-amber-700 font-medium">
              <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
              Missing unit rate
            </span>
          )}
        </div>
        <div className="px-3 py-2 flex items-center justify-between text-[11px] text-slate-500">
          <span className="font-mono tabular-nums">
            {validated ? '248 of 248 rows ready to import' : '247 valid · 1 row needs fix'}
          </span>
          <span className="text-slate-700 font-medium">Template CSV</span>
        </div>
      </div>
    </div>
  );
}

export function UserRolesMiniUI() {
  const roles = [
    { role: 'Admin', scope: 'Full platform configuration & user roles' },
    { role: 'Manager', scope: 'Approve requests, review returns & reports' },
    { role: 'Area Manager', scope: 'Oversee assigned operational locations' },
    { role: 'Store Keeper', scope: 'Manage inventory, receiving & dispatch' },
    { role: 'Staff', scope: 'Create material requests & closing stock' },
    { role: 'Viewer', scope: 'Read-only access to operational reports' },
  ];

  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 space-y-2.5">
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
        <Shield className="w-4 h-4 text-blue-600" aria-hidden="true" />
        Operational Role Structure
      </div>
      <div className="bg-white border border-slate-200 rounded-md divide-y divide-slate-100 text-xs">
        {roles.map((r) => (
          <div key={r.role} className="px-3 py-2 flex items-center justify-between gap-2">
            <span className="font-semibold text-slate-900 whitespace-nowrap">{r.role}</span>
            <span className="text-slate-500 text-right truncate">{r.scope}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AuditTrailMiniUI() {
  const events = [
    { time: '10:14 AM', actor: 'Vikram Mehta', action: 'Modified REQ-4082 qty (12 → 8) & approved' },
    { time: '09:40 AM', actor: 'S. Kulkarni', action: 'Submitted REQ-4082 for Andheri Kitchen' },
    { time: '08:15 AM', actor: 'A. Patil', action: 'Logged GRN-1924 receiving (+65 units)' },
    { time: 'Yesterday', actor: 'M. Deshmukh', action: 'Created return RET-318 with 2 photos' },
  ];

  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 space-y-2.5">
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
        <History className="w-4 h-4 text-blue-600" aria-hidden="true" />
        Chronological System Audit Trail
      </div>
      <div className="bg-white border border-slate-200 rounded-md divide-y divide-slate-100 text-xs">
        {events.map((ev) => (
          <div key={ev.time + ev.actor} className="px-3 py-2 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <span className="font-semibold text-slate-900">{ev.actor}</span>{' '}
              <span className="text-slate-600">{ev.action}</span>
            </div>
            <span className="font-mono tabular-nums text-[11px] text-slate-400 whitespace-nowrap shrink-0">
              {ev.time}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RequestCommentsMiniUI() {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 space-y-2.5">
      <div className="flex items-center justify-between text-xs font-semibold text-slate-900">
        <span className="inline-flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-blue-600" aria-hidden="true" />
          Discussion on REQ-4082
        </span>
        <span className="text-[11px] font-normal text-slate-500">2 participants</span>
      </div>
      <div className="bg-white border border-slate-200 rounded-md p-3 space-y-2.5 text-xs">
        <div>
          <div className="font-semibold text-slate-900">
            R. Verma <span className="font-normal text-slate-400">· Site Supervisor</span>
          </div>
          <p className="text-slate-600 mt-0.5">
            <span className="text-blue-700 font-medium">@StoreTeam</span> please pack 750ml containers separately for morning shift handoff.
          </p>
        </div>
        <div className="pt-2 border-t border-slate-100">
          <div className="font-semibold text-slate-900">
            A. Patil <span className="font-normal text-slate-400">· Store Keeper</span>
          </div>
          <p className="text-slate-600 mt-0.5">
            Noted <span className="text-blue-700 font-medium">@RVerma</span>. Labeled crate staged in Bay 2.
          </p>
        </div>
      </div>
    </div>
  );
}
