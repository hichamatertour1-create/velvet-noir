import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "VELVET NOIR - New Arrivals",
    template: "%s | VELVET NOIR",
  },
  description: "See our latest new arrivals.",
};

export default function NewArrivalsPage() {
  return (
    <main className="min-h-screen bg-midnight text-pearl">
      <div className="container py-20">
        <h1 className="text-5xl font-light mb-8">New Arrivals</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* New arrival product cards would go here */}
          <div className="bg-midnight-soft/50 border border-border/50 rounded-2xl p-6">
            <h4 className="text-xl font-light mb-3">New Product</h4>
            <p className="text-pearl-muted">
              Check back soon for our latest additions to the collection.
            </p>
          </div>
          <div className="bg-midnight-soft/50 border border-border/50 rounded-2xl p-6">
            <h4 className="text-xl font-light mb-3">New Product</h4>
            <p className="text-pearl-muted">
              Check back soon for our latest additions to the collection.
            </p>
          </div>
          <div className="bg-midnight-soft/50 border border-border/50 rounded-2xl p-6">
            <h4 className="text-xl font-light mb-3">New Product</h4>
            <p className="text-pearl-muted">
              Check back soon for our latest additions to the collection.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}