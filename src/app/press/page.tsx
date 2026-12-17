import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "VELVET NOIR - Press",
    template: "%s | VELVET NOIR",
  },
  description: "Press releases and media kit.",
};

export default function PressPage() {
  return (
    <main className="min-h-screen bg-midnight text-pearl">
      <div className="container py-20">
        <h1 className="text-5xl font-light mb-8">Press</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-2xl font-light mb-4">Press Releases</h3>
            <ul className="text-pearl-muted space-y-3">
              <li>2024: VELVET NOIR launches inaugural collection</li>
              <li>2025: Expansion to Gulf Cooperation Council markets</li>
              <li>2025: Sustainability initiative announced</li>
            </ul>
          </div>
          <div>
            <h3 className="text-2xl font-light mb-4">Media Kit</h3>
            <ul className="text-pearl-muted space-y-3">
              <li>High-resolution imagery available</li>
              <li>Brand guidelines and logo files</li>
              <li>Interview requests</li>
              <li>Partnership inquiries</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 p-8 bg-midnight-soft/50 rounded-2xl">
          <h3 className="text-2xl font-light mb-4">Contact</h3>
          <p className="text-pearl-muted">
            For media inquiries, please email press@velvetnoir.com or contact our PR department at +966 12 345 6789.
          </p>
        </div>
      </div>
    </main>
  );
}