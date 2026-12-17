import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "VELVET NOIR - About",
    template: "%s | VELVET NOIR",
  },
  description: "Learn about VELVET NOIR's story and mission.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-midnight text-pearl">
      <div className="container py-20">
        <h1 className="text-5xl font-light mb-8">About VELVET NOIR</h1>
        <p className="text-pearl-muted text-lg mb-6">
          Since 2024, VELVET NOIR has been crafting luxury womenswear with precision and passion.
        </p>
        <div className="grid grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-light mb-4">Our Story</h2>
            <p className="text-pearl-muted">
              Founded in 2024, VELVET NOIR began with a vision to create timeless elegance for the modern woman. Each piece is crafted with attention to detail and premium fabrics.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-light mb-4">Our Mission</h2>
            <p className="text-pearl-muted">
              To provide luxury fashion that combines quality, design, and accessibility for every woman who values timeless style.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}