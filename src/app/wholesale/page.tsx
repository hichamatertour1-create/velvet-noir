import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "VELVET NOIR - Wholesale",
    template: "%s | VELVET NOIR",
  },
  description: "Wholesale and bulk ordering information.",
};

export default function WholesalePage() {
  return (
    <main className="min-h-screen bg-midnight text-pearl">
      <div className="container py-20">
        <h1 className="text-5xl font-light mb-8">Wholesale</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-2xl font-light mb-4">Wholesale Overview</h3>
            <ul className="text-pearl-muted space-y-3">
              <li>Bulk ordering for retailers</li>
              <li>Minimum order quantity: 10 units</li>
              <li>Seasonal collection access</li>
              <li>Exclusive designs available</li>
            </ul>
          </div>
          <div>
            <h3 className="text-2xl font-light mb-4">Application</h3>
            <ul className="text-pearl-muted space-y-3">
              <li>Submit wholesale application</li>
              <li>Provide business license</li>
              <li>Reference previous retail experience</li>
              <li>Expected monthly volume</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 p-8 bg-midnight-soft/50 rounded-2xl">
          <h3 className="text-2xl font-light mb-4">Contact Wholesale</h3>
          <p className="text-pearl-muted">
            Wholesale inquiries: wholesale@velvetnoir.com or call +966 12 345 6789 ext. 200.
          </p>
        </div>
      </div>
    </main>
  );
}