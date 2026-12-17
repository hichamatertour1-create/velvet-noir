"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { X, Plus, Minus, Trash2, ArrowRight, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/lib/cart-store";
import { formatPrice } from "@/lib/utils";
import { cn } from "@/lib/utils";

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, subtotal, totalItems } = useCartStore();
  const shippingThreshold = 500;
  const shippingRemaining = Math.max(0, shippingThreshold - subtotal);
  const freeShipping = subtotal >= shippingThreshold;

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 bg-midnight/60 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={closeCart}
        aria-hidden="true"
      />

      <motion.aside
        className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-midnight border-l border-border flex flex-col"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Shopping bag"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <motion.h2
            className="font-display font-light text-2xl text-pearl"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            Shopping Bag
            <span className="font-medium text-sm text-pearl-muted/60 ml-2">({totalItems})</span>
          </motion.h2>
          <motion.button
            onClick={closeCart}
            className="p-2 rounded-full hover:bg-midnight-elevated transition-colors text-pearl-muted hover:text-pearl"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            aria-label="Close cart"
          >
            <X className="h-6 w-6" />
          </motion.button>
        </div>

        {/* Items */}
        <motion.div
          className="flex-1 overflow-y-auto p-4 space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-center text-pearl-muted">
              <motion.div
                className="w-16 h-16 rounded-full bg-midnight-elevated flex items-center justify-center mb-4"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <ShoppingBag className="h-8 w-8 text-pearl-muted/50" />
              </motion.div>
              <h3 className="font-medium text-pearl mb-2">Your bag is empty</h3>
              <p className="text-sm mb-6">Looks like you haven't added anything yet.</p>
              <motion.button
                onClick={() => { closeCart(); window.location.href = "/shop"; }}
                className="btn btn--primary"
                whileTap={{ scale: 0.98 }}
              >
                Continue Shopping
                <ArrowRight className="h-4 w-4 ml-1" />
              </motion.button>
            </div>
          ) : (
            <>
              {items.map((item, index) => (
                <motion.div
                  key={item.id}
                  className="flex gap-4 p-3 rounded-xl bg-midnight-soft/50 border border-border/50"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                  layout
                >
                  <Link href={`/product/${item.slug}`} className="relative w-20 h-28 flex-shrink-0 rounded-lg overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <Link href={`/product/${item.slug}`} className="block">
                        <h4 className="font-medium text-pearl truncate group-hover:text-velvet-light transition-colors">{item.name}</h4>
                      </Link>
                      <div className="flex items-center gap-2 mt-1 text-xs text-pearl-muted">
                        <span className="w-5 h-5 rounded border border-border/50 flex items-center justify-center" style={{ backgroundColor: item.color }} />
                        <span className="capitalize">{item.size}</span>
                        <span className="text-pearl-muted/50">Qty:</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <motion.button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          className="w-8 h-8 rounded-full bg-midnight-elevated flex items-center justify-center text-pearl-muted hover:text-pearl hover:bg-midnight transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                          whileTap={{ scale: 0.9 }}
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-4 w-4" />
                        </motion.button>
                        <span className="font-medium text-pearl w-8 text-center">{item.quantity}</span>
                        <motion.button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 rounded-full bg-midnight-elevated flex items-center justify-center text-pearl-muted hover:text-pearl hover:bg-midnight transition-colors"
                          whileTap={{ scale: 0.9 }}
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-4 w-4" />
                        </motion.button>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className="font-semibold text-pearl">{formatPrice(item.price * item.quantity)}</span>
                        <motion.button
                          onClick={() => removeItem(item.id)}
                          className="p-1 rounded hover:bg-midnight-elevated transition-colors text-pearl-muted/50 hover:text-red-400"
                          whileTap={{ scale: 0.9 }}
                          aria-label="Remove item"
                        >
                          <Trash2 className="h-4 w-4" />
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Shipping Progress */}
              <motion.div
                className="mt-6 p-4 rounded-xl bg-gradient-to-r from-velvet/10 to-champagne/10 border border-border"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-pearl-muted">Free shipping at {formatPrice(shippingThreshold)}</span>
                  <span className="font-medium text-pearl">{formatPrice(subtotal)}</span>
                </div>
                <div className="h-2 bg-midnight rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-velvet to-champagne rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(100, (subtotal / shippingThreshold) * 100)}%` }}
                    transition={{ type: "spring", damping: 20, stiffness: 100, delay: 0.4 }}
                  />
                </div>
                <p className="text-xs text-pearl-muted/70 mt-2 text-center">
                  {freeShipping
                    ? "🎉 You qualify for free shipping!"
                    : `Add ${formatPrice(shippingRemaining)} more for free shipping`}
                </p>
              </motion.div>
            </>
          )}
        </motion.div>

        {/* Footer */}
        <AnimatePresence mode="wait">
          {items.length > 0 && (
            <motion.div
              className="border-t border-border p-6 space-y-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: 0.3 }}
            >
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-pearl-muted block mb-1">Subtotal</span>
                  <span className="font-medium text-pearl">{formatPrice(subtotal)}</span>
                </div>
                <div className="text-right">
                  <span className="text-pearl-muted block mb-1">Shipping</span>
                  <span className="font-medium text-pearl">{freeShipping ? "Free" : "Calculated at checkout"}</span>
                </div>
                <div className="col-span-2 pt-2 border-t border-border/50">
                  <span className="text-pearl-muted block mb-1">Estimated Total</span>
                  <span className="font-semibold text-pearl text-lg">{formatPrice(subtotal)}</span>
                </div>
              </div>
              <Link
                href="/checkout"
                className="btn btn--primary btn--block group"
                onClick={closeCart}
              >
                Proceed to Checkout
                <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button
                onClick={closeCart}
                className="btn btn--ghost btn--block"
              >
                Continue Shopping
              </button>
              <p className="text-xs text-center text-pearl-muted/60">
                Secure checkout powered by Stripe
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.aside>
    </AnimatePresence>
  );
}