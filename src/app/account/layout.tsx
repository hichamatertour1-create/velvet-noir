import type { Metadata } from "next";
import { AccountNav } from "./account-nav";

export const metadata: Metadata = {
  title: {
    default: "My Account",
    template: "%s | VELVET NOIR",
  },
  description: "Manage your VELVET NOIR account, orders, addresses, and preferences.",
};

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-midnight text-pearl">
      <section className="relative overflow-hidden border-b border-border/50">
        <div className="absolute inset-0 bg-gradient-to-br from-midnight via-midnight-soft to-midnight" />
        <div className="absolute top-1/4 left-1/4 w-[420px] h-[420px] bg-velvet/10 rounded-full blur-3xl" />
        <div className="grain" />

        <div className="container relative z-10 py-16 lg:py-20">
          <span className="inline-block eyebrow eyebrow--accent mb-4">Your Space</span>
          <h1 className="display text-4xl lg:text-6xl font-light text-pearl mb-3">My Account</h1>
          <p className="text-pearl-muted max-w-2xl">
            Track orders, manage your details, and keep your favourite pieces close.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <AccountNav />
          {children}
        </div>
      </section>
    </main>
  );
}
