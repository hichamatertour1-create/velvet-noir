"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Heart, ShoppingBag, Share2, Truck, Shield, RotateCcw, Check } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/lib/cart-store";
import { useWishlistStore } from "@/lib/wishlist-store";
import { cn } from "@/lib/utils";

interface ProductDetailClientProps {
  product: {
    id: string;
    productId: string;
    name: string;
    slug: string;
    price: number;
    originalPrice?: number;
    images: string[];
    colors: string[];
    sizes: string[];
    category: string;
    badge?: string;
    description: string;
    details: string[];
    inStock: boolean;
  };
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const { addItem: addToCart, openCart } = useCartStore();
  const { toggleItem, isInWishlist } = useWishlistStore();
  const [currentImage, setCurrentImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const inWishlist = isInWishlist(product.productId);

  const handleAddToCart = () => {
    addToCart({
      id: `${product.productId}-${selectedColor}-${selectedSize}`,
      productId: product.productId,
      name: product.name,
      slug: product.slug,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.images[0],
      color: selectedColor,
      size: selectedSize,
      quantity,
    });
    openCart();
  };

  const handleToggleWishlist = () => {
    toggleItem({
      productId: product.productId,
      name: product.name,
      slug: product.slug,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.images[0],
    });
  };

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <>
      {/* Product Hero */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden" aria-labelledby="product-title">
        <div className="absolute inset-0 bg-gradient-to-br from-midnight via-midnight-soft to-midnight" />
        <div className="grain" />

        <div className="container relative z-10 py-20 lg:py-32">
          <motion.div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
            {/* Gallery */}
            <div className="relative">
              <motion.div
                className="relative aspect-[3/4] rounded-3xl overflow-hidden bg-midnight-elevated"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentImage}
                    src={product.images[currentImage]}
                    alt={`${product.name} - View ${currentImage + 1}`}
                    className="w-full h-full object-cover"
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.3 }}
                    priority
                  />
                </AnimatePresence>

                {product.images.length > 1 && (
                  <>
                    <motion.button
                      onClick={() => setCurrentImage((currentImage - 1 + product.images.length) % product.images.length)}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-midnight/80 backdrop-blur-sm flex items-center justify-center text-pearl-muted hover:text-pearl hover:bg-midnight transition-colors"
                      whileTap={{ scale: 0.9 }}
                      aria-label="Previous image"
                    >
                      <ChevronLeft className="h-6 w-6" />
                    </motion.button>
                    <motion.button
                      onClick={() => setCurrentImage((currentImage + 1) % product.images.length)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-midnight/80 backdrop-blur-sm flex items-center justify-center text-pearl-muted hover:text-pearl hover:bg-midnight transition-colors"
                      whileTap={{ scale: 0.9 }}
                      aria-label="Next image"
                    >
                      <ChevronRight className="h-6 w-6" />
                    </motion.button>
                  </>
                }

                {product.images.length > 1 && (
                  <motion.div
                    className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    {product.images.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentImage(i)}
                        className={cn(
                          "w-16 h-16 rounded-xl overflow-hidden border-2 transition-all duration-300",
                          i === currentImage
                            ? "border-velvet scale-110"
                            : "border-border/50 hover:border-velvet/50"
                        )}
                        aria-label={`View image ${i + 1}`}
                      >
                        <img src={product.images[i]} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </motion.div>
                )}
              </motion.div>

              {product.images.length > 1 && (
                <motion.div
                  className="flex gap-3 mt-6 overflow-x-auto pb-4 scrollbar-hide"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  {product.images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentImage(i)}
                      className={cn(
                        "flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all duration-300",
                        i === currentImage
                          ? "border-velvet"
                          : "border-transparent hover:border-velvet/50"
                      )}
                      aria-label={`View image ${i + 1}`}
                    >
                      <img src={product.images[i]} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </motion.div>
              )}
            </div>

            {/* Product Info */}
            <div>
              <motion.div
                className="space-y-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Link href="/shop" className="inline-block text-sm text-pearl-muted/70 hover:text-velvet-light transition-colors mb-4">
                  ← Back to Shop
                </Link>

                <span className="inline-block eyebrow mb-3">{product.category}</span>
                <motion.h1 id="product-title" className="display text-4xl lg:text-5xl font-light text-pearl">
                  {product.name}
                </motion.h1>

                <motion.div className="flex items-baseline gap-3">
                  <span className="font-semibold text-pearl text-3xl">{formatPrice(product.price)}</span>
                  {product.originalPrice && (
                    <span className="text-xl text-pearl-muted/60 line-through">{formatPrice(product.originalPrice)}</span>
                  )}
                  {product.originalPrice && (
                    <span className="px-2 py-1 text-sm font-semibold bg-velvet/10 text-velvet rounded-full">
                      -{Math.round((1 - product.price / product.originalPrice!) * 100)}%
                    </span>
                  )}
                </motion.div>

                <div>
                  <label className="block text-sm font-medium text-pearl mb-3">Color</label>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={cn(
                          "w-10 h-10 rounded-full border-2 transition-all duration-200 relative",
                          selectedColor === color
                            ? "border-velvet scale-110"
                            : "border-border/50 hover:border-velvet/50"
                        )}
                        style={{ backgroundColor: color }}
                        aria-label={`Select color ${color}`}
                        aria-pressed={selectedColor === color}
                      >
                        {selectedColor === color && (
                          <svg className="absolute inset-0 flex items-center justify-center h-5 w-5 text-velvet" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-pearl mb-3">Size</label>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={cn(
                          "min-w-[48px] h-10 rounded-xl border-2 font-medium text-sm transition-all duration-200",
                          selectedSize === size
                            ? "border-velvet bg-velvet/10 text-velvet"
                            : "border-border/50 text-pearl-muted hover:text-pearl hover:border-velvet/50 hover:bg-midnight-elevated/50"
                        )}
                        aria-pressed={selectedSize === size}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-pearl-muted/60 mt-2">Not sure about your size? <Link href="/size-guide" className="underline hover:text-velvet">View Size Guide</Link></p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-pearl mb-3">Quantity</label>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center border border-border/50 rounded-xl overflow-hidden">
                      <motion.button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        disabled={quantity <= 1}
                        className="w-12 h-12 flex items-center justify-center text-pearl-muted hover:text-pearl hover:bg-midnight-elevated/50 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                        whileTap={{ scale: 0.9 }}
                      >
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" /></svg>
                      </motion.button>
                      <span className="w-16 text-center font-medium text-pearl">{quantity}</span>
                      <motion.button
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-12 h-12 flex items-center justify-center text-pearl-muted hover:text-pearl hover:bg-midnight-elevated/50 transition-colors"
                        whileTap={{ scale: 0.9 }}
                      >
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                      </motion.button>
                    </div>
                    <span className="text-sm text-pearl-muted">Available: {product.inStock ? "In Stock" : "Out of Stock"}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <motion.button
                    onClick={handleAddToCart}
                    disabled={!product.inStock}
                    className="flex-1 btn btn--primary group"
                    whileTap={{ scale: 0.98 }}
                  >
                    <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" /></svg>
                    Add to Bag
                  </motion.button>

                  <motion.button
                    onClick={handleToggleWishlist}
                    className={cn(
                      "btn w-full sm:w-auto",
                      inWishlist ? "btn--primary" : "btn--outline"
                    )}
                    whileTap={{ scale: 0.98 }}
                  >
                    <svg className={cn("h-5 w-5 mr-2", inWishlist ? "fill-current" : "")} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                    {inWishlist ? "In Wishlist" : "Add to Wishlist"}
                  </motion.button>

                  <motion.button className="btn btn--ghost w-full sm:w-auto" whileTap={{ scale: 0.98 }}>
                    <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" /></svg>
                    Share
                  </motion.button>
                </div>

                <motion.div className="grid grid-cols-2 gap-4 pt-6 border-t border-border/50" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                  {[
                    { icon: Truck, title: "Free Shipping", desc: "On orders over 500 SAR" },
                    { icon: Shield, title: "Secure Payment", desc: "100% secure checkout" },
                    { icon: RotateCcw, title: "Easy Returns", desc: "30-day return policy" },
                    { icon: Check, title: "Authenticity Guaranteed", desc: "100% authentic products" },
                  ].map((benefit, i) => (
                    <div key={benefit.title} className="flex items-center gap-3 p-3 rounded-xl bg-midnight-soft/50 border border-border/50">
                      <div className="w-8 h-8 rounded-lg bg-velvet/10 flex items-center justify-center">
                        <benefit.icon className="h-4 w-4 text-velvet" />
                      </div>
                      <div>
                        <p className="font-medium text-pearl text-sm">{benefit.title}</p>
                        <p className="text-xs text-pearl-muted">{benefit.desc}</p>
                      </div>
                    </div>
                  ))}
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Product Details */}
      <section className="section border-y border-border/50" aria-labelledby="details-heading">
        <div className="container">
          <motion.div className="grid lg:grid-cols-3 gap-10" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="lg:col-span-2">
              <motion.h2 id="details-heading" className="headline text-3xl font-light text-pearl mb-6">Details</motion.h2>
              <motion.div className="prose prose-invert max-w-none text-pearl-muted leading-relaxed" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <p>{product.description}</p>
              </motion.div>

              <motion.h3 className="font-medium text-pearl mb-4 mt-10">Features</motion.h3>
              <motion.ul className="space-y-3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                {product.details.map((detail, i) => (
                  <li key={i} className="flex items-center gap-3 text-pearl-muted">
                    <svg className="h-5 w-5 text-velvet flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    {detail}
                  </li>
                ))}
              </motion.ul>

              <motion.h3 className="font-medium text-pearl mb-4 mt-10">Care Instructions</motion.h3>
              <motion.p className="text-pearl-muted">Dry clean only. Store in a cool, dry place away from direct sunlight. Use padded hangers for structured garments.</p>
            </div>

            <div>
              <motion.div className="sticky top-24 bg-midnight-soft/50 border border-border/50 rounded-2xl p-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <h3 className="font-medium text-pearl mb-4">Shipping & Returns</h3>
                <div className="space-y-4 text-sm text-pearl-muted">
                  <div className="flex items-start gap-3">
                    <Truck className="h-5 w-5 text-velvet flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-pearl">Free Shipping</p>
                      <p>On orders over 500 SAR. Standard delivery 3-5 business days.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <RotateCcw className="h-5 w-5 text-velvet flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-pearl">Easy Returns</p>
                      <p>30-day return policy. Free return shipping on first order.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Shield className="h-5 w-5 text-velvet flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-pearl">Secure Payment</p>
                      <p>SSL encrypted checkout. We accept Visa, Mastercard, Amex, Apple Pay.</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="section" aria-labelledby="related-heading">
          <div className="container">
            <motion.div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div>
                <motion.span className="inline-block eyebrow mb-4">You May Also Like</motion.span>
                <motion.h2 id="related-heading" className="headline text-4xl lg:text-5xl font-light text-pearl">
                  Complete
                  <br />
                  <span className="gradient-text">The Look</span>
                </motion.h2>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {relatedProducts.map((product, i) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

import { useState } from "react";
import { AnimatePresence } from "framer-motion";