import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "VELVET NOIR - Shipping",
    template: "%s | VELVET NOIR",
  },
  description: "Shipping and delivery information.",
};

export default function ShippingPage() {
  return (
    <main className="min-h-screen bg-midnight text-pearl">
      <div className="container py-20">
        <h1 className="text-5xl font-light mb-8">Shipping & Delivery</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-2xl font-light mb-4">Shipping Rates</h3>
            <ul className="text-pearl-muted space-y-2">
              <li>Free shipping on orders over 500 SAR</li>
              <li>Standard shipping: 3-5 business days</li>
              <li>Express shipping: 1-2 business days</li>
            </ul>
          </div>
          <div>
            <h3 className="text-2xl font-light mb-4">Return Policy</h3>
            <ul className="text-pearl-muted space-y-2">
              <li>30-day return policy</li>
              <li>Items must be unworn and unaltered</li>
              <li>Return shipping label provided</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 p-8 bg-midnight-soft/50 rounded-2xl">
          <h3 className="text-2xl font-light mb-4">Delivery Areas</h3>
          <p className="text-pearl-muted">
            We deliver within Saudi Arabia. International shipping available upon request.
          </p>
        </div>
      </div>
    </main>
  );
}