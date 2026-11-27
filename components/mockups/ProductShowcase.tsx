'use client';

import { useState } from 'react';
import {
  LayoutDashboard,
  Package,
  FilePlus2,
  CheckSquare,
  Truck,
  RotateCcw,
  BarChart3,
  Search,
  AlertTriangle,
  CheckCircle2,
  Printer,
  Download,
  Camera,
  MessageSquare,
} from 'lucide-react';
import type { ShowcaseTabKey } from '@/lib/data';

const TABS: { key: ShowcaseTabKey; label: string; icon: typeof LayoutDashboard }[] = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { key: 'inventory', label: 'Inventory', icon: Package },
  { key: 'new-request', label: 'New Request', icon: FilePlus2 },
  { key: 'approvals', label: 'Approvals', icon: CheckSquare },
  { key: 'receiving', label: 'Stock Receiving', icon: Truck },
  { key: 'returns', label: 'Returns', icon: RotateCcw },
  { key: 'reports', label: 'Reports', icon: BarChart3 },
];

const INVENTORY_ITEMS = [
  { sku: 'ITM-101', name: 'Basmati Rice (25kg Bag)', category: 'Dry Rations', unit: 'Bag', qty: 0, min: 15, value: '₹0', status: 'Out of Stock' },
  { sku: 'ITM-104', name: 'Refined Sunflower Oil (15L Tin)', category: 'Cooking Oils', unit: 'Tin', qty: 8, min: 20, value: '₹16,800', status: 'Low Stock' },
  { sku: 'ITM-112', name: 'Toor Dal Grade-A (10kg)', category: 'Pulses', unit: 'Bag', qty: 46, min: 15, value: '₹69,000', status: 'In Stock' },
  { sku: 'ITM-128', name: 'Food Grade Container 750ml', category: 'Packaging', unit: 'Pack', qty: 185, min: 50, value: '₹44,400', status: 'In Stock' },
  { sku: 'ITM-135', name: 'Surface Sanitizer (5L Can)', category: 'Housekeeping', unit: 'Can', qty: 14, min: 20, value: '₹9,100', status: 'Low Stock' },
];

interface ProductShowcaseProps {
  initialTab?: ShowcaseTabKey;
  compactHeader?: boolean;
}

export default function ProductShowcase({
  initialTab = 'dashboard',
  compactHeader = false,
}: ProductShowcaseProps) {
  const [activeTab, setActiveTab] = useState<ShowcaseTabKey>(initialTab);
  const [invSearch, setInvSearch] = useState('');
  const [invFilter, setInvFilter] = useState<'All' | 'Low Stock' | 'Out of Stock'>('All');

  // Interactive New Request state
  const [reqSite, setReqSite] = useState('Andheri Central Kitchen');
  const [reqPriority, setReqPriority] = useState<'Normal' | 'Urgent'>('Urgent');
  const [reqQtyOil, setReqQtyOil] = useState(12);
  const [reqSubmitted, setReqSubmitted] = useState(false);

  // Interactive Approvals state
  const [approvedOilQty, setApprovedOilQty] = useState(8);
  const [approvalDecision, setApprovalDecision] = useState<'Pending' | 'Approved' | 'Rejected'>('Pending');

  // Interactive Voucher & Report feedback
  const [voucherPrinted, setVoucherPrinted] = useState(false);
  const [csvExported, setCsvExported] = useState(false);
  const [reportType, setReportType] = useState<'Requests' | 'Returns'>('Requests');

  const filteredInventory = INVENTORY_ITEMS.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(invSearch.toLowerCase()) ||
      item.sku.toLowerCase().includes(invSearch.toLowerCase());
    const matchesFilter = invFilter === 'All' || item.status === invFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      {/* Interactive Segmented Tab Bar */}
      <div
        role="tablist"
        aria-label="RationKart Software Modules"
        className="flex items-center gap-1.5 overflow-x-auto pb-1 border-b border-slate-200"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.key)}
              className={`inline-flex items-center gap-2 px-3.5 py-2.5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'border-blue-600 text-blue-600 bg-blue-50/40'
                  : 'border-transparent text-slate-600 hover:text-slate-950 hover:bg-slate-50'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Application Frame */}
      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-[0_18px_50px_-24px_rgba(15,23,42,0.14)]">
        {/* App Top Context Bar */}
        <div className="bg-[#0B1324] text-slate-200 px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs sm:text-sm min-w-0">
            <span className="font-bold text-white" style={{ fontFamily: 'var(--font-jakarta)' }}>
              Ration<span className="text-blue-400">Kart</span>
            </span>
            <span className="text-slate-600" aria-hidden="true">/</span>
            <span className="text-slate-300 truncate">
              {TABS.find((t) => t.key === activeTab)?.label}
            </span>
          </div>
          {!compactHeader && (
            <div className="hidden sm:flex items-center gap-3 text-xs text-slate-400 font-mono tabular-nums">
              <span>Store: Mumbai Central</span>
              <span aria-hidden="true">·</span>
              <span>Role: Operations Manager</span>
            </div>
          )}
        </div>

        {/* Dynamic Module Viewport */}
        <div className="p-4 sm:p-6 bg-slate-50/50 min-h-[420px]">
          {activeTab === 'dashboard' && (
            <div className="space-y-5">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                {[
                  { label: 'Total Inventory SKUs', value: '418', note: '12 active categories' },
                  { label: 'Inventory Valuation', value: '₹14,82,600', note: 'Updated via inward logs' },
                  { label: 'Open Material Requests', value: '11', note: '4 marked urgent' },
                  { label: 'Returns Pending Review', value: '3', note: 'Across 2 operational sites' },
                ].map((metric) => (
                  <div key={metric.label} className="bg-white border border-slate-200 rounded-lg p-4">
                    <div className="text-xs text-slate-500">{metric.label}</div>
                    <div className="mt-1.5 text-xl font-bold font-mono tabular-nums text-slate-950">
                      {metric.value}
                    </div>
                    <div className="mt-1 text-xs text-slate-500">{metric.note}</div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg overflow-hidden">
                  <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                    <h4 className="text-sm font-semibold text-slate-900">Recent Store-to-Site Activity</h4>
                    <span className="text-xs text-slate-500">Chronological feed</span>
                  </div>
                  <div className="divide-y divide-slate-100 text-xs sm:text-sm">
                    {[
                      { ref: 'REQ-4082', desc: 'Andheri Central Kitchen requested 14 items', meta: 'Pending Approval · Today, 09:40 AM' },
                      { ref: 'GRN-1924', desc: 'Received 40 bags Toor Dal from Mahavir Agro', meta: 'Stock Receiving · Today, 08:15 AM' },
                      { ref: 'RET-318', desc: 'Thane Unit logged return for 3 damaged oil tins', meta: 'Under Review · Yesterday, 06:20 PM' },
                      { ref: 'CLS-904', desc: 'BKC Service Site submitted weekly closing stock', meta: 'Closing Stock · Yesterday, 05:00 PM' },
                    ].map((row) => (
                      <div key={row.ref} className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                        <div>
                          <span className="font-mono tabular-nums text-xs font-semibold text-blue-700 mr-2">
                            {row.ref}
                          </span>
                          <span className="text-slate-800">{row.desc}</span>
                        </div>
                        <span className="text-xs text-slate-500 whitespace-nowrap">{row.meta}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white border border-slate-200 rounded-lg p-4 space-y-3">
                  <h4 className="text-sm font-semibold text-slate-900">Location Stock Distribution</h4>
                  <div className="space-y-3">
                    {[
                      { name: 'Andheri Central Kitchen', reqs: '24 reqs', share: '82%' },
                      { name: 'Thane Operations Unit', reqs: '18 reqs', share: '65%' },
                      { name: 'Navi Mumbai Plant', reqs: '15 reqs', share: '54%' },
                      { name: 'BKC Service Site', reqs: '11 reqs', share: '39%' },
                      { name: 'Lower Parel Commissary', reqs: '9 reqs', share: '31%' },
                    ].map((site) => (
                      <div key={site.name} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="font-medium text-slate-800">{site.name}</span>
                          <span className="font-mono tabular-nums text-slate-500">{site.reqs}</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-teal-600 rounded-full" style={{ width: site.share }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'inventory' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-sm">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
                  <input
                    type="text"
                    value={invSearch}
                    onChange={(e) => setInvSearch(e.target.value)}
                    placeholder="Search item name or SKU..."
                    aria-label="Search inventory items"
                    className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
                  />
                </div>
                <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start">
                  {(['All', 'Low Stock', 'Out of Stock'] as const).map((filter) => (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setInvFilter(filter)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        invFilter === filter
                          ? 'bg-white text-slate-950 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-lg overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                      <th className="py-2.5 px-4">SKU</th>
                      <th className="py-2.5 px-4">Item Name</th>
                      <th className="py-2.5 px-4">Category</th>
                      <th className="py-2.5 px-4 text-right">Available</th>
                      <th className="py-2.5 px-4 text-right">Min Level</th>
                      <th className="py-2.5 px-4 text-right">Valuation</th>
                      <th className="py-2.5 px-4">Stock Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredInventory.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-8 text-center text-sm text-slate-500">
                          No matching inventory items found. Try clearing your search filter.
                        </td>
                      </tr>
                    ) : (
                      filteredInventory.map((item) => (
                        <tr key={item.sku} className="hover:bg-slate-50/70">
                          <td className="py-3 px-4 font-mono tabular-nums text-xs text-slate-500">
                            {item.sku}
                          </td>
                          <td className="py-3 px-4 font-medium text-slate-900">{item.name}</td>
                          <td className="py-3 px-4 text-slate-600 text-xs">{item.category}</td>
                          <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold text-slate-900">
                            {item.qty} {item.unit}
                          </td>
                          <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-500">
                            {item.min} {item.unit}
                          </td>
                          <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-800">
                            {item.value}
                          </td>
                          <td className="py-3 px-4 text-xs font-semibold">
                            <span
                              className={
                                item.status === 'Out of Stock'
                                  ? 'text-red-600'
                                  : item.status === 'Low Stock'
                                  ? 'text-amber-700'
                                  : 'text-teal-700'
                              }
                            >
                              {item.status}
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'new-request' && (
            <div className="bg-white border border-slate-200 rounded-lg p-5 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Requesting Site / Location
                  </label>
                  <select
                    value={reqSite}
                    onChange={(e) => {
                      setReqSite(e.target.value);
                      setReqSubmitted(false);
                    }}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                  >
                    <option>Andheri Central Kitchen</option>
                    <option>Thane Operations Unit</option>
                    <option>Navi Mumbai Plant</option>
                    <option>BKC Service Site</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Priority
                  </label>
                  <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                    {(['Normal', 'Urgent'] as const).map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setReqPriority(p)}
                        className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                          reqPriority === p
                            ? 'bg-white text-slate-950 shadow-xs'
                            : 'text-slate-600'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Operational Notes
                  </label>
                  <input
                    type="text"
                    defaultValue="Required before 6:00 AM shift dispatch"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>
              </div>

              <div className="border border-slate-200 rounded-lg overflow-hidden">
                <div className="bg-slate-50 px-4 py-2.5 border-b border-slate-200 text-xs font-semibold text-slate-700 grid grid-cols-12 gap-2">
                  <div className="col-span-5">Selected Material</div>
                  <div className="col-span-3 text-right">Store Available</div>
                  <div className="col-span-2 text-right">Requested Qty</div>
                  <div className="col-span-2 text-right">Check</div>
                </div>
                <div className="divide-y divide-slate-100 text-sm">
                  <div className="px-4 py-3 grid grid-cols-12 gap-2 items-center">
                    <div className="col-span-5 font-medium text-slate-900">
                      Refined Sunflower Oil (15L Tin)
                    </div>
                    <div className="col-span-3 text-right font-mono tabular-nums text-slate-600">
                      8 Tins
                    </div>
                    <div className="col-span-2 text-right">
                      <input
                        type="number"
                        min={1}
                        max={50}
                        value={reqQtyOil}
                        onChange={(e) => {
                          setReqQtyOil(Number(e.target.value) || 1);
                          setReqSubmitted(false);
                        }}
                        aria-label="Requested oil quantity"
                        className="w-16 px-2 py-1 text-right font-mono tabular-nums border border-slate-300 rounded text-sm"
                      />
                    </div>
                    <div className="col-span-2 text-right text-xs font-semibold">
                      {reqQtyOil > 8 ? (
                        <span className="inline-flex items-center gap-1 text-amber-700">
                          <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                          Exceeds stock
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-teal-700">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          Available
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="px-4 py-3 grid grid-cols-12 gap-2 items-center">
                    <div className="col-span-5 font-medium text-slate-900">
                      Toor Dal Grade-A (10kg Bag)
                    </div>
                    <div className="col-span-3 text-right font-mono tabular-nums text-slate-600">
                      46 Bags
                    </div>
                    <div className="col-span-2 text-right font-mono tabular-nums text-slate-900">
                      10
                    </div>
                    <div className="col-span-2 text-right text-xs font-semibold text-teal-700">
                      Available
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="text-xs text-slate-500">
                  Tip: Adjust the Sunflower Oil quantity above to 8 or below to see live stock availability validation.
                </p>
                <div className="flex items-center gap-2.5">
                  {reqSubmitted ? (
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700">
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      Request REQ-4083 submitted for {reqSite}
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setReqSubmitted(true)}
                      className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors cursor-pointer"
                    >
                      Submit Request for Approval
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'approvals' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-8 bg-white border border-slate-200 rounded-lg p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <div className="text-xs font-mono tabular-nums text-blue-700 font-semibold">
                      REQ-4082 · Priority: Urgent
                    </div>
                    <h4 className="text-base font-bold text-slate-950">
                      Andheri Central Kitchen
                    </h4>
                  </div>
                  <div className="text-xs font-semibold">
                    Status:{' '}
                    <span
                      className={
                        approvalDecision === 'Approved'
                          ? 'text-teal-700'
                          : approvalDecision === 'Rejected'
                          ? 'text-red-600'
                          : 'text-amber-700'
                      }
                    >
                      {approvalDecision}
                    </span>
                  </div>
                </div>

                <div className="divide-y divide-slate-100 text-sm">
                  <div className="py-3 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="font-medium text-slate-900">Refined Sunflower Oil (15L Tin)</div>
                      <div className="text-xs text-slate-500 font-mono tabular-nums">
                        Requested: 12 Tins · Store Available: 8 Tins
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <label htmlFor="approve-oil-qty" className="text-xs text-slate-600">
                        Approve Qty:
                      </label>
                      <input
                        id="approve-oil-qty"
                        type="number"
                        min={0}
                        max={12}
                        value={approvedOilQty}
                        onChange={(e) => setApprovedOilQty(Number(e.target.value) || 0)}
                        className="w-16 px-2 py-1 text-right font-mono tabular-nums border border-slate-300 rounded text-sm"
                      />
                    </div>
                  </div>
                  <div className="py-3 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="font-medium text-slate-900">Food Grade Container 750ml</div>
                      <div className="text-xs text-slate-500 font-mono tabular-nums">
                        Requested: 30 Packs · Store Available: 185 Packs
                      </div>
                    </div>
                    <div className="text-xs font-mono tabular-nums font-semibold text-teal-700">
                      Approve Qty: 30 Packs
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setApprovalDecision('Approved')}
                    className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg cursor-pointer"
                  >
                    Approve with Adjusted Quantities
                  </button>
                  <button
                    type="button"
                    onClick={() => setApprovalDecision('Rejected')}
                    className="px-4 py-2 text-xs font-semibold text-slate-700 border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer"
                  >
                    Reject Request
                  </button>
                </div>
              </div>

              <div className="lg:col-span-4 bg-white border border-slate-200 rounded-lg p-4 space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 border-b border-slate-100 pb-2">
                  <MessageSquare className="w-4 h-4 text-blue-600" aria-hidden="true" />
                  Request Comments &amp; @Mentions
                </div>
                <div className="space-y-3 text-xs">
                  <div className="space-y-1">
                    <div className="font-semibold text-slate-900">
                      S. Kulkarni <span className="font-normal text-slate-400">· 09:42 AM</span>
                    </div>
                    <p className="text-slate-600 leading-relaxed">
                      <span className="text-blue-700 font-medium">@VikramMehta</span> catering order increased for tomorrow morning. Need 8 oil tins minimum today.
                    </p>
                  </div>
                  <div className="space-y-1 pt-2 border-t border-slate-100">
                    <div className="font-semibold text-slate-900">
                      Vikram Mehta <span className="font-normal text-slate-400">· 09:50 AM</span>
                    </div>
                    <p className="text-slate-600 leading-relaxed">
                      Adjusting oil to <span className="font-mono tabular-nums font-medium">{approvedOilQty}</span> tins now. Balance 4 tins after afternoon supplier delivery.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'receiving' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <div className="text-xs font-mono tabular-nums text-slate-500">Voucher #GRN-1924</div>
                    <h4 className="text-base font-bold text-slate-950">Incoming Stock Receiving Record</h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => setVoucherPrinted(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                    {voucherPrinted ? 'Voucher Ready' : 'Print Voucher'}
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <div className="text-slate-500">Supplier Name</div>
                    <div className="font-semibold text-slate-900 mt-0.5">Mahavir Agro Traders</div>
                  </div>
                  <div>
                    <div className="text-slate-500">Receiving Date</div>
                    <div className="font-mono tabular-nums font-semibold text-slate-900 mt-0.5">25 Nov 2026</div>
                  </div>
                  <div>
                    <div className="text-slate-500">Received By</div>
                    <div className="font-semibold text-slate-900 mt-0.5">A. Patil (Store Keeper)</div>
                  </div>
                </div>

                <table className="w-full text-left text-xs sm:text-sm border-t border-slate-200">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500">
                      <th className="py-2">Item</th>
                      <th className="py-2 text-right">Received Qty</th>
                      <th className="py-2 text-right">Unit Rate</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="py-2.5 font-medium text-slate-900">Toor Dal Grade-A (10kg)</td>
                      <td className="py-2.5 text-right font-mono tabular-nums">40 Bags</td>
                      <td className="py-2.5 text-right font-mono tabular-nums">₹1,500</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 font-medium text-slate-900">Basmati Rice (25kg)</td>
                      <td className="py-2.5 text-right font-mono tabular-nums">25 Bags</td>
                      <td className="py-2.5 text-right font-mono tabular-nums">₹2,650</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="lg:col-span-5 bg-white border border-slate-200 rounded-lg p-5 space-y-3">
                <h4 className="text-sm font-semibold text-slate-900 border-b border-slate-100 pb-2">
                  Recent Receiving History
                </h4>
                <div className="divide-y divide-slate-100 text-xs">
                  {[
                    { id: 'GRN-1924', supplier: 'Mahavir Agro Traders', date: '25 Nov', lines: '2 items · 65 units' },
                    { id: 'GRN-1923', supplier: 'Apex Packaging Solutions', date: '24 Nov', lines: '4 items · 320 units' },
                    { id: 'GRN-1922', supplier: 'KleanPro Hygiene Supply', date: '23 Nov', lines: '3 items · 48 units' },
                  ].map((entry) => (
                    <div key={entry.id} className="py-2.5 flex items-center justify-between gap-2">
                      <div>
                        <div className="font-semibold text-slate-900">{entry.supplier}</div>
                        <div className="text-slate-500 font-mono tabular-nums mt-0.5">
                          {entry.id} · {entry.lines}
                        </div>
                      </div>
                      <span className="font-mono tabular-nums text-slate-500">{entry.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'returns' && (
            <div className="bg-white border border-slate-200 rounded-lg p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <div className="text-xs font-mono tabular-nums text-slate-500">RET-318 · Thane Operations Unit</div>
                  <h4 className="text-base font-bold text-slate-950">Material Return Verification</h4>
                </div>
                <span className="text-xs font-semibold text-amber-700">Pending Store Inspection</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                <div className="md:col-span-8 space-y-3 text-sm">
                  <div className="grid grid-cols-2 gap-3 text-xs border-b border-slate-100 pb-3">
                    <div>
                      <span className="text-slate-500 block">Returned Item</span>
                      <span className="font-semibold text-slate-900">Refined Sunflower Oil (15L Tin)</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Quantity Returned</span>
                      <span className="font-mono tabular-nums font-semibold text-slate-900">3 Tins</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Return Reason</span>
                      <span className="font-medium text-slate-800">Damaged seal during transit</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Submitted By</span>
                      <span className="font-medium text-slate-800">M. Deshmukh · Site Supervisor</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Notes: Outer carton dented on arrival at Thane dispatch gate. Three tins kept unopened and returned with return vehicle for store verification.
                  </p>
                </div>

                <div className="md:col-span-4 border border-slate-200 rounded-lg p-3.5 bg-slate-50 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                    <Camera className="w-4 h-4 text-blue-600" aria-hidden="true" />
                    Supporting Photos Attached
                  </div>
                  <div className="text-xs text-slate-600 font-mono tabular-nums">
                    2 inspection photos uploaded
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <div className="h-14 rounded bg-slate-200/80 border border-slate-300/70 flex items-center justify-center text-[11px] text-slate-600">
                      Seal_01.jpg
                    </div>
                    <div className="h-14 rounded bg-slate-200/80 border border-slate-300/70 flex items-center justify-center text-[11px] text-slate-600">
                      Carton_02.jpg
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'reports' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
                  {(['Requests', 'Returns'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setReportType(type)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                        reportType === type ? 'bg-white text-slate-950 shadow-xs' : 'text-slate-600'
                      }`}
                    >
                      {type} Report
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-mono tabular-nums text-slate-500">
                    Period: 01 Nov – 25 Nov 2026
                  </span>
                  <button
                    type="button"
                    onClick={() => setCsvExported(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    {csvExported ? 'CSV Export Prepared' : 'Export CSV'}
                  </button>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-lg overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                      <th className="py-2.5 px-4">Location</th>
                      <th className="py-2.5 px-4 text-right">
                        {reportType === 'Requests' ? 'Submitted' : 'Return Entries'}
                      </th>
                      <th className="py-2.5 px-4 text-right">Approved / Verified</th>
                      <th className="py-2.5 px-4 text-right">Pending</th>
                      <th className="py-2.5 px-4 text-right">Total Units</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                    {[
                      { loc: 'Andheri Central Kitchen', a: reportType === 'Requests' ? 24 : 4, b: reportType === 'Requests' ? 22 : 3, c: reportType === 'Requests' ? 2 : 1, units: reportType === 'Requests' ? '1,420' : '18' },
                      { loc: 'Thane Operations Unit', a: reportType === 'Requests' ? 18 : 3, b: reportType === 'Requests' ? 17 : 2, c: reportType === 'Requests' ? 1 : 1, units: reportType === 'Requests' ? '980' : '11' },
                      { loc: 'Navi Mumbai Plant', a: reportType === 'Requests' ? 15 : 2, b: reportType === 'Requests' ? 15 : 2, c: 0, units: reportType === 'Requests' ? '745' : '6' },
                      { loc: 'BKC Service Site', a: reportType === 'Requests' ? 11 : 1, b: reportType === 'Requests' ? 10 : 1, c: reportType === 'Requests' ? 1 : 0, units: reportType === 'Requests' ? '512' : '4' },
                    ].map((row) => (
                      <tr key={row.loc} className="hover:bg-slate-50/70">
                        <td className="py-3 px-4 font-sans font-medium text-slate-900">{row.loc}</td>
                        <td className="py-3 px-4 text-right text-slate-800">{row.a}</td>
                        <td className="py-3 px-4 text-right text-teal-700 font-semibold">{row.b}</td>
                        <td className="py-3 px-4 text-right text-amber-700">{row.c}</td>
                        <td className="py-3 px-4 text-right text-slate-900 font-semibold">{row.units}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
