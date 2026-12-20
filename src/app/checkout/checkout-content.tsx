"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, Lock, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCartStore } from "@/lib/cart-store";
import { formatPrice } from "@/lib/utils";

const inputClass =
  "w-full px-4 py-3 bg-midnight border border-border/50 rounded-xl text-pearl placeholder:text-pearl-muted/50 focus:outline-none focus:border-velvet transition-colors";

const labelClass = "block text-sm font-medium text-pearl-muted mb-2";

export function CheckoutContent() {
  const [mounted, setMounted] = useState(false);
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);

  const [placedOrder, setPlacedOrder] = useState<{ number: string; total: number } | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal === 0 ? 0 : subtotal >= 500 ? 0 : 25;
  const total = subtotal + shipping;

  const handlePlaceOrder = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (items.length === 0) return;
    const number = `VN-${Date.now().toString().slice(-8)}`;
    setPlacedOrder({ number, total });
    clearCart();
  };

  return (
    <main className="min-h-screen bg-midnight text-pearl">
      <section className="relative overflow-hidden border-b border-border/50">
        <div className="absolute inset-0 bg-gradient-to-br from-midnight via-midnight-soft to-midnight" />
        <div className="absolute top-1/4 right-1/4 w-[420px] h-[420px] bg-velvet/10 rounded-full blur-3xl" />
        <div className="grain" />

        <div className="container relative z-10 py-16 lg:py-20">
          <span className="inline-flex items-center gap-2 eyebrow eyebrow--accent mb-4">
            <Lock className="h-4 w-4" />
            Secure Checkout
          </span>
          <h1 className="display text-4xl lg:text-6xl font-light text-pearl mb-3">Checkout</h1>
          <p className="text-pearl-muted">
            Complete your order in a few simple steps. Free shipping on orders over 500 SAR.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {placedOrder ? (
            <motion.div
              className="max-w-xl mx-auto bg-midnight-soft/50 border border-border/50 rounded-2xl p-10 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="w-16 h-16 rounded-full bg-velvet/10 flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="h-8 w-8 text-velvet" />
              </div>
              <h2 className="headline text-3xl mb-3">Thank you for your order</h2>
              <p className="text-pearl-muted mb-6">
                Your order has been received. A confirmation email with tracking details will be
                sent shortly.
              </p>
              <div className="bg-midnight border border-border/50 rounded-xl p-5 mb-8 text-sm">
                <div className="flex justify-between py-1">
                  <span className="text-pearl-muted">Order number</span>
                  <span className="font-medium text-pearl">{placedOrder.number}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-pearl-muted">Total paid</span>
                  <span className="font-medium text-pearl">{formatPrice(placedOrder.total)}</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link href="/track-order" className="btn btn--primary">
                  Track Order
                </Link>
                <Link href="/shop" className="btn btn--outline">
                  Continue Shopping
                </Link>
              </div>
            </motion.div>
          ) : !mounted ? (
            <div className="flex items-center justify-center py-20 text-pearl-muted">
              Loading your bag…
            </div>
          ) : items.length === 0 ? (
            <motion.div
              className="max-w-xl mx-auto bg-midnight-soft/50 border border-border/50 rounded-2xl p-12 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="w-16 h-16 rounded-full bg-velvet/10 flex items-center justify-center mx-auto mb-6">
                <ShoppingBag className="h-8 w-8 text-velvet" />
              </div>
              <h2 className="headline text-2xl mb-3">Your bag is empty</h2>
              <p className="text-pearl-muted mb-8">
                Add a few pieces to your bag before heading to checkout.
              </p>
              <Link href="/shop" className="btn btn--primary">
                Explore the Collection
              </Link>
            </motion.div>
          ) : (
            <form
              id="checkout-form"
              onSubmit={handlePlaceOrder}
              className="grid lg:grid-cols-3 gap-8 lg:gap-10 items-start"
            >
              {/* Form Fields */}
              <div className="lg:col-span-2 space-y-8">
                <div className="bg-midnight-soft/50 border border-border/50 rounded-2xl p-6 lg:p-8">
                  <h2 className="headline text-2xl mb-6">Contact Information</h2>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="sm:col-span-2">
                      <label htmlFor="checkout-email" className={labelClass}>
                        Email address
                      </label>
                      <input
                        id="checkout-email"
                        type="email"
                        required
                        placeholder="name@domain.com"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="checkout-first-name" className={labelClass}>
                        First name
                      </label>
                      <input
                        id="checkout-first-name"
                        type="text"
                        required
                        placeholder="First name"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="checkout-last-name" className={labelClass}>
                        Last name
                      </label>
                      <input
                        id="checkout-last-name"
                        type="text"
                        required
                        placeholder="Last name"
                        className={inputClass}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="checkout-phone" className={labelClass}>
                        Phone number
                      </label>
                      <input
                        id="checkout-phone"
                        type="tel"
                        required
                        placeholder="+966 5X XXX XXXX"
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-midnight-soft/50 border border-border/50 rounded-2xl p-6 lg:p-8">
                  <h2 className="headline text-2xl mb-6">Shipping Address</h2>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="sm:col-span-2">
                      <label htmlFor="checkout-address" className={labelClass}>
                        Street address
                      </label>
                      <input
                        id="checkout-address"
                        type="text"
                        required
                        placeholder="Street address, building, apartment"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="checkout-city" className={labelClass}>
                        City
                      </label>
                      <input
                        id="checkout-city"
                        type="text"
                        required
                        placeholder="City"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="checkout-postal" className={labelClass}>
                        Postal code
                      </label>
                      <input
                        id="checkout-postal"
                        type="text"
                        required
                        placeholder="Postal code"
                        className={inputClass}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="checkout-country" className={labelClass}>
                        Country
                      </label>
                      <select id="checkout-country" required className={inputClass} defaultValue="SA">
                        <option value="SA">Saudi Arabia</option>
                        <option value="AE">United Arab Emirates</option>
                        <option value="KW">Kuwait</option>
                        <option value="QA">Qatar</option>
                        <option value="BH">Bahrain</option>
                        <option value="OM">Oman</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="bg-midnight-soft/50 border border-border/50 rounded-2xl p-6 lg:p-8">
                  <h2 className="headline text-2xl mb-2">Payment Details</h2>
                  <p className="text-sm text-pearl-muted mb-6">
                    All transactions are secure and encrypted. This demo checkout will not charge
                    your card.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="sm:col-span-2">
                      <label htmlFor="checkout-card-name" className={labelClass}>
                        Name on card
                      </label>
                      <input
                        id="checkout-card-name"
                        type="text"
                        required
                        placeholder="Full name as shown on card"
                        className={inputClass}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="checkout-card-number" className={labelClass}>
                        Card number
                      </label>
                      <input
                        id="checkout-card-number"
                        type="text"
                        inputMode="numeric"
                        required
                        placeholder="XXXX XXXX XXXX XXXX"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="checkout-expiry" className={labelClass}>
                        Expiry date
                      </label>
                      <input
                        id="checkout-expiry"
                        type="text"
                        required
                        placeholder="MM / YY"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="checkout-cvc" className={labelClass}>
                        CVC
                      </label>
                      <input
                        id="checkout-cvc"
                        type="text"
                        inputMode="numeric"
                        required
                        placeholder="CVC"
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Order Summary */}
              <aside className="lg:col-span-1 lg:sticky lg:top-24">
                <div className="bg-midnight-soft/50 border border-border/50 rounded-2xl p-6 lg:p-8">
                  <h2 className="headline text-2xl mb-6">Order Summary</h2>

                  <ul className="space-y-4 max-h-[360px] overflow-y-auto pr-1 mb-6">
                    {items.map((item) => (
                      <li key={item.id} className="flex gap-3">
                        <Link
                          href={`/product/${item.slug}`}
                          className="relative w-16 h-20 flex-shrink-0 rounded-lg overflow-hidden"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </Link>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-pearl truncate">{item.name}</p>
                          <p className="text-xs text-pearl-muted mt-0.5">
                            {item.size} · {formatPrice(item.price)}
                          </p>
                          <div className="flex items-center gap-2 mt-2">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-6 h-6 rounded-md border border-border/50 flex items-center justify-center text-pearl-muted hover:text-pearl hover:border-velvet/50 transition-colors"
                              aria-label={`Decrease quantity of ${item.name}`}
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="text-sm text-pearl w-5 text-center">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-6 h-6 rounded-md border border-border/50 flex items-center justify-center text-pearl-muted hover:text-pearl hover:border-velvet/50 transition-colors"
                              aria-label={`Increase quantity of ${item.name}`}
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => removeItem(item.id)}
                              className="ml-auto text-pearl-muted hover:text-velvet transition-colors"
                              aria-label={`Remove ${item.name}`}
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                        <span className="text-sm font-medium text-pearl whitespace-nowrap">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="border-t border-border/50 pt-5 space-y-3 text-sm">
                    <div className="flex justify-between text-pearl-muted">
                      <span>Subtotal</span>
                      <span className="text-pearl">{formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-pearl-muted">
                      <span>Shipping</span>
                      <span className="text-pearl">
                        {shipping === 0 ? "Free" : formatPrice(shipping)}
                      </span>
                    </div>
                    <div className="flex justify-between text-base font-medium text-pearl border-t border-border/50 pt-3">
                      <span>Total</span>
                      <span>{formatPrice(total)}</span>
                    </div>
                  </div>

                  <button type="submit" className="btn btn--primary btn--block w-full mt-6">
                    <Lock className="h-4 w-4 mr-2" />
                    Place Order
                  </button>

                  <Link
                    href="/shop"
                    className="flex items-center justify-center gap-1 mt-4 text-sm text-pearl-muted hover:text-pearl transition-colors"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Continue shopping
                  </Link>
                </div>
              </aside>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
