import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "VELVET NOIR - Collections",
    template: "%s | VELVET NOIR",
  },
  description: "Explore VELVET NOIR's luxury collections.",
};

export default function CollectionsPage() {
  return (
    <main className="min-h-screen bg-midnight text-pearl">
      <div className="container py-20">
        <h1 className="text-5xl font-light mb-8">Collections</h1>
        <p className="text-pearl-muted text-lg mb-6">
          Discover our curated luxury collections designed for every occasion.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-midnight-soft/50 border border-border/50 rounded-2xl p-6">
            <h3 className="text-xl font-light mb-3">Dresses</h3>
            <p className="text-pearl-muted">
              Elegant gowns and day dresses in premium fabrics.
            </p>
          </div>
          <div className="bg-midnight-soft/50 border border-border/50 rounded-2xl p-6">
            <h3 className="text-xl font-light mb-3">Outerwear</h3>
            <p className="text-pearl-muted">
              Luxurious coats and jackets for every season.
            </p>
          </div>
          <div className="bg-midnight-soft/50 border border-border/50 rounded-2xl p-6">
            <h3 className="text-xl font-light mb-3">Accessories</h3>
            <p className="text-pearl-muted">
              Complete your look with premium accessories.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}