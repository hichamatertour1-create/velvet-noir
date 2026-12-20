"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Tag } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { onSale } from "@/lib/products";

export function SaleContent() {
  return (
    <main className="min-h-screen bg-midnight text-pearl">
      <section className="relative overflow-hidden border-b border-border/50">
        <div className="absolute inset-0 bg-gradient-to-br from-midnight via-midnight-soft to-midnight" />
        <div className="absolute top-1/4 right-1/4 w-[460px] h-[460px] bg-velvet/10 rounded-full blur-3xl" />
        <div className="grain" />

        <div className="container relative z-10 py-20 lg:py-28 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-flex items-center gap-2 eyebrow eyebrow--accent mb-4">
              <Tag className="h-4 w-4" />
              Private Sale
            </span>
            <h1 className="display text-5xl lg:text-7xl font-light text-pearl mb-6">
              The <span className="gradient-text">Sale</span>
            </h1>
            <p className="text-lg text-pearl-muted max-w-2xl mx-auto">
              Selected pieces from our collection at exclusive prices. Limited quantities, while
              they last.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
            <p className="text-sm text-pearl-muted">
              {onSale.length} {onSale.length === 1 ? "piece" : "pieces"} on sale
            </p>
            <Link href="/shop" className="link-line text-sm text-pearl-muted hover:text-pearl">
              View all products <ArrowRight className="inline h-4 w-4 ml-1" />
            </Link>
          </div>

          {onSale.length > 0 ? (
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15 }}
            >
              {onSale.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </motion.div>
          ) : (
            <div className="bg-midnight-soft/50 border border-border/50 rounded-2xl p-12 text-center">
              <h2 className="headline text-2xl mb-3">No sale pieces right now</h2>
              <p className="text-pearl-muted mb-6">
                Our next private sale is coming soon. Explore the full collection in the meantime.
              </p>
              <Link href="/shop" className="btn btn--primary">
                Shop All Products
              </Link>
            </div>
          )}

          <div className="mt-16 rounded-2xl bg-gradient-to-r from-velvet/10 to-champagne/10 border border-border p-8 md:p-10 text-center">
            <h3 className="headline text-2xl md:text-3xl mb-3">Be first to know</h3>
            <p className="text-pearl-muted mb-6 max-w-md mx-auto">
              Join the Velvet Circle for early access to private sales and new collections.
            </p>
            <Link href="/register" className="btn btn--outline">
              Join the Velvet Circle
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
