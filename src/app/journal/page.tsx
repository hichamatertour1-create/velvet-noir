import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "VELVET NOIR - Journal",
    template: "%s | VELVET NOIR",
  },
  description: "Read the latest fashion insights and stories from VELVET NOIR.",
};

export default function JournalPage() {
  return (
    <main className="min-h-screen bg-midnight text-pearl">
      <div className="container py-20">
        <h1 className="text-5xl font-light mb-8">VELVET NOIR Journal</h1>
        <p className="text-pearl-muted text-lg mb-6">
          Explore our latest fashion insights, style guides, and behind-the-scenes stories.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-midnight-soft/50 border border-border/50 rounded-2xl p-6">
            <h3 className="text-xl font-light mb-3">Fashion Trends</h3>
            <ul className="text-pearl-muted space-y-2">
              <li>Sustainable luxury</li>
              <li>Timeless elegance</li>
              <li>Seasonless style</li>
            </ul>
          </div>
          <div className="bg-midnight-soft/50 border border-border/50 rounded-2xl p-6">
            <h3 className="text-xl font-light mb-3">Style Guide</h3>
            <ul className="text-pearl-muted space-y-2">
              <li>How to style velvet</li>
              <li>Color coordination</li>
              <li>Accessorizing tips</li>
            </ul>
          </div>
          <div className="bg-midnight-soft/50 border border-border/50 rounded-2xl p-6">
            <h3 className="text-xl font-light mb-3">Industry News</h3>
            <ul className="text-pearl-muted space-y-2">
              <li>Fashion week highlights</li>
              <li>Designer spotlights</li>
              <li>Market trends</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}