import type { MediaKey } from './media';

export interface WorkflowStep {
  number: string;
  key: string;
  title: string;
  shortTitle: string;
  description: string;
  outcome: string;
}

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '01',
    key: 'request',
    title: 'Request',
    shortTitle: 'Site Request',
    description:
      'Teams select their location, add required materials, quantities, priority, and notes in a structured form.',
    outcome: 'Every site requirement is logged cleanly instead of buried in chat messages.',
  },
  {
    number: '02',
    key: 'review',
    title: 'Review',
    shortTitle: 'Manager Approval',
    description:
      'Managers review incoming requests and approve, reject, or make item-level quantity adjustments.',
    outcome: 'Clear accountability before materials leave the central store.',
  },
  {
    number: '03',
    key: 'stock',
    title: 'Manage Stock',
    shortTitle: 'Inventory Control',
    description:
      'Maintain item masters, check live availability, manage stock adjustments, and monitor low-stock thresholds.',
    outcome: 'Accurate store stock visibility without maintaining multiple spreadsheets.',
  },
  {
    number: '04',
    key: 'receive',
    title: 'Receive & Distribute',
    shortTitle: 'Stock Receiving',
    description:
      'Record incoming supplier stock with receiving dates, quantities, and printable receiving vouchers.',
    outcome: 'Store inward records stay updated as goods arrive and move to sites.',
  },
  {
    number: '05',
    key: 'returns',
    title: 'Track Returns',
    shortTitle: 'Material Returns',
    description:
      'Log material return requests from sites with item details, return reasons, photos, and review status.',
    outcome: 'Unused or damaged stock coming back to store is fully traceable.',
  },
  {
    number: '06',
    key: 'report',
    title: 'Report',
    shortTitle: 'Operational Reports',
    description:
      'Review closing stock records, request history, return summaries, and export clean CSV reports.',
    outcome: 'Management sees what happened across every location at any time.',
  },
];

export const BEFORE_AFTER_COMPARISON = [
  {
    without: 'WhatsApp requests scattered across chats',
    withRationKart: 'Structured site-wise material requests',
    context: 'Requisitioning',
  },
  {
    without: 'Multiple spreadsheets that quickly go out of sync',
    withRationKart: 'Centralized inventory item master',
    context: 'Stock Records',
  },
  {
    without: 'Manual phone approvals with no clear trail',
    withRationKart: 'Organized item-level review workflow',
    context: 'Approvals',
  },
  {
    without: 'Unclear stock status before issuing materials',
    withRationKart: 'Live stock availability visibility',
    context: 'Availability',
  },
  {
    without: 'Manual paper return slips easily misplaced',
    withRationKart: 'Digital return records with supporting photos',
    context: 'Returns',
  },
  {
    without: 'Difficult to trace what was issued or adjusted',
    withRationKart: 'Organized history and chronological audit trail',
    context: 'Accountability',
  },
  {
    without: 'Hours spent compiling disconnected summaries',
    withRationKart: 'Centralized reports with filters and CSV export',
    context: 'Reporting',
  },
];

export const WHY_RATIONKART_PILLARS = [
  {
    number: '01',
    title: 'Connected Workflow',
    description:
      'Material requests, approvals, inventory balances, stock receiving, returns, closing stock, and reporting operate as one connected system.',
  },
  {
    number: '02',
    title: 'Operational Visibility',
    description:
      'Know what is in the central store, what each location requested, what was approved, and what came back without chasing updates.',
  },
  {
    number: '03',
    title: 'Structured Processes',
    description:
      'Replace ad-hoc WhatsApp messages, verbal approvals, and paper registers with a repeatable digital workflow every team can follow.',
  },
  {
    number: '04',
    title: 'Built for Real Operations',
    description:
      'Designed around the daily realities of store keepers, area managers, procurement teams, and multi-location operational sites.',
  },
];

export const HOMEPAGE_FAQS = [
  {
    question: 'What is RationKart?',
    answer:
      'RationKart is a store and inventory management software designed to help businesses organize inventory, stock receiving, site-wise material requests, approval workflows, returns, closing stock management, and operational reporting.',
  },
  {
    question: 'Can RationKart manage inventory across multiple locations?',
    answer:
      'Yes. RationKart supports location-based material requests, closing stock entries by site, and operational workflows designed to give central stores and management clear visibility across connected locations.',
  },
  {
    question: 'Can employees request materials through RationKart?',
    answer:
      'Yes. Authorized team members can submit structured material requests specifying their location, required items, quantities, priority level, and operational notes — replacing informal WhatsApp messages and phone calls.',
  },
  {
    question: 'Can managers approve material requests?',
    answer:
      'Yes. Managers receive a dedicated review queue where they can approve, reject, or make item-level quantity modifications while adding request comments before materials are issued.',
  },
  {
    question: 'Does RationKart support stock receiving?',
    answer:
      'Yes. RationKart includes a stock receiving workflow for recording incoming items, supplier information, receiving dates, quantities, complete receiving history, and printable receiving vouchers.',
  },
  {
    question: 'Can businesses manage returns?',
    answer:
      'Yes. Operational locations can submit return requests with item quantities, return reasons, and supporting photos so store teams can inspect, review, and update records accurately.',
  },
  {
    question: 'Can I import inventory from Excel or CSV?',
    answer:
      'Yes. RationKart includes a Bulk CSV Import workflow with downloadable templates, data preview, automatic validation, and error detection so you can bring existing spreadsheets into the system faster.',
  },
  {
    question: 'Does RationKart provide reports?',
    answer:
      'Yes. RationKart provides request and return reporting with summary metrics, date range filters, status filters, detailed line-item tables, and CSV export for management review.',
  },
  {
    question: 'Is RationKart suitable for multiple operational locations?',
    answer:
      'Yes. RationKart is specifically designed around central-store-to-site workflows, connecting central stores, area managers, and individual operational locations on a single platform.',
  },
  {
    question: 'How can I see RationKart in action?',
    answer:
      'Book a free demo through our website. Our team will walk you through the live workflows — from site material requests to approvals, stock receiving, returns, and reports — tailored to your operational setup.',
  },
];

export interface IndustryItem {
  id: string;
  title: string;
  summary: string;
  challenge: string;
  solution: string;
  mediaKey: MediaKey;
  workflows: string[];
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'multi-location',
    title: 'Multi-Location Businesses',
    summary:
      'Manage inventory and site-wise material requests across branches, depots, and regional operational sites from one central store.',
    challenge:
      'Branches request supplies over calls and messages, leaving central stores unsure of stock availability or what was previously dispatched.',
    solution:
      'Standardize requisitions by site, enforce area manager approvals, and track every inward and outward movement in one ledger.',
    mediaKey: 'warehouseCentralStore',
    workflows: ['Centralized Item Master', 'Site-Wise Requests', 'Area Manager Approvals'],
  },
  {
    id: 'food-catering',
    title: 'Food & Catering Operations',
    summary:
      'Organize daily dry rations, packaging, and consumable requirements across catering venues, outlets, and service locations.',
    challenge:
      'High-frequency daily stock movements and urgent event requests make manual registers error-prone and closing stock hard to verify.',
    solution:
      'Keep receiving records tied to suppliers, monitor low-stock alerts before service peaks, and log closing stock by location and date.',
    mediaKey: 'centralKitchenOperations',
    workflows: ['Stock Availability Alerts', 'Daily Closing Stock', 'Supplier Stock Receiving'],
  },
  {
    id: 'central-kitchens',
    title: 'Central Kitchens',
    summary:
      'Maintain visibility into raw materials, dry ingredients, and packaging requests across commissaries and connected outlet kitchens.',
    challenge:
      'Kitchen teams often over-order or run short when central store stock balances are hidden inside outdated spreadsheets.',
    solution:
      'Display live store availability during requisitioning, review item quantities centrally, and record returns cleanly.',
    mediaKey: 'storeManagerTablet',
    workflows: ['Live Availability Checks', 'Item-Level Adjustments', 'Return Tracking'],
  },
  {
    id: 'manufacturing',
    title: 'Manufacturing & Production',
    summary:
      'Control consumable issues, production floor material requests, incoming supplier deliveries, and store inventory records.',
    challenge:
      'Production supervisors wait on unclear approvals while store keepers struggle to reconcile issued materials and floor returns.',
    solution:
      'Bring structure to material requisitions with priority flags, printable receiving vouchers, audit trails, and CSV reporting.',
    mediaKey: 'manufacturingSupplyStore',
    workflows: ['Stock Receiving Vouchers', 'Audit Trail Logs', 'Role-Based Access'],
  },
  {
    id: 'hospitality-facilities',
    title: 'Hospitality & Facilities',
    summary:
      'Coordinate housekeeping supplies, maintenance consumables, and store requisitions across properties, blocks, and facility teams.',
    challenge:
      'Multiple facility sites lead to fragmented purchasing, unverified returns, and limited visibility into monthly consumption.',
    solution:
      'Centralize store stock, organize requests by facility site, collaborate inside request threads, and export location-wise reports.',
    mediaKey: 'materialDispatchLoading',
    workflows: ['Location-Wise Reports', 'Request Comments & Mentions', 'Bulk CSV Import'],
  },
];

export type ShowcaseTabKey =
  | 'dashboard'
  | 'inventory'
  | 'new-request'
  | 'approvals'
  | 'receiving'
  | 'returns'
  | 'reports';

export interface FeaturePageConfig {
  slug: string;
  navTitle: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  kicker: string;
  h1: string;
  subtitle: string;
  showcaseTab: ShowcaseTabKey;
  mediaKey: MediaKey;
  painPoints: { title: string; detail: string }[];
  capabilities: { title: string; detail: string }[];
  workflowHighlights: string[];
  faqs: { question: string; answer: string }[];
  relatedSlugs: string[];
}

export const FEATURE_PAGES: Record<string, FeaturePageConfig> = {
  'inventory-management-software': {
    slug: 'inventory-management-software',
    navTitle: 'Inventory Management Software',
    metaTitle: 'Inventory Management Software for Central Stores – RationKart',
    metaDescription:
      'Maintain a centralized item master, real-time stock quantities, low-stock alerts, stock adjustments, and inventory valuation with RationKart.',
    keywords: [
      'Inventory Management Software',
      'Central Store Management Software',
      'Stock Management Software',
      'Inventory Control System',
      'Inventory Tracking Software',
    ],
    kicker: 'Centralized Inventory Control',
    h1: 'Know What You Have in Store. Before Your Sites Need It.',
    subtitle:
      'Maintain one accurate inventory ledger across items, categories, units, quantities, and stock values — replacing scattered Excel sheets and manual registers.',
    showcaseTab: 'inventory',
    mediaKey: 'storeManagerTablet',
    painPoints: [
      {
        title: 'Outdated Excel Stock Sheets',
        detail: 'Spreadsheets break when multiple store staff update quantities manually or forget to record daily issues.',
      },
      {
        title: 'Surprise Stockouts at Critical Moments',
        detail: 'Without clear low-stock and out-of-stock visibility, teams only discover shortages after a site raises an urgent request.',
      },
      {
        title: 'Untraceable Manual Stock Changes',
        detail: 'Adjustments for damaged goods or physical counts vanish without a structured stock movement history.',
      },
    ],
    capabilities: [
      {
        title: 'Structured Item Master',
        detail: 'Organize SKUs by category, measurement unit, reorder thresholds, and unit valuation in a searchable catalog.',
      },
      {
        title: 'Low-Stock & Out-of-Stock Visibility',
        detail: 'Immediately spot items running low or depleted so replenishment begins before operational sites face delays.',
      },
      {
        title: 'Stock Adjustments & Movement History',
        detail: 'Record stock corrections with notes and review a complete ledger of inward, outward, and adjustment movements.',
      },
      {
        title: 'Bulk CSV Import with Validation',
        detail: 'Bring your existing inventory sheets into RationKart quickly using template downloads, preview tables, and error checks.',
      },
    ],
    workflowHighlights: [
      'Search and filter items by category, status, or stock level',
      'View inventory valuation across active store stock',
      'Link live stock balances directly to site material requests',
      'Maintain an audit trail of every stock modification',
    ],
    faqs: [
      {
        question: 'How does RationKart replace Excel for inventory tracking?',
        answer:
          'RationKart centralizes your item master, incoming stock receiving, approved material issues, returns, and adjustments in one live ledger so stock numbers stay synchronized without manual spreadsheet formulas.',
      },
      {
        question: 'Can we import our existing item list from Excel?',
        answer:
          'Yes. Use the Bulk CSV Import tool to upload your existing item catalog, preview rows, catch formatting errors before importing, and get your store operational quickly.',
      },
      {
        question: 'Does RationKart highlight low-stock and out-of-stock items?',
        answer:
          'Yes. Store keepers and managers can filter directly by stock status to see low-stock and out-of-stock items alongside current quantities.',
      },
    ],
    relatedSlugs: [
      'material-requisition-software',
      'stock-receiving-software',
      'multi-location-inventory-management',
    ],
  },
  'material-requisition-software': {
    slug: 'material-requisition-software',
    navTitle: 'Material Requisition Software',
    metaTitle: 'Material Requisition Software for Multi-Site Teams – RationKart',
    metaDescription:
      'Replace WhatsApp messages and paper slips with structured site-wise material requests, stock availability checks, priority tags, and status tracking.',
    keywords: [
      'Material Requisition Software',
      'Material Request Management Software',
      'Stock Request Management Software',
      'Material Management Software',
    ],
    kicker: 'Site-Wise Material Requisition',
    h1: 'Every Location. Every Material Request. Organized in One Place.',
    subtitle:
      'Allow operational teams and sites to submit structured material requests with quantities, priority, and live stock availability — ending WhatsApp coordination.',
    showcaseTab: 'new-request',
    mediaKey: 'materialDispatchLoading',
    painPoints: [
      {
        title: 'Requests Buried in WhatsApp Chats',
        detail: 'Voice notes, half-typed messages, and forwarded lists lead to missed items, wrong quantities, and constant follow-up calls.',
      },
      {
        title: 'Ordering Without Stock Visibility',
        detail: 'Sites request items that are already out of stock in the central store, creating back-and-forth delays.',
      },
      {
        title: 'No History of Previous Site Orders',
        detail: 'When teams cannot easily view past requisitions or drafts, duplicate requests and confusion become routine.',
      },
    ],
    capabilities: [
      {
        title: 'Location-Tagged Requisitions',
        detail: 'Every material request clearly identifies the requesting site, items, required quantities, priority level, and operational notes.',
      },
      {
        title: 'Live Stock Availability Check',
        detail: 'Show available store quantities alongside requested amounts with clear stock warnings during requisition entry.',
      },
      {
        title: 'Draft Requests & Request History',
        detail: 'Save work-in-progress requisitions as drafts and review the live status of all previously submitted requests.',
      },
      {
        title: 'Request-Level Team Comments',
        detail: 'Keep clarifications, delivery notes, and @mentions attached directly to the request record.',
      },
    ],
    workflowHighlights: [
      'Select operational site and add multiple items cleanly',
      'Flag urgent requirements with structured priority levels',
      'Validate requested quantities against current store availability',
      'Track each request from Draft to Pending, Approved, or Issued',
    ],
    faqs: [
      {
        question: 'How do site teams submit material requests in RationKart?',
        answer:
          'Authorized site staff select their location, pick required items from the item master, enter quantities, set priority, add notes, and submit directly into the approval queue.',
      },
      {
        question: 'Can teams check store stock before submitting a request?',
        answer:
          'Yes. RationKart displays stock availability indicators and warns when requested quantities exceed available central store stock.',
      },
      {
        question: 'Can requests be saved as drafts before submission?',
        answer:
          'Yes. Teams can prepare requests incrementally as drafts and submit them once the full requirement list is confirmed.',
      },
    ],
    relatedSlugs: [
      'stock-request-approval-workflow',
      'inventory-management-software',
      'multi-location-inventory-management',
    ],
  },
  'stock-receiving-software': {
    slug: 'stock-receiving-software',
    navTitle: 'Stock Receiving Software',
    metaTitle: 'Stock Receiving & Inward Management Software – RationKart',
    metaDescription:
      'Record incoming store stock with supplier details, receiving dates, item quantities, complete receiving history, and printable receiving vouchers.',
    keywords: [
      'Stock Receiving Software',
      'Stock inward and outward management software',
      'Central Store Management Software',
      'Inventory Tracking Software',
    ],
    kicker: 'Inward Stock & Receiving',
    h1: 'Know Exactly What Comes Into Your Store. Every Single Delivery.',
    subtitle:
      'Record incoming supplier stock with supplier information, receiving dates, verified item quantities, full history, and printable receiving vouchers.',
    showcaseTab: 'receiving',
    mediaKey: 'warehouseCentralStore',
    painPoints: [
      {
        title: 'Handwritten Inward Registers',
        detail: 'Paper inward logs are difficult to search when verifying supplier deliveries or reconciling monthly stock totals.',
      },
      {
        title: 'Delayed Stock Updates After Delivery',
        detail: 'When incoming stock sits unrecorded in notebooks, site managers assume items are still unavailable.',
      },
      {
        title: 'Missing Delivery Documentation',
        detail: 'Without standardized receiving vouchers, matching physical inward stock against accounts records takes hours.',
      },
    ],
    capabilities: [
      {
        title: 'Structured Supplier Receiving Logs',
        detail: 'Capture supplier name, receiving date, reference notes, and exact line-item quantities in seconds.',
      },
      {
        title: 'Automatic Inventory Synchronization',
        detail: 'Keep central store stock balances aligned with verified incoming deliveries.',
      },
      {
        title: 'Complete Receiving History',
        detail: 'Search and filter past inward records by supplier, date range, or item without flipping through registers.',
      },
      {
        title: 'Printable Receiving Vouchers',
        detail: 'Generate clean, structured receiving vouchers for store filing, verification, and accounts handoff.',
      },
    ],
    workflowHighlights: [
      'Log supplier deliveries with date and reference numbers',
      'Verify multi-item quantities in a single receiving entry',
      'Print clean receiving vouchers for physical documentation',
      'Audit historical inward records anytime',
    ],
    faqs: [
      {
        question: 'What details can be recorded during stock receiving?',
        answer:
          'Store teams can record the supplier name, receiving date, received items, quantities, notes, and generate a printable receiving voucher.',
      },
      {
        question: 'Can we view past stock receiving history?',
        answer:
          'Yes. Every inward entry is stored in a searchable receiving history log so store keepers and managers can review past deliveries anytime.',
      },
      {
        question: 'Does RationKart generate printable receiving vouchers?',
        answer:
          'Yes. Each stock receiving entry can be viewed and printed as a structured receiving voucher for internal records and supplier verification.',
      },
    ],
    relatedSlugs: [
      'inventory-management-software',
      'return-management',
      'material-requisition-software',
    ],
  },
  'stock-request-approval-workflow': {
    slug: 'stock-request-approval-workflow',
    navTitle: 'Stock Request Approval Workflow',
    metaTitle: 'Material Request Approval Workflow Software – RationKart',
    metaDescription:
      'Review site material requests, approve or reject items, modify approved quantities, collaborate with comments, and maintain full approval accountability.',
    keywords: [
      'Stock Request Approval Software',
      'Material requisition software with approval',
      'Material approval workflow software',
      'Store Management Software',
    ],
    kicker: 'Manager Review & Governance',
    h1: 'Bring Structure and Accountability to Every Material Approval.',
    subtitle:
      'Give managers and area managers a clear queue to review site requests, make item-level quantity decisions, and keep discussions attached to each request.',
    showcaseTab: 'approvals',
    mediaKey: 'manufacturingSupplyStore',
    painPoints: [
      {
        title: 'Verbal and Phone-Call Approvals',
        detail: 'Approving stock over phone calls creates disputes later over who authorized what quantity.',
      },
      {
        title: 'All-or-Nothing Bottlenecks',
        detail: 'Without item-level adjustments, managers must reject an entire request just to revise one over-ordered line item.',
      },
      {
        title: 'Disconnected Approval Follow-Ups',
        detail: 'Questions about urgent requests happen in separate chats, disconnected from the actual material list.',
      },
    ],
    capabilities: [
      {
        title: 'Dedicated Pending Approvals Queue',
        detail: 'Surface pending site requests sorted by priority and date so managers review critical needs first.',
      },
      {
        title: 'Item-Level Decisions & Quantity Edits',
        detail: 'Approve, reject, or modify quantities on individual line items while keeping the original requested quantity visible.',
      },
      {
        title: 'Inline Comments & Team @Mentions',
        detail: 'Ask site teams for clarification or leave dispatch instructions directly inside the request thread.',
      },
      {
        title: 'Role-Based Permissions & Audit Trail',
        detail: 'Assign clear responsibilities across Admin, Manager, Area Manager, Store Keeper, Staff, and Viewer roles with complete activity logs.',
      },
    ],
    workflowHighlights: [
      'Review pending requests with live store stock context',
      'Approve full requests or adjust individual item quantities',
      'Record approval remarks and collaborate via @mentions',
      'Preserve a permanent audit trail of every decision',
    ],
    faqs: [
      {
        question: 'Can managers adjust requested quantities before approving?',
        answer:
          'Yes. Managers can make item-level decisions, including modifying approved quantities or rejecting specific line items without canceling the entire request.',
      },
      {
        question: 'Can teams discuss a request inside RationKart?',
        answer:
          'Yes. RationKart supports request-level comments and @mentions so all questions and approvals remain attached to the exact material request.',
      },
      {
        question: 'Does RationKart record who approved a request and when?',
        answer:
          'Yes. Every approval, quantity modification, and rejection is logged in the system audit trail with user and timestamp details.',
      },
    ],
    relatedSlugs: [
      'material-requisition-software',
      'inventory-management-software',
      'multi-location-inventory-management',
    ],
  },
  'return-management': {
    slug: 'return-management',
    navTitle: 'Return Management',
    metaTitle: 'Store Material Return Management Software – RationKart',
    metaDescription:
      'Keep stock returns from operational sites organized and traceable with item details, return reasons, supporting photos, and manager review workflows.',
    keywords: [
      'Return Management',
      'Stock Reconciliation Software',
      'Store and Inventory Management Software',
      'Inventory Reporting Software',
    ],
    kicker: 'Traceable Material Returns',
    h1: 'Keep Every Material Return Organized, Documented, and Traceable.',
    subtitle:
      'Manage site return requests with item quantities, clear return reasons, supporting photos, and structured review workflows from site back to central store.',
    showcaseTab: 'returns',
    mediaKey: 'centralKitchenOperations',
    painPoints: [
      {
        title: 'Unrecorded Surplus Coming Back From Sites',
        detail: 'Unused or damaged items returned from locations often sit uncounted in the store without updating inventory records.',
      },
      {
        title: 'No Proof of Condition or Return Reason',
        detail: 'Without return reasons and supporting photos, store teams and managers lack clarity on why materials were sent back.',
      },
      {
        title: 'Missing Return Data in Reports',
        detail: 'When returns live on loose slips, management cannot separate net consumption from returned stock.',
      },
    ],
    capabilities: [
      {
        title: 'Structured Site Return Requests',
        detail: 'Capture location, returned items, quantities, and standardized return reasons in one organized submission.',
      },
      {
        title: 'Supporting Photo Evidence',
        detail: 'Attach photos of damaged, expired, or surplus items directly to the return record for transparent verification.',
      },
      {
        title: 'Review & Verification Workflow',
        detail: 'Track return status from submitted to reviewed and accepted so store teams verify physical receipt.',
      },
      {
        title: 'Dedicated Return Reports & Exports',
        detail: 'Filter return records by location, date, or status and export detailed CSV summaries.',
      },
    ],
    workflowHighlights: [
      'Log returned items with quantities and clear reasons',
      'Attach condition photos directly to return entries',
      'Review and verify returns before closing records',
      'Analyze return trends in operational reports',
    ],
    faqs: [
      {
        question: 'Can sites attach photos to material return requests?',
        answer:
          'Yes. Operational teams can include supporting photos along with item quantities and return reasons so managers and store keepers can review condition clearly.',
      },
      {
        question: 'How are returns reviewed in RationKart?',
        answer:
          'Submitted return requests move through a structured review status workflow, ensuring returned materials are checked and logged cleanly.',
      },
      {
        question: 'Are returns included in RationKart reporting?',
        answer:
          'Yes. RationKart provides dedicated return reports with date and status filters alongside CSV export capabilities.',
      },
    ],
    relatedSlugs: [
      'stock-receiving-software',
      'inventory-management-software',
      'multi-location-inventory-management',
    ],
  },
  'multi-location-inventory-management': {
    slug: 'multi-location-inventory-management',
    navTitle: 'Multi-Location Inventory Management',
    metaTitle: 'Multi-Location Inventory Management Software – RationKart',
    metaDescription:
      'Connect your central store with every operational site. Manage location-wise material requests, closing stock, role-based access, and reports in RationKart.',
    keywords: [
      'Multi-Location Inventory Management',
      'Store inventory management software for multiple locations',
      'Inventory software for multiple sites',
      'Multi-location stock management software',
      'Stock Reconciliation Software',
    ],
    kicker: 'Central Store to Every Site',
    h1: 'Complete Operational Visibility Across Every Connected Location.',
    subtitle:
      'Connect your central store, area managers, and operational sites through location-based material requests, closing stock tracking, and unified reporting.',
    showcaseTab: 'reports',
    mediaKey: 'warehouseCentralStore',
    painPoints: [
      {
        title: 'Blind Spots Between Central Store and Sites',
        detail: 'Management lacks a clear view of what each site requested, received, returned, and still holds in closing stock.',
      },
      {
        title: 'Inconsistent Processes Across Branches',
        detail: 'Every location uses its own register or spreadsheet format, making consolidated reporting slow and unreliable.',
      },
      {
        title: 'Uncontrolled Access to Operational Records',
        detail: 'Shared spreadsheets expose everything to everyone with no separation between site staff, store keepers, and managers.',
      },
    ],
    capabilities: [
      {
        title: 'Location-Wise Material Workflows',
        detail: 'Tag every requisition, return, and closing stock record to its specific operational location.',
      },
      {
        title: 'Closing Stock Tracking by Location & Date',
        detail: 'Record periodic closing stock per site and maintain historical records for review and reconciliation.',
      },
      {
        title: 'Role-Based Team Organization',
        detail: 'Structure access across Admin, Manager, Area Manager, Store Keeper, Staff, and Viewer roles.',
      },
      {
        title: 'Consolidated Reports & CSV Export',
        detail: 'Filter request and return data across locations, review summary metrics, and export clean CSV tables.',
      },
    ],
    workflowHighlights: [
      'Coordinate central store dispatches across multiple operational sites',
      'Log and compare historical closing stock by location and date',
      'Assign role-specific permissions for multi-tier teams',
      'Export location-wise operational reports in one click',
    ],
    faqs: [
      {
        question: 'How does RationKart handle closing stock across multiple sites?',
        answer:
          'RationKart lets teams record closing stock by location and date, keeping a structured historical record that managers can review anytime.',
      },
      {
        question: 'Can different team members have different access levels?',
        answer:
          'Yes. RationKart organizes users into operational roles including Admin, Manager, Area Manager, Store Keeper, Staff, and Viewer.',
      },
      {
        question: 'Can management export reports across locations?',
        answer:
          'Yes. The Reports & Exports module supports date and status filters with summary metrics, detailed tables, and CSV export.',
      },
    ],
    relatedSlugs: [
      'inventory-management-software',
      'material-requisition-software',
      'stock-request-approval-workflow',
    ],
  },
};

export interface ResourceArticle {
  id: string;
  category: string;
  readTime: string;
  title: string;
  summary: string;
  takeaways: string[];
  sections: { heading: string; body: string }[];
}

export const RESOURCE_ARTICLES: ResourceArticle[] = [
  {
    id: 'replace-excel-whatsapp-store-operations',
    category: 'Operations Playbook',
    readTime: '5 min read',
    title: 'How to Move Store Material Requests Off WhatsApp and Excel Without Disrupting Daily Operations',
    summary:
      'A practical step-by-step transition checklist for businesses replacing scattered chat requests and spreadsheets with a structured digital store workflow.',
    takeaways: [
      'Clean and standardize your Item Master before importing via CSV.',
      'Set a clear daily cutoff window for site-wise material requisitions.',
      'Move approval decisions out of phone calls into a single review queue.',
    ],
    sections: [
      {
        heading: 'Why WhatsApp and Excel Break Down as Locations Grow',
        body: 'When a business operates a single store and one site, quick messages feel fast. Once multiple sites request materials daily, messages get buried, items are duplicated or missed, and spreadsheets fall behind physical shelf counts within days.',
      },
      {
        heading: 'Step 1: Standardize Your Item Master & Units',
        body: 'Start by consolidating duplicate item names across existing Excel sheets. Assign consistent categories, standard measurement units (Kg, Litre, Box, Pack), and realistic minimum stock levels so every site requests the exact same SKU.',
      },
      {
        heading: 'Step 2: Establish a Repeatable Request-to-Approval Rhythm',
        body: 'Give site supervisors a single form to submit location-tagged requisitions with priority and notes. Route all submissions to a manager review queue where quantities can be adjusted line by line before the store keeper prepares dispatch.',
      },
      {
        heading: 'Step 3: Close the Loop with Receiving & Closing Stock',
        body: 'Ensure every incoming supplier delivery is logged with a receiving entry and schedule routine closing stock checks per location. Within two weeks, your operational records become reliable enough for management reporting.',
      },
    ],
  },
  {
    id: 'central-store-closing-stock-guide',
    category: 'Inventory Control',
    readTime: '4 min read',
    title: 'Closing Stock Discipline: Keeping Multi-Location Inventory Records Accurate Every Week',
    summary:
      'Learn how structured closing stock entries by location and date help operational managers spot discrepancies early and reduce unnecessary re-ordering.',
    takeaways: [
      'Record closing stock on a consistent schedule tied to location and date.',
      'Compare site closing balances before approving fresh material requests.',
      'Maintain historical closing snapshots to spot unusual usage spikes.',
    ],
    sections: [
      {
        heading: 'The Missing Link in Multi-Site Material Management',
        body: 'Many businesses track what leaves the central store, yet have zero visibility into what remains unused at operational sites. Without closing stock records, sites often re-request items already sitting on their local shelves.',
      },
      {
        heading: 'Structuring Location-Wise Closing Stock Entries',
        body: 'Group high-value and fast-moving consumables first. Have site teams enter closing quantities by date in a digital ledger rather than paper sheets, ensuring historical snapshots remain searchable for area managers.',
      },
      {
        heading: 'Turning Closing Stock Into Smarter Approvals',
        body: 'When managers review incoming requests alongside recent closing stock history and return logs, item-level quantity adjustments become objective and transparent.',
      },
    ],
  },
  {
    id: 'stock-receiving-sop-checklist',
    category: 'Store SOP',
    readTime: '4 min read',
    title: 'Standard Operating Procedure for Central Store Stock Receiving & Supplier Vouchers',
    summary:
      'A clean inward verification checklist for store keepers to record supplier deliveries, verify quantities, and maintain audit-ready receiving vouchers.',
    takeaways: [
      'Log supplier name, delivery date, and verified physical count immediately upon arrival.',
      'Separate damaged or short-delivered goods before confirming inward quantities.',
      'Archive printable receiving vouchers for accounts and audit reconciliation.',
    ],
    sections: [
      {
        heading: 'Why Inward Accuracy Controls Everything Downstream',
        body: 'Every stock availability check, approval decision, and valuation figure depends on accurate inward logging. If a supplier delivery is entered two days late, site teams see false stockouts.',
      },
      {
        heading: 'The 4-Point Receiving Check',
        body: 'Verify the supplier name and invoice reference, count physical units against ordered quantities, record line items immediately into the receiving system, and generate a printable receiving voucher for physical filing.',
      },
    ],
  },
  {
    id: 'material-return-traceability',
    category: 'Accountability',
    readTime: '3 min read',
    title: 'Why Material Returns Need Reasons, Photos, and a Review Workflow',
    summary:
      'How structured return requests prevent unaccounted surplus, document damaged stock clearly, and keep store-to-site records reconciled.',
    takeaways: [
      'Require a clear return reason for every site return submission.',
      'Attach condition photos for damaged, expired, or rejected materials.',
      'Review and confirm physical receipt at the central store before closing the return.',
    ],
    sections: [
      {
        heading: 'Closing the Reverse Loop From Site to Store',
        body: 'Materials regularly return from catering venues, production floors, or branch locations due to excess allocation, menu changes, or transit damage. Informal returns create silent gaps between system stock and physical shelves.',
      },
      {
        heading: 'Documented Returns Build Team Accountability',
        body: 'Capturing item quantities, return reasons, and supporting photos in a dedicated return request gives store keepers and managers complete clarity before items are restocked or written off.',
      },
    ],
  },
];
