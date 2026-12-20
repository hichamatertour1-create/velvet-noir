import type { Metadata } from "next";
import Link from "next/link";
import { Package, Search, Truck } from "lucide-react";

export const metadata: Metadata = {
  title: "Orders",
  description: "View your VELVET NOIR order history and track deliveries.",
};

export default function OrdersPage() {
  return (
    <div className="space-y-8">
      <div className="bg-midnight-soft/50 border border-border/50 rounded-2xl p-10 lg:p-14 text-center">
        <div className="w-16 h-16 rounded-full bg-velvet/10 flex items-center justify-center mx-auto mb-6">
          <Package className="h-8 w-8 text-velvet" />
        </div>
        <h2 className="headline text-2xl mb-3">No orders yet</h2>
        <p className="text-pearl-muted max-w-md mx-auto mb-8">
          When you place an order, it will appear here with its status and delivery details.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/shop" className="btn btn--primary">
            Start Shopping
          </Link>
          <Link href="/track-order" className="btn btn--outline">
            Track an Order
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-midnight-soft/50 border border-border/50 rounded-2xl p-6">
          <Truck className="h-6 w-6 text-velvet mb-4" />
          <h3 className="font-medium text-pearl mb-2">Order Confirmation</h3>
          <p className="text-sm text-pearl-muted">
            You will receive an email with your order number as soon as your purchase is confirmed.
          </p>
        </div>
        <div className="bg-midnight-soft/50 border border-border/50 rounded-2xl p-6">
          <Package className="h-6 w-6 text-velvet mb-4" />
          <h3 className="font-medium text-pearl mb-2">Dispatch & Delivery</h3>
          <p className="text-sm text-pearl-muted">
            Standard delivery takes 3–5 business days. Express delivery arrives in 1–2 business
            days.
          </p>
        </div>
        <div className="bg-midnight-soft/50 border border-border/50 rounded-2xl p-6">
          <Search className="h-6 w-6 text-velvet mb-4" />
          <h3 className="font-medium text-pearl mb-2">Track Anytime</h3>
          <p className="text-sm text-pearl-muted">
            Use your order number and email on our{" "}
            <Link href="/track-order" className="text-velvet-light hover:text-velvet underline">
              Track Order
            </Link>{" "}
            page to follow your delivery.
          </p>
        </div>
      </div>
    </div>
  );
}
