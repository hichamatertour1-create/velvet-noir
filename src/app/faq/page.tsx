import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "VELVET NOIR - FAQ",
    template: "%s | VELVET NOIR",
  },
  description: "Frequently asked questions.",
};

export default function FaqPage() {
  return (
    <main className="min-h-screen bg-midnight text-pearl">
      <div className="container py-20">
        <h1 className="text-5xl font-light mb-8">FAQ</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div>
            <h3 className="text-2xl font-light mb-4">Order Questions</h3>
            <details>
              <summary className="cursor-pointer text-pearl-hover transition-colors">
                How do I place an order?
              </summary>
              <p className="text-pearl-muted mt-2">
                Browse our collection, select your items, and checkout. Create an account or checkout as a guest.
              </p>
            </details>
            <details>
              <summary className="cursor-pointer text-pearl-hover transition-colors">
                What payment methods do you accept?
              </summary>
              <p className="text-pearl-muted mt-2">
                We accept VISA, MasterCard, American Express, Apple Pay, and bank transfer.
              </p>
            </details>
          </div>
          <div>
            <h3 className="text-2xl font-light mb-4">Product Questions</h3>
            <details>
              <summary className="cursor-pointer text-pearl-hover transition-colors">
                How do I find my size?
              </summary>
              <p className="text-pearl-muted mt-2">
                Refer to our Size Guide. If between sizes, we recommend sizing up for a more comfortable fit.
              </p>
            </details>
            <details>
              <summary className="cursor-pointer text-pearl-hover transition-colors">
                Do the items run true to size?
              </summary>
              <p className="text-pearl-muted mt-2">
                Most items run true to size. Check the product description for specific fit notes.
              </p>
            </details>
          </div>
          <div>
            <h3 className="text-2xl font-light mb-4">Shipping Questions</h3>
            <details>
              <summary className="cursor-pointer text-pearl-hover transition-colors">
                How long does shipping take?
              </summary>
              <p className="text-pearl-muted mt-2">
                Standard shipping: 3-5 business days. Express shipping: 1-2 business days. Free shipping on orders over 500 SAR.
              </p>
            </details>
            <details>
              <summary className="cursor-pointer text-pearl-hover transition-colors">
                Do you ship internationally?
              </summary>
              <p className="text-pearl-muted mt-2">
                Currently we ship within Saudi Arabia. International shipping available upon request.
              </p>
            </details>
          </div>
        </div>
      </div>
    </main>
  );
}