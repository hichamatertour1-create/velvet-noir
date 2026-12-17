import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "VELVET NOIR - Contact",
    template: "%s | VELVET NOIR",
  },
  description: "Contact VELVET NOIR customer service.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-midnight text-pearl">
      <div className="container py-20">
        <h1 className="text-5xl font-light mb-8">Contact Us</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-light mb-4">Customer Service</h3>
            <ul className="text-pearl-muted space-y-2">
              <li>Email: service@velvetnoir.com</li>
              <li>Response within 24 hours</li>
              <li>Live chat available</li>
            </ul>
          </div>
          <div>
            <h3 className="text-2xl font-light mb-4">Address</h3>
            <ul className="text-pearl-muted space-y-2">
              <li>123 Fashion Avenue</li>
              <li>Riyadh, Saudi Arabia</li>
            </ul>
          </div>
          <div>
            <h3 className="text-2xl font-light mb-4">Social</h3>
            <ul className="text-pearl-muted space-y-2">
              <li>Follow us on Instagram</li>
              <li>Follow us on Twitter</li>
              <li>Follow us on Facebook</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}