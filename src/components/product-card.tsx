"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Heart, ShoppingBag, Eye } from "lucide-react";
import { useCartStore } from "@/lib/cart-store";
import { useWishlistStore } from "@/lib/wishlist-store";
import { formatPrice } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: {
    id: string;
    productId: string;
    name: string;
    slug: string;
    price: number;
    originalPrice?: number;
    images: string[];
    colors: string[];
    category: string;
    badge?: string;
  };
  variant?: "default" | "compact" | "featured";
  priority?: boolean;
}

export function ProductCard({ product, variant = "default", priority = false }: ProductCardProps) {
  const { addItem: addToCart, openCart } = useCartStore();
  const { toggleItem, isInWishlist } = useWishlistStore();
  const [hovered, setHovered] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);
  const inWishlist = isInWishlist(product.productId);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      id: `${product.productId}-${product.colors[0]}-S`,
      productId: product.productId,
      name: product.name,
      slug: product.slug,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.images[0],
      color: product.colors[0],
      size: "S",
      quantity: 1,
    });
    openCart();
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleItem({
      productId: product.productId,
      name: product.name,
      slug: product.slug,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.images[0],
    });
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Open quick view modal
  };

  if (variant === "compact") {
    return (
      <Link
        href={`/product/${product.slug}`}
        className="group flex gap-4 p-2 rounded-lg hover:bg-midnight-elevated/50 transition-colors"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <motion.div
          className="relative w-24 h-32 flex-shrink-0 overflow-hidden rounded-lg"
          initial={false}
          whileHover={{ scale: 1.02 }}
        >
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          {product.badge && (
            <span className="absolute top-2 left-2 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider bg-velvet text-midnight rounded">
              {product.badge}
            </span>
          )}
        </motion.div>
        <div className="flex-1 min-w-0 flex flex-col justify-between">
          <div>
            <p className="text-xs text-pearl-muted/70 uppercase tracking-wider">{product.category}</p>
            <h3 className="font-medium text-pearl truncate group-hover:text-velvet-light transition-colors">{product.name}</h3>
          </div>
          <div className="flex items-center justify-between mt-2">
            <span className="font-semibold text-pearl">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="text-xs text-pearl-muted/60 line-through ml-2">{formatPrice(product.originalPrice)}</span>
            )}
          </div>
        </div>
      </Link>
    );
  }

  return (
    <motion.article
      className={cn(
        "group relative bg-midnight-soft/50 border border-border/50 rounded-2xl overflow-hidden transition-all duration-500",
        "hover:border-velvet/30 hover:shadow-[0_20px_40px_-20px_rgba(201,123,141,0.15)]",
        variant === "featured" && "lg:col-span-2"
      )}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link href={`/product/${product.slug}`} className="block" aria-label={`View ${product.name}`}>
        <div className="relative aspect-[3/4] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentImage}
              src={product.images[currentImage]}
              alt={product.name}
              className="w-full h-full object-cover transition-opacity duration-300"
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              loading={priority ? "eager" : "lazy"}
            />
          </AnimatePresence>

          {/* Image Gallery Indicators */}
          {product.images.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {product.images.map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => { e.preventDefault(); e.stopPropagation(); setCurrentImage(i); }}
                  className={cn(
                    "w-2 h-2 rounded-full transition-all duration-300",
                    i === currentImage
                      ? "bg-pearl w-6"
                      : "bg-pearl/30 hover:bg-pearl/60"
                  )}
                  aria-label={`View image ${i + 1}`}
                />
              ))}
            </div>
          )}

          {/* Badge */}
          {product.badge && (
            <span className="absolute top-4 left-4 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider bg-velvet text-midnight rounded-full shadow-lg">
              {product.badge}
            </span>
          )}

          {/* Quick Actions */}
          <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300">
            <motion.button
              onClick={handleToggleWishlist}
              className={cn(
                "w-10 h-10 rounded-full bg-midnight/80 backdrop-blur-sm flex items-center justify-center text-pearl-muted hover:text-velvet hover:bg-midnight transition-all",
                inWishlist && "text-velvet fill-velvet"
              )}
              whileTap={{ scale: 0.9 }}
              aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
            >
              <Heart className={cn("h-5 w-5", inWishlist ? "fill-current" : "")} />
            </motion.button>
            <motion.button
              onClick={handleQuickView}
              className="w-10 h-10 rounded-full bg-midnight/80 backdrop-blur-sm flex items-center justify-center text-pearl-muted hover:text-pearl hover:bg-midnight transition-all"
              whileTap={{ scale: 0.9 }}
              aria-label="Quick view"
            >
              <Eye className="h-5 w-5" />
            </motion.button>
          </div>
        </div>

        {/* Color Swatches */}
        {product.colors.length > 1 && (
          <div className="absolute bottom-4 left-4 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {product.colors.slice(0, 5).map((color, i) => (
              <span
                key={color}
                className="w-6 h-6 rounded-full border-2 border-border/50 hover:border-velvet/50 transition-colors"
                style={{ backgroundColor: color }}
                title={color}
              />
            ))}
            {product.colors.length > 5 && (
              <span className="w-6 h-6 rounded-full bg-midnight/80 backdrop-blur-sm flex items-center justify-center text-[10px] font-medium text-pearl-muted">
                +{product.colors.length - 5}
              </span>
            )}
          </div>
        )}
      </Link>

      {/* Product Info */}
      <div className="p-5 pt-4">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-[10px] font-medium uppercase tracking-wider text-pearl-muted/70">{product.category}</span>
          {product.originalPrice && (
            <span className="text-[10px] text-pearl-muted/50 line-through">{formatPrice(product.originalPrice)}</span>
          )}
        </div>
        <Link href={`/product/${product.slug}`} className="block group">
          <h3 className="font-display font-light text-lg leading-tight text-pearl group-hover:text-velvet-light transition-colors mb-2">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-semibold text-pearl text-lg">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="text-sm text-pearl-muted/60 line-through">{formatPrice(product.originalPrice)}</span>
            )}
          </div>
          <motion.button
            onClick={handleAddToCart}
            className="btn btn--primary btn--small group-hover:scale-105 transition-transform"
            whileTap={{ scale: 0.98 }}
          >
            <ShoppingBag className="h-4 w-4 mr-1" />
            Add to Bag
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}

import { useState } from "react";