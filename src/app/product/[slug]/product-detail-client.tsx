"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Heart, ShoppingBag, Share2, Truck, Shield, RotateCcw, Check } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { formatPrice, cn } from "@/lib/utils";
import { useCartStore } from "@/lib/cart-store";
import { useWishlistStore } from "@/lib/wishlist-store";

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

  return (
    <main className="min-h-screen bg-midnight text-pearl pt-24">
      <div className="container py-12">
        <Link href="/shop" className="text-pearl-muted hover:text-pearl">Back to Shop</Link>
        <div className="grid lg:grid-cols-2 gap-12 mt-8">
          <div>
            <img src={product.images[currentImage]} alt={product.name} className="w-full rounded-2xl" />
          </div>
          <div className="space-y-6">
            <p className="eyebrow">{product.category}</p>
            <h1 className="headline text-4xl font-light">{product.name}</h1>
            <p className="text-2xl">{formatPrice(product.price)}</p>
            <p className="text-pearl-muted">{product.description}</p>
            <div className="flex gap-3">
              {product.sizes.map((size) => (
                <button key={size} onClick={() => setSelectedSize(size)} className={cn("px-4 py-2 border rounded", selectedSize === size ? "border-velvet text-pearl" : "border-border text-pearl-muted")}>{size}</button>
              ))}
            </div>
            <div className="flex gap-4">
              <button onClick={handleAddToCart} className="btn-primary px-8 py-3">Add to Cart</button>
              <button onClick={handleToggleWishlist} className="btn-secondary px-4 py-3">{inWishlist ? "Saved" : "Save"}</button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
