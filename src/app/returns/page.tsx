import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "VELVET NOIR - Returns",
    template: "%s | VELVET NOIR",
  },
  description: "Return and exchange policy.",
};

export default function ReturnsPage() {
  return (
    <main className="min-h-screen bg-midnight text-pearl">
      <div className="container py-20">
        <h1 className="text-5xl font-light mb-8">Returns & Exchanges</h1>
        <div className="bg-midnight-soft/50 border border-border/50 rounded-2xl p-8">
          <h3 className="text-2xl font-light mb-4">How to Return</h3>
          <ol className="text-pearl-muted space-y-3">
            <li>Log in to your account</li>
            <li>Select the order you wish to return</li>
            <li>Choose the items and reason for return</li>
            <li>Print the return label</li>
            <li>Ship within 14 days</li>
          </ol>
          <h3 className="text-2xl font-light mt-6 mb-4">Exchange Policy</h3>
          <p className="text-pearl-muted">
            Exchanges are available for unworn, unaltered items within 30 days.
          </p>
        </div>
      </div>
    </main>
  );
}