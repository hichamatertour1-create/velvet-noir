import { Metadata } from "next";
import { motion } from "framer-motion";
import { ChevronDown, Filter, X } from "lucide-react";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { products, categories } from "@/lib/products";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Shop All",
  description: "Browse our complete collection of luxury women's fashion. Dresses, tops, outerwear, accessories, and more.",
};

const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name-asc", label: "Name: A-Z" },
];

const COLORS = [
  { name: "Midnight", value: "#0A0A0F" },
  { name: "Noir", value: "#1A0B1B" },
  { name: "Plum", value: "#2D1B3D" },
  { name: "Champagne", value: "#E8D5B7" },
  { name: "Pearl", value: "#F5F0EB" },
  { name: "Rose", value: "#C97B8D" },
];

const SIZES = ["XS", "S", "M", "L", "XL", "24", "25", "26", "27", "28", "29", "30", "35", "36", "37", "38", "39", "40", "41"];

export default function ShopPage() {
  return (
    <>
      {/* Page Header */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden" aria-labelledby="shop-title">
        <div className="absolute inset-0 bg-gradient-to-br from-midnight via-midnight-soft to-midnight" />
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-velvet/10 rounded-full blur-3xl" />
        <div className="grain" />

        <div className="container relative z-10 py-20 lg:py-32 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <motion.span className="inline-block eyebrow eyebrow--accent mb-4">Shop Collection</motion.span>
            <motion.h1 id="shop-title" className="display text-5xl lg:text-7xl font-light text-pearl mb-6">
              All
              <br />
              <span className="gradient-text">Products</span>
            </motion.h1>
            <motion.p className="text-lg text-pearl-muted max-w-2xl mx-auto">
              Discover our complete collection of luxury women's fashion. Each piece crafted with precision and passion.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Shop Content */}
      <section className="section" aria-labelledby="shop-heading">
        <div className="container">
          <div className="grid lg:grid-cols-4 gap-8 lg:gap-10">
            {/* Sidebar Filters */}
            <aside className="lg:col-span-1">
              <motion.div className="sticky top-24 space-y-8" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                {/* Categories */}
                <div className="bg-midnight-soft/50 border border-border/50 rounded-2xl p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-medium text-pearl">Categories</h3>
                    <button className="text-sm text-velvet-light hover:text-velvet">Clear All</button>
                  </div>
                  <div className="space-y-2">
                    {categories.map((cat) => (
                      <Link
                        key={cat.id}
                        href={cat.id === "all" ? "/shop" : `/shop?category=${cat.id}`}
                        className="flex items-center justify-between w-full px-3 py-2.5 rounded-xl text-sm text-pearl-muted hover:text-pearl hover:bg-midnight-elevated/50 transition-colors"
                      >
                        {cat.name}
                        <span className="text-xs text-pearl-muted/60 bg-midnight-elevated px-2 py-0.5 rounded-full">{cat.count}</span>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="bg-midnight-soft/50 border border-border/50 rounded-2xl p-5">
                  <h3 className="font-medium text-pearl mb-4">Price Range</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-pearl-muted">SAR 0</span>
                      <span className="font-medium text-pearl">SAR 5000+</span>
                    </div>
                    <input type="range" min="0" max="5000" value="5000" className="w-full h-2 bg-midnight rounded-full appearance-none accent-velvet" />
                    <div className="flex gap-2">
                      <input type="number" placeholder="Min" className="flex-1 px-3 py-2 text-sm bg-midnight border border-border/50 rounded-xl text-pearl placeholder:text-pearl-muted/50 focus:outline-none focus:border-velvet" />
                      <input type="number" placeholder="Max" className="flex-1 px-3 py-2 text-sm bg-midnight border border-border/50 rounded-xl text-pearl placeholder:text-pearl-muted/50 focus:outline-none focus:border-velvet" />
                    </div>
                  </div>
                </div>

                {/* Colors */}
                <div className="bg-midnight-soft/50 border border-border/50 rounded-2xl p-5">
                  <h3 className="font-medium text-pearl mb-4">Colors</h3>
                  <div className="flex flex-wrap gap-2">
                    {COLORS.map((color) => (
                      <button
                        key={color.name}
                        className="w-9 h-9 rounded-full border-2 border-border/50 hover:border-velvet/50 transition-colors relative group"
                        style={{ backgroundColor: color.value }}
                        title={color.name}
                      >
                        <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 text-[10px] font-bold text-pearl">✓</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sizes */}
                <div className="bg-midnight-soft/50 border border-border/50 rounded-2xl p-5">
                  <h3 className="font-medium text-pearl mb-4">Sizes</h3>
                  <div className="flex flex-wrap gap-2">
                    {SIZES.map((size) => (
                      <button
                        key={size}
                        className="min-w-[40px] h-9 rounded-xl border border-border/50 text-sm font-medium text-pearl-muted hover:text-pearl hover:border-velvet/50 hover:bg-midnight-elevated/50 transition-all"
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Clear Filters */}
                <button className="w-full btn btn--ghost">
                  <X className="h-4 w-4 mr-2" />
                  Clear All Filters
                </button>
              </motion.div>
            </aside>

            {/* Product Grid */}
            <div className="lg:col-span-3">
              {/* Toolbar */}
              <motion.div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 p-4 bg-midnight-soft/50 border border-border/50 rounded-2xl" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-pearl-muted">{products.length} products</span>
                  <div className="relative">
                    <select className="appearance-none px-10 py-2 text-sm bg-midnight border border-border/50 rounded-xl text-pearl focus:outline-none focus:border-velvet cursor-pointer">
                      {SORT_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-pearl-muted pointer-events-none" />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 rounded-xl bg-midnight border border-border/50 text-pearl-muted hover:text-pearl hover:border-velvet/50 hover:bg-midnight-elevated transition-colors" aria-label="Grid view">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
                  </button>
                  <button className="p-2 rounded-xl bg-midnight border border-border/50 text-pearl-muted hover:text-pearl hover:border-velvet/50 hover:bg-midnight-elevated transition-colors" aria-label="List view">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                  </button>
                </div>
              </motion.div>

              {/* Product Grid */}
              <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                {products.map((product, i) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </motion.div>

              {/* Pagination */}
              <motion.nav className="flex items-center justify-center gap-2 mt-12" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                <button className="w-10 h-10 rounded-xl bg-midnight border border-border/50 text-pearl-muted hover:text-pearl hover:border-velvet/50 hover:bg-midnight-elevated transition-colors" aria-label="Previous page">
                  <ChevronDown className="h-5 w-5 rotate-180" />
                </button>
                <button className="w-10 h-10 rounded-xl bg-velvet text-midnight font-medium">1</button>
                <button className="w-10 h-10 rounded-xl bg-midnight border border-border/50 text-pearl-muted hover:text-pearl hover:border-velvet/50 hover:bg-midnight-elevated transition-colors" aria-label="Page 2">2</button>
                <button className="w-10 h-10 rounded-xl bg-midnight border border-border/50 text-pearl-muted hover:text-pearl hover:border-velvet/50 hover:bg-midnight-elevated transition-colors" aria-label="Page 3">3</button>
                <span className="text-pearl-muted/50 px-2">...</span>
                <button className="w-10 h-10 rounded-xl bg-midnight border border-border/50 text-pearl-muted hover:text-pearl hover:border-velvet/50 hover:bg-midnight-elevated transition-colors" aria-label="Page 12">12</button>
                <button className="w-10 h-10 rounded-xl bg-midnight border border-border/50 text-pearl-muted hover:text-pearl hover:border-velvet/50 hover:bg-midnight-elevated transition-colors" aria-label="Next page">
                  <ChevronDown className="h-5 w-5" />
                </button>
              </motion.nav>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}