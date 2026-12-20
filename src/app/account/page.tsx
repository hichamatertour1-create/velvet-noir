import Link from "next/link";
import {
  ArrowRight,
  Heart,
  MapPin,
  Package,
  Settings,
  ShieldCheck,
  User,
} from "lucide-react";

const QUICK_LINKS = [
  {
    href: "/account/orders",
    label: "Order History",
    description: "View and track your recent orders.",
    icon: Package,
  },
  {
    href: "/wishlist",
    label: "Wishlist",
    description: "All the pieces you have saved for later.",
    icon: Heart,
  },
  {
    href: "/account/addresses",
    label: "Addresses",
    description: "Manage your saved shipping addresses.",
    icon: MapPin,
  },
  {
    href: "/account/settings",
    label: "Settings",
    description: "Update your profile and preferences.",
    icon: Settings,
  },
];

export default function AccountPage() {
  return (
    <div className="space-y-8">
      {/* Welcome Card */}
      <div className="bg-midnight-soft/50 border border-border/50 rounded-2xl p-6 lg:p-8 flex flex-col sm:flex-row sm:items-center gap-6">
        <div className="w-16 h-16 rounded-full bg-velvet/10 flex items-center justify-center flex-shrink-0">
          <User className="h-8 w-8 text-velvet" />
        </div>
        <div className="flex-1">
          <h2 className="headline text-2xl mb-1">Welcome to Velvet Noir</h2>
          <p className="text-pearl-muted text-sm">
            You are browsing as a guest. Sign in to sync your orders, wishlist, and saved addresses
            across devices.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link href="/login" className="btn btn--primary btn--small">
            Sign In
          </Link>
          <Link href="/register" className="btn btn--outline btn--small">
            Create Account
          </Link>
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {QUICK_LINKS.map((link) => {
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              className="group bg-midnight-soft/50 border border-border/50 rounded-2xl p-6 hover:border-velvet/40 transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="w-12 h-12 rounded-xl bg-velvet/10 flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-velvet" />
                </div>
                <ArrowRight className="h-5 w-5 text-pearl-muted group-hover:text-velvet-light group-hover:translate-x-1 transition-all" />
              </div>
              <h3 className="font-display text-xl font-light text-pearl mb-1.5">{link.label}</h3>
              <p className="text-sm text-pearl-muted">{link.description}</p>
            </Link>
          );
        })}
      </div>

      {/* Concierge */}
      <div className="rounded-2xl bg-gradient-to-r from-velvet/10 to-champagne/10 border border-border p-6 lg:p-8 flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-midnight/60 flex items-center justify-center flex-shrink-0">
          <ShieldCheck className="h-6 w-6 text-velvet" />
        </div>
        <div className="flex-1">
          <h3 className="headline text-xl mb-1">Need help with an order?</h3>
          <p className="text-sm text-pearl-muted">
            Our customer care team is available to assist you with orders, sizing, and styling.
          </p>
        </div>
        <div className="flex gap-3">
          <Link href="/contact" className="btn btn--outline btn--small">
            Contact Us
          </Link>
          <Link href="/track-order" className="btn btn--ghost btn--small">
            Track Order
          </Link>
        </div>
      </div>
    </div>
  );
}
