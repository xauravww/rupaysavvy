import {
  ShieldCheck,
  Zap,
  Search,
  TrendingDown,
  Layers,
  ArrowUpRight,
} from "lucide-react";

const FeaturesShowcase = () => {
  return (
    <section className="py-16 md:py-24 bg-neutral-50 border-t border-neutral-200/70">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-12 gap-4">
          <div>
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-primary-700 bg-primary-50 border border-primary-200/70 px-3 py-1 rounded-full mb-3">
              Why Rupay Savvy
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 tracking-tight">
              Built for Smarter Shopping
            </h2>
          </div>
          <p className="text-sm md:text-base text-neutral-500 max-w-md">
            No fake MRP markups or spammy coupon walls. Every listing is checked before it hits the feed.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* 1. Hero Dark Bento Card */}
          <div className="md:col-span-7 bg-neutral-900 text-white rounded-3xl p-7 md:p-8 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -right-16 -top-16 w-64 h-64 bg-sky-500/15 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-sky-300 bg-white/10 border border-white/15 px-3 py-1 rounded-full mb-5">
                <ShieldCheck className="w-3.5 h-3.5" />
                Real Discount Check
              </div>
              <h3 className="text-2xl md:text-3xl font-display font-bold mb-3 leading-snug">
                Verified price drops, not inflated MRP tricks
              </h3>
              <p className="text-neutral-300 text-sm md:text-base leading-relaxed max-w-xl">
                Stores often raise the &ldquo;original&rdquo; price before a sale. We compare current prices against typical selling rates so you only see genuine savings.
              </p>
            </div>

            {/* Mini visual */}
            <div className="relative z-10 mt-7 bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-neutral-400">
                  Typical Price
                </div>
                <div className="text-lg font-semibold text-neutral-300 line-through">
                  ₹4,999
                </div>
              </div>
              <div className="h-8 w-px bg-white/15 hidden sm:block" />
              <div>
                <div className="text-[11px] uppercase tracking-wider text-emerald-300">
                  Verified Drop
                </div>
                <div className="text-xl font-bold text-white">₹2,799</div>
              </div>
              <span className="ml-auto inline-flex items-center gap-1 bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-xs font-semibold px-3 py-1.5 rounded-full">
                44% Real Off
              </span>
            </div>
          </div>

          {/* 2. Notion Live Sync Card */}
          <div className="md:col-span-5 bg-gradient-to-br from-primary-600 to-sky-700 text-white rounded-3xl p-7 md:p-8 flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center mb-5">
                <Layers className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl md:text-2xl font-display font-bold mb-2.5">
                Live Notion CMS Pipeline
              </h3>
              <p className="text-sky-100 text-sm leading-relaxed">
                New deals and full product breakdowns sync straight from Notion into the storefront without stale cache delays.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-2 text-xs font-medium text-sky-100">
              <span className="px-2.5 py-1 rounded-lg bg-white/15 border border-white/20">
                Notion DB
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-sky-200" />
              <span className="px-2.5 py-1 rounded-lg bg-white/15 border border-white/20">
                Live Feed
              </span>
            </div>
          </div>

          {/* 3. Instant Search */}
          <div className="md:col-span-4 bg-white border border-neutral-200/80 rounded-3xl p-6 md:p-7 flex flex-col justify-between hover:border-primary-300 transition-colors">
            <div>
              <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 border border-sky-100 flex items-center justify-center mb-4">
                <Search className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-1.5">
                Instant Debounced Search
              </h3>
              <p className="text-sm text-neutral-500 leading-relaxed">
                Filter across titles and reviews in real time from the top bar without full-page reloads.
              </p>
            </div>
            <div className="mt-5 px-3 py-2 rounded-xl bg-neutral-100 border border-neutral-200 text-xs text-neutral-500 flex items-center gap-2">
              <Search className="w-3.5 h-3.5 text-neutral-400" />
              <span>&ldquo;mechanical keyboard&rdquo;</span>
            </div>
          </div>

          {/* 4. Flash Drop Speed */}
          <div className="md:col-span-4 bg-white border border-neutral-200/80 rounded-3xl p-6 md:p-7 flex flex-col justify-between hover:border-primary-300 transition-colors">
            <div>
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 border border-amber-100 flex items-center justify-center mb-4">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-1.5">
                Short-Window Drops
              </h3>
              <p className="text-sm text-neutral-500 leading-relaxed">
                Lightning deals and bank-offer combos highlighted while stock is actually available.
              </p>
            </div>
            <div className="mt-5 flex items-center gap-2 text-xs font-medium text-amber-700 bg-amber-50 border border-amber-100 px-3 py-1.5 rounded-xl w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
              Updated continuously
            </div>
          </div>

          {/* 5. Price Context */}
          <div className="md:col-span-4 bg-white border border-neutral-200/80 rounded-3xl p-6 md:p-7 flex flex-col justify-between hover:border-primary-300 transition-colors">
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center mb-4">
                <TrendingDown className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-1.5">
                Zero Clutter Picks
              </h3>
              <p className="text-sm text-neutral-500 leading-relaxed">
                Every product card includes clear pros, pricing context, and direct store links.
              </p>
            </div>
            <div className="mt-5 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-xl w-fit">
              Direct merchant links
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesShowcase;
