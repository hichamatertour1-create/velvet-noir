import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "VELVET NOIR - Affiliate",
    template: "%s | VELVET NOIR",
  },
  description: "Affiliate program and partnership opportunities.",
};

export default function AffiliatePage() {
  return (
    <main className="min-h-screen bg-midnight text-pearl">
      <div className="container py-20">
        <h1 className="text-5xl font-light mb-8">Affiliate Program</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-2xl font-light mb-4">Program Benefits</h3>
            <ul className="text-pearl-muted space-y-3">
              <li>Commission up to 15% on sales</li>
              <li>30-day cookie window</li>
              <li>Exclusive promotional codes</li>
              <li>Monthly payouts</li>
              <li>Dedicated affiliate manager</li>
            </ul>
          </div>
          <div>
            <h3 className="text-2xl font-light mb-4">How It Works</h3>
            <ol className="text-pearl-muted space-y-3">
              <li>Apply for the affiliate program</li>
              <li>Get approved and receive unique tracking links</li>
              <li>Promote VELVET NOIR on your channels</li>
              <li>Earn commission on referred sales</li>
              <li>Track performance in real-time dashboard</li>
            </ol>
          </div>
        </div>
        <div className="mt-8 p-8 bg-midnight-soft/50 rounded-2xl">
          <h3 className="text-2xl font-light mb-4">Apply Now</h3>
          <p className="text-pearl-muted">
            Submit your application at affiliate@velvetnoir.com. Include your social media channels, audience demographics, and preferred promotional methods.
          </p>
        </div>
      </div>
    </main>
  );
}