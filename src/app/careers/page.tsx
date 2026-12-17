import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "VELVET NOIR - Careers",
    template: "%s | VELVET NOIR",
  },
  description: "Join the VELVET NOIR team.",
};

export default function CareersPage() {
  return (
    <main className="min-h-screen bg-midnight text-pearl">
      <div className="container py-20">
        <h1 className="text-5xl font-light mb-8">Careers</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-2xl font-light mb-4">Available Positions</h3>
            <ul className="text-pearl-muted space-y-3">
              <li>Senior Fashion Designer</li>
              <li>Store Manager - Riyadh</li>
              <li>E-commerce Specialist</li>
              <li>Customer Service Representative</li>
              <li>Visual Merchandiser</li>
            </ul>
          </div>
          <div>
            <h3 className="text-2xl font-light mb-4">Benefits</h3>
            <ul className="text-pearl-muted space-y-3">
              <li>Competitive salary</li>
              <li>Health insurance</li>
              <li>Employee discount</li>
              <li>Professional development</li>
              <li>Annual travel allowance</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 p-8 bg-midnight-soft/50 rounded-2xl">
          <h3 className="text-2xl font-light mb-4">How to Apply</h3>
          <p className="text-pearl-muted">
            Send your CV and cover letter to careers@velvetnoir.com. Please include the position you're applying for in the subject line.
          </p>
        </div>
      </div>
    </main>
  );
}