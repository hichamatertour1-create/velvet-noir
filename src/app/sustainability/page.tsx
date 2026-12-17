import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "VELVET NOIR - Sustainability",
    template: "%s | VELVET NOIR",
  },
  description: "Sustainability and environmental responsibility.",
};

export default function SustainabilityPage() {
  return (
    <main className="min-h-screen bg-midnight text-pearl">
      <div className="container py-20">
        <h1 className="text-5xl font-light mb-8">Sustainability</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-2xl font-light mb-4">Our Commitment</h3>
            <ul className="text-pearl-muted space-y-3">
              <li>100% sustainable packaging</li>
              <li>Ethically sourced materials</li>
              <li>Carbon-neutral shipping options</li>
              <li>Recyclable product components</li>
            </ul>
          </div>
          <div>
            <h3 className="text-2xl font-light mb-4">Material Sourcing</h3>
            <ul className="text-pearl-muted space-y-3">
              <li>Organic cotton and linen</li>
              <li>Recycled polyester fabrics</li>
              <li>Responsibly harvested leather</li>
              <li>Certified gemstones and metals</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 p-8 bg-midnight-soft/50 rounded-2xl">
          <h3 className="text-2xl font-light mb-4">Recycling Program</h3>
          <p className="text-pearl-muted">
            Bring back your end-of-life VELVET NOIR items for store credit. Ask in-store or contact customer service for details.
          </p>
        </div>
      </div>
    </main>
  );
}