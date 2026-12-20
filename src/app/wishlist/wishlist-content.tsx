"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/products";
import { useWishlistStore } from "@/lib/wishlist-store";
import { useCartStore } from "@/lib/cart-store";

export function WishlistContent() {
  const [mounted, setMounted] = useState(false);
  const items = useWishlistStore((s) => s.items);
  const clearWishlist = useWishlistStore((s) => s.clearWishlist);
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleAddAll = () => {
    items.forEach((item) => {
      const product = products.find((p) => p.productId === item.productId);
      addItem({
        id: `${item.productId}-${product?.colors[0] ?? "#0A0A0F"}-${product?.sizes[0] ?? "S"}`,
        productId: item.productId,
        name: item.name,
        slug: item.slug,
        price: item.price,
        originalPrice: item.originalPrice,
        image: item.image,
        color: product?.colors[0] ?? "#0A0A0F",
        size: product?.sizes[0] ?? "S",
        quantity: 1,
      });
    });
    if (items.length > 0) openCart();
  };

  return (
    <main className="min-h-screen bg-midnight text-pearl">
      <section className="relative overflow-hidden border-b border-border/50">
        <div className="absolute inset-0 bg-gradient-to-br from-midnight via-midnight-soft to-midnight" />
        <div className="absolute top-1/4 left-1/4 w-[420px] h-[420px] bg-velvet/10 rounded-full blur-3xl" />
        <div className="grain" />

        <div className="container relative z-10 py-20 lg:py-28 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-flex items-center gap-2 eyebrow eyebrow--accent mb-4">
              <Heart className="h-4 w-4" />
              Saved For Later
            </span>
            <h1 className="display text-5xl lg:text-7xl font-light text-pearl mb-6">
              My <span className="gradient-text">Wishlist</span>
            </h1>
            <p className="text-lg text-pearl-muted max-w-2xl mx-auto">
              Your personal edit of loved pieces. Keep them here until you are ready to make them
              yours.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {!mounted ? (
            <div className="flex items-center justify-center py-20 text-pearl-muted">
              Loading your wishlist…
            </div>
          ) : items.length === 0 ? (
            <motion.div
              className="bg-midnight-soft/50 border border-border/50 rounded-2xl p-12 text-center max-w-xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="w-16 h-16 rounded-full bg-velvet/10 flex items-center justify-center mx-auto mb-6">
                <Heart className="h-8 w-8 text-velvet" />
              </div>
              <h2 className="headline text-2xl mb-3">Your wishlist is empty</h2>
              <p className="text-pearl-muted mb-8">
                Tap the heart on any product to save it here for later.
              </p>
              <Link href="/shop" className="btn btn--primary">
                <ShoppingBag className="h-4 w-4 mr-2" />
                Explore the Collection
              </Link>
            </motion.div>
          ) : (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
                <p className="text-sm text-pearl-muted">
                  {items.length} {items.length === 1 ? "piece" : "pieces"} saved
                </p>
                <div className="flex items-center gap-3">
                  <button onClick={handleAddAll} className="btn btn--primary btn--small">
                    <ShoppingBag className="h-4 w-4 mr-1" />
                    Add All to Bag
                  </button>
                  <button onClick={clearWishlist} className="btn btn--ghost btn--small">
                    <Trash2 className="h-4 w-4 mr-1" />
                    Clear Wishlist
                  </button>
                </div>
              </div>

              <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {items.map((item) => {
                  const product = products.find((p) => p.productId === item.productId);
                  const cardProduct = product ?? {
                    id: item.productId,
                    productId: item.productId,
                    name: item.name,
                    slug: item.slug,
                    price: item.price,
                    originalPrice: item.originalPrice,
                    images: [item.image],
                    colors: ["#0A0A0F"],
                    category: "VELVET NOIR",
                  };
                  return <ProductCard key={item.productId} product={cardProduct} />;
                })}
              </motion.div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
