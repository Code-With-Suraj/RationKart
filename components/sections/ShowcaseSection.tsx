import ProductShowcase from '@/components/mockups/ProductShowcase';

export default function ShowcaseSection() {
  return (
    <section
      id="product-showcase"
      className="py-20 sm:py-24 bg-slate-50/70 border-b border-slate-200/80 scroll-mt-16"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold tracking-wider text-blue-700">
            Interactive Product Tour
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
            Built for Real Store Operations
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Switch between RationKart&apos;s operational workspaces below to see how central stores, managers, and sites handle daily inventory, requisitions, approvals, receiving, returns, and reports.
          </p>
        </div>

        <ProductShowcase initialTab="dashboard" />
      </div>
    </section>
  );
}
