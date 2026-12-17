import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "VELVET NOIR - Track Order",
    template: "%s | VELVET NOIR",
  },
  description: "Track your order status.",
};

export default function TrackOrderPage() {
  return (
    <main className="min-h-screen bg-midnight text-pearl">
      <div className="container py-20">
        <h1 className="text-5xl font-light mb-8">Track Order</h1>
        <div className="bg-midnight-soft/50 border border-border/50 rounded-2xl p-8">
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-pearl-muted mb-2">Order ID</label>
              <input type="text" 
                className="w-full px-4 py-2 bg-midnight border border-border/50 rounded-xl text-pearl placeholder:text-pearl-muted/50 focus:outline-none focus:border-velvet transition-colors"
                placeholder="Enter your order number"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-pearl-muted mb-2">Email</label>
              <input type="email" 
                className="w-full px-4 py-2 bg-midnight border border-border/50 rounded-xl text-pearl placeholder:text-pearl-muted/50 focus:outline-none focus:border-velvet transition-colors"
                placeholder="your@email.com"
                required
              />
            </div>
            <button type="submit"
              className="w-full btn btn--primary btn--block py-3 rounded-xl text-pearl font-medium tracking-wide"
            >
              Track Order
            </button>
          </form>
          <div className="mt-8 pt-8 border-t border-border/50">
            <p className="text-pearl-muted/60">
              Enter your order ID and email to see the current status and estimated delivery.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}