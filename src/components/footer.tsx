import Link from "next/link";
import { motion } from "framer-motion";
import { Instagram, Twitter, Facebook, Pinterest, Youtube, Mail, Truck, Shield, RotateCcw, Headphones } from "lucide-react";

const FOOTER_LINKS = {
  shop: [
    { label: "New Arrivals", href: "/new-arrivals" },
    { label: "Dresses", href: "/shop?category=dresses" },
    { label: "Tops & Blouses", href: "/shop?category=tops" },
    { label: "Bottoms", href: "/shop?category=bottoms" },
    { label: "Outerwear", href: "/shop?category=outerwear" },
    { label: "Accessories", href: "/shop?category=accessories" },
    { label: "Shoes", href: "/shop?category=shoes" },
    { label: "Sale", href: "/sale" },
  ],
  support: [
    { label: "Contact Us", href: "/contact" },
    { label: "Shipping & Delivery", href: "/shipping" },
    { label: "Returns & Exchanges", href: "/returns" },
    { label: "Size Guide", href: "/size-guide" },
    { label: "Track Order", href: "/track-order" },
    { label: "FAQs", href: "/faq" },
  ],
  company: [
    { label: "Our Story", href: "/about" },
    { label: "Sustainability", href: "/sustainability" },
    { label: "Careers", href: "/careers" },
    { label: "Press", href: "/press" },
    { label: "Wholesale", href: "/wholesale" },
    { label: "Affiliate Program", href: "/affiliate" },
  ],
  account: [
    { label: "My Account", href: "/account" },
    { label: "Order History", href: "/account/orders" },
    { label: "Wishlist", href: "/wishlist" },
    { label: "Settings", href: "/account/settings" },
    { label: "Addresses", href: "/account/addresses" },
  ],
};

const SOCIAL_LINKS = [
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
  { icon: Pinterest, href: "https://pinterest.com", label: "Pinterest" },
  { icon: Youtube, href: "https://youtube.com", label: "YouTube" },
];

const BENEFITS = [
  { icon: Truck, title: "Free Shipping", desc: "On orders over 500 SAR" },
  { icon: Shield, title: "Secure Payment", desc: "100% secure checkout" },
  { icon: RotateCcw, title: "Easy Returns", desc: "30-day return policy" },
  { icon: Headphones, title: "24/7 Support", desc: "Dedicated customer care" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-midnight-soft/50">
      <div className="container py-20 lg:py-28">
        {/* Benefits Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {BENEFITS.map((benefit, i) => (
            <motion.div
              key={benefit.title}
              className="flex items-start gap-4 p-4 rounded-lg bg-midnight/50 border border-border/50 hover:border-velvet/30 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-velvet/10 flex items-center justify-center">
                <benefit.icon className="h-6 w-6 text-velvet" />
              </div>
              <div>
                <h4 className="font-medium text-pearl">{benefit.title}</h4>
                <p className="text-sm text-pearl-muted mt-1">{benefit.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 lg:gap-16 mb-16">
          {/* Brand */}
          <motion.div className="lg:col-span-1" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Link href="/" className="block mb-6" aria-label="VELVET NOIR - Home">
              <span className="text-2xl font-display font-light tracking-tight text-pearl">VELVET NOIR</span>
            </Link>
            <p className="text-pearl-muted text-sm leading-relaxed mb-6 max-w-xs">
              Where fabric meets midnight. Crafting timeless elegance for the modern woman since 2024.
            </p>
            <div className="flex gap-4">
              {SOCIAL_LINKS.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-midnight-elevated flex items-center justify-center text-pearl-muted hover:text-velvet hover:bg-velvet/10 transition-all duration-300"
                >
                  <social.icon className="h-5 w-5" />
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Shop */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
            <h4 className="font-medium text-pearl mb-4 uppercase tracking-wider text-sm">Shop</h4>
            <nav className="space-y-3">
              {FOOTER_LINKS.shop.map((link) => (
                <Link key={link.href} href={link.href} className="block text-sm text-pearl-muted hover:text-velvet-light transition-colors">
                  {link.label}
                </Link>
              ))}
            </nav>
          </motion.div>

          {/* Support */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
            <h4 className="font-medium text-pearl mb-4 uppercase tracking-wider text-sm">Support</h4>
            <nav className="space-y-3">
              {FOOTER_LINKS.support.map((link) => (
                <Link key={link.href} href={link.href} className="block text-sm text-pearl-muted hover:text-velvet-light transition-colors">
                  {link.label}
                </Link>
              ))}
            </nav>
          </motion.div>

          {/* Company */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}>
            <h4 className="font-medium text-pearl mb-4 uppercase tracking-wider text-sm">Company</h4>
            <nav className="space-y-3">
              {FOOTER_LINKS.company.map((link) => (
                <Link key={link.href} href={link.href} className="block text-sm text-pearl-muted hover:text-velvet-light transition-colors">
                  {link.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        </div>

        {/* Newsletter */}
        <motion.div
          className="rounded-2xl bg-gradient-to-r from-velvet/10 to-champagne/10 border border-border p-8 md:p-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h3 className="headline text-3xl md:text-4xl mb-4">Join the Velvet Circle</h3>
          <p className="text-pearl-muted mb-6 max-w-md mx-auto">
            Exclusive access to new collections, private sales, and styling inspiration.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <label htmlFor="email-footer" className="sr-only">Email address</label>
            <input
              id="email-footer"
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-5 py-4 rounded-lg bg-midnight border border-border text-pearl placeholder:text-pearl-muted/50 focus:outline-none focus:border-velvet transition-all"
            />
            <button type="submit" className="btn btn--primary btn--block sm:btn--block sm:w-auto">
              Subscribe
            </button>
          </form>
          <p className="text-xs text-pearl-muted/70 mt-4">
            By subscribing, you agree to our <Link href="/privacy" className="underline hover:text-velvet">Privacy Policy</Link>.
          </p>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border py-6">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-pearl-muted/60">
            © {new Date().getFullYear()} VELVET NOIR. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-pearl-muted/60">
            <Link href="/privacy" className="hover:text-velvet-light transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-velvet-light transition-colors">Terms of Service</Link>
            <Link href="/cookies" className="hover:text-velvet-light transition-colors">Cookie Policy</Link>
            <Link href="/accessibility" className="hover:text-velvet-light transition-colors">Accessibility</Link>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-pearl-muted/50">Payment Methods</span>
            <div className="flex items-center gap-2 text-pearl-muted/50">
              <span className="font-bold text-xl">VISA</span>
              <span className="font-bold text-xl">MC</span>
              <span className="font-bold text-xl">AMEX</span>
              <span className="font-bold text-xl">Apple Pay</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}