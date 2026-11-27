'use client';

import { useState } from 'react';
import {
  LayoutDashboard,
  Package,
  ClipboardList,
  CheckSquare,
  Truck,
  RotateCcw,
  BarChart3,
  AlertTriangle,
  Check,
  X,
  ArrowUpRight,
  MapPin,
} from 'lucide-react';

interface PendingReq {
  id: string;
  site: string;
  items: number;
  priority: 'Urgent' | 'Normal';
  requester: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}

const INITIAL_REQUESTS: PendingReq[] = [
  {
    id: 'REQ-4082',
    site: 'Andheri Central Kitchen',
    items: 14,
    priority: 'Urgent',
    requester: 'S. Kulkarni',
    status: 'Pending',
  },
  {
    id: 'REQ-4081',
    site: 'Thane Operations Unit',
    items: 9,
    priority: 'Normal',
    requester: 'M. Deshmukh',
    status: 'Pending',
  },
  {
    id: 'REQ-4079',
    site: 'BKC Service Site',
    items: 6,
    priority: 'Normal',
    requester: 'R. Verma',
    status: 'Approved',
  },
];

const LOCATION_STOCK = [
  { site: 'Central Store (Main)', skus: 418, issued: 92, barWidth: '88%' },
  { site: 'Andheri Kitchen', skus: 142, issued: 64, barWidth: '66%' },
  { site: 'Thane Unit', skus: 118, issued: 48, barWidth: '52%' },
  { site: 'Navi Mumbai Plant', skus: 96, issued: 39, barWidth: '41%' },
];

const LOW_STOCK_ALERTS = [
  { item: 'Refined Sunflower Oil 15L', avail: '8 Tins', min: '20 Tins', state: 'Low Stock' },
  { item: 'Basmati Rice 25kg Bag', avail: '0 Bags', min: '15 Bags', state: 'Out of Stock' },
  { item: 'Kraft Packing Carton 12x12', avail: '42 Pcs', min: '100 Pcs', state: 'Low Stock' },
];

export default function HeroDashboardMockup() {
  const [activeNav, setActiveNav] = useState<'overview' | 'approvals' | 'alerts'>('overview');
  const [requests, setRequests] = useState<PendingReq[]>(INITIAL_REQUESTS);

  const pendingCount = requests.filter((r) => r.status === 'Pending').length;

  const updateStatus = (id: string, status: 'Approved' | 'Rejected') => {
    setRequests((prev) =>
      prev.map((req) => (req.id === id ? { ...req, status } : req))
    );
  };

  return (
    <div className="w-full rounded-xl border border-slate-200 bg-white shadow-[0_24px_60px_-24px_rgba(15,23,42,0.18)] overflow-hidden">
      {/* Window Top Chrome */}
      <div className="bg-[#0B1324] px-4 py-2.5 flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-2 text-xs text-slate-300 font-medium">
          <span className="font-bold text-white tracking-tight" style={{ fontFamily: 'var(--font-jakarta)' }}>
            Ration<span className="text-blue-400">Kart</span>
          </span>
          <span className="text-slate-600" aria-hidden="true">/</span>
          <span className="text-slate-300">Central Store Workspace</span>
        </div>
        <div className="text-[11px] font-mono tabular-nums text-slate-400">
          Main Store · 6 Active Sites
        </div>
      </div>

      {/* Workspace Body: Sidebar + Main Canvas */}
      <div className="grid grid-cols-12 min-h-[440px]">
        {/* Compact Dark Navy Sidebar */}
        <aside className="col-span-3 sm:col-span-3 bg-[#0F172A] text-slate-300 py-3 px-2 border-r border-slate-800 flex flex-col justify-between">
          <div className="space-y-1">
            {[
              { id: 'overview' as const, label: 'Dashboard', icon: LayoutDashboard },
              { id: 'approvals' as const, label: 'Approvals', icon: CheckSquare, count: pendingCount },
              { id: 'alerts' as const, label: 'Low Stock', icon: AlertTriangle, count: LOW_STOCK_ALERTS.length },
            ].map((item) => {
              const Icon = item.icon;
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveNav(item.id)}
                  className={`w-full flex items-center justify-between gap-1.5 px-2.5 py-2 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                  }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {typeof item.count === 'number' && item.count > 0 && (
                    <span className="font-mono tabular-nums text-[10px] opacity-90">
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}

            <div className="pt-3 mt-3 border-t border-slate-800/80 space-y-1">
              {[
                { label: 'Inventory', icon: Package },
                { label: 'Requests', icon: ClipboardList },
                { label: 'Receiving', icon: Truck },
                { label: 'Returns', icon: RotateCcw },
                { label: 'Reports', icon: BarChart3 },
              ].map((staticItem) => {
                const Icon = staticItem.icon;
                return (
                  <button
                    key={staticItem.label}
                    type="button"
                    onClick={() => setActiveNav('overview')}
                    className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[11px] text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-colors cursor-pointer"
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0 opacity-75" aria-hidden="true" />
                    <span className="truncate">{staticItem.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 px-2 text-[10px] text-slate-400">
            <div className="font-medium text-slate-200 truncate">Vikram Mehta</div>
            <div className="truncate">Store Manager</div>
          </div>
        </aside>

        {/* Main Dashboard Canvas */}
        <div className="col-span-9 sm:col-span-9 bg-slate-50/70 p-3.5 sm:p-4 space-y-3.5">
          {/* KPI Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="bg-white border border-slate-200/90 rounded-lg p-2.5">
              <div className="text-[11px] text-slate-500">Inventory Items</div>
              <div className="mt-1 text-base font-bold font-mono tabular-nums text-slate-950">
                418
              </div>
              <div className="text-[10px] text-teal-700 font-medium">12 categories</div>
            </div>
            <div className="bg-white border border-slate-200/90 rounded-lg p-2.5">
              <div className="text-[11px] text-slate-500">Available Stock</div>
              <div className="mt-1 text-base font-bold font-mono tabular-nums text-slate-950">
                18,420
              </div>
              <div className="text-[10px] text-slate-500">Total active units</div>
            </div>
            <div className="bg-white border border-slate-200/90 rounded-lg p-2.5">
              <div className="text-[11px] text-slate-500">Pending Review</div>
              <div className="mt-1 text-base font-bold font-mono tabular-nums text-blue-600">
                {pendingCount}
              </div>
              <div className="text-[10px] text-slate-500">Site requests</div>
            </div>
            <div className="bg-white border border-slate-200/90 rounded-lg p-2.5">
              <div className="text-[11px] text-slate-500">Low / Out Stock</div>
              <div className="mt-1 text-base font-bold font-mono tabular-nums text-amber-700">
                3
              </div>
              <div className="text-[10px] text-amber-700 font-medium">Needs inward</div>
            </div>
          </div>

          {activeNav === 'overview' && (
            <>
              {/* Pending Approval Queue (Interactive) */}
              <div className="bg-white border border-slate-200/90 rounded-lg overflow-hidden">
                <div className="px-3 py-2 border-b border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-900">
                    Material Requests Awaiting Approval
                  </span>
                  <span className="text-[11px] text-slate-500">
                    Click to test workflow
                  </span>
                </div>
                <div className="divide-y divide-slate-100">
                  {requests.map((req) => (
                    <div
                      key={req.id}
                      className="px-3 py-2 flex items-center justify-between gap-2 text-xs hover:bg-slate-50/80 transition-colors"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono tabular-nums font-medium text-slate-900">
                            {req.id}
                          </span>
                          <span className="text-slate-300" aria-hidden="true">·</span>
                          <span className="font-medium text-slate-800 truncate">
                            {req.site}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500 flex items-center gap-1.5 mt-0.5">
                          <span className="font-mono tabular-nums">{req.items} items</span>
                          <span aria-hidden="true">·</span>
                          <span>{req.requester}</span>
                          {req.priority === 'Urgent' && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-amber-700 font-medium">Urgent</span>
                            </>
                          )}
                        </div>
                      </div>

                      <div className="shrink-0 flex items-center gap-1.5">
                        {req.status === 'Pending' ? (
                          <>
                            <button
                              type="button"
                              onClick={() => updateStatus(req.id, 'Approved')}
                              aria-label={`Approve ${req.id}`}
                              className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-white bg-blue-600 hover:bg-blue-700 rounded transition-colors cursor-pointer"
                            >
                              <Check className="w-3 h-3" aria-hidden="true" />
                              Approve
                            </button>
                            <button
                              type="button"
                              onClick={() => updateStatus(req.id, 'Rejected')}
                              aria-label={`Reject ${req.id}`}
                              className="inline-flex items-center justify-center p-1 text-slate-500 hover:text-red-600 border border-slate-200 rounded transition-colors cursor-pointer"
                            >
                              <X className="w-3 h-3" aria-hidden="true" />
                            </button>
                          </>
                        ) : (
                          <span
                            className={`text-[11px] font-medium ${
                              req.status === 'Approved' ? 'text-teal-700' : 'text-red-600'
                            }`}
                          >
                            {req.status}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Split: Location Movement + Low Stock */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="bg-white border border-slate-200/90 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-slate-900">
                      Location-Wise Stock Activity
                    </span>
                    <MapPin className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    {LOCATION_STOCK.map((loc) => (
                      <div key={loc.site} className="space-y-1">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-slate-700 truncate">{loc.site}</span>
                          <span className="font-mono tabular-nums text-slate-500">
                            {loc.skus} SKUs
                          </span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-blue-600 rounded-full"
                            style={{ width: loc.barWidth }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white border border-slate-200/90 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-slate-900">
                      Stock Attention Required
                    </span>
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-600" aria-hidden="true" />
                  </div>
                  <div className="divide-y divide-slate-100">
                    {LOW_STOCK_ALERTS.map((row) => (
                      <div key={row.item} className="py-1.5 flex items-center justify-between gap-2 text-[11px]">
                        <div className="min-w-0">
                          <div className="font-medium text-slate-800 truncate">{row.item}</div>
                          <div className="text-slate-500 font-mono tabular-nums">
                            Avail: {row.avail} / Min: {row.min}
                          </div>
                        </div>
                        <span
                          className={`shrink-0 font-medium ${
                            row.state === 'Out of Stock' ? 'text-red-600' : 'text-amber-700'
                          }`}
                        >
                          {row.state}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {activeNav === 'approvals' && (
            <div className="bg-white border border-slate-200/90 rounded-lg p-3.5 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <div>
                  <div className="text-xs font-semibold text-slate-900">
                    Request Approval Queue
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Approve or reject site requisitions with full audit tracking
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setRequests(INITIAL_REQUESTS)}
                  className="text-[11px] font-medium text-blue-600 hover:text-blue-700 cursor-pointer"
                >
                  Reset Demo Queue
                </button>
              </div>
              <div className="divide-y divide-slate-100">
                {requests.map((req) => (
                  <div key={req.id} className="py-2.5 flex items-center justify-between gap-2 text-xs">
                    <div>
                      <div className="font-semibold text-slate-900">
                        <span className="font-mono tabular-nums mr-2">{req.id}</span>
                        {req.site}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        Requested by {req.requester} · {req.items} line items · Priority: {req.priority}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {req.status === 'Pending' ? (
                        <>
                          <button
                            type="button"
                            onClick={() => updateStatus(req.id, 'Approved')}
                            className="px-2.5 py-1 text-[11px] font-medium bg-blue-600 text-white rounded hover:bg-blue-700 cursor-pointer"
                          >
                            Approve
                          </button>
                          <button
                            type="button"
                            onClick={() => updateStatus(req.id, 'Rejected')}
                            className="px-2.5 py-1 text-[11px] font-medium border border-slate-200 text-slate-700 rounded hover:bg-slate-50 cursor-pointer"
                          >
                            Reject
                          </button>
                        </>
                      ) : (
                        <span
                          className={`text-xs font-semibold ${
                            req.status === 'Approved' ? 'text-teal-700' : 'text-red-600'
                          }`}
                        >
                          {req.status}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeNav === 'alerts' && (
            <div className="bg-white border border-slate-200/90 rounded-lg p-3.5 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <div>
                  <div className="text-xs font-semibold text-slate-900">
                    Low-Stock &amp; Replenishment Monitor
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Items below minimum store threshold requiring stock receiving
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
              </div>
              <div className="divide-y divide-slate-100">
                {LOW_STOCK_ALERTS.map((row) => (
                  <div key={row.item} className="py-2.5 flex items-center justify-between text-xs">
                    <div>
                      <div className="font-medium text-slate-900">{row.item}</div>
                      <div className="text-[11px] text-slate-500 font-mono tabular-nums mt-0.5">
                        Available: {row.avail} · Reorder Level: {row.min}
                      </div>
                    </div>
                    <span
                      className={`text-[11px] font-semibold ${
                        row.state === 'Out of Stock' ? 'text-red-600' : 'text-amber-700'
                      }`}
                    >
                      {row.state}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
