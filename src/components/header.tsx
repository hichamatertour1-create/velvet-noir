"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X, User, Heart, Search } from "lucide-react";
import { useCartStore } from "@/lib/cart-store";
import { useWishlistStore } from "@/lib/wishlist-store";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/new-arrivals", label: "New Arrivals" },
  { href: "/collections", label: "Collections" },
  { href: "/about", label: "Our Story" },
  { href: "/journal", label: "Journal" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { isOpen: cartOpen, toggleCart, totalItems } = useCartStore();
  const { totalItems: wishlistCount } = useWishlistStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out",
        scrolled
          ? "bg-midnight/80 backdrop-blur-xl border-b border-border"
          : "bg-transparent"
      )}
      style={{ height: "var(--header-height)" }}
    >
      <div className="container flex items-center justify-between h-full">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 z-10" aria-label="VELVET NOIR - Home">
          <motion.span
            className="text-2xl font-display font-light tracking-tight text-pearl"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            VELVET NOIR
          </motion.span>
          <span className="eyebrow text-xs text-velvet-light hidden sm:inline-block">
            Since 2024
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {NAV_LINKS.map((link, i) => (
            <motion.link
              key={link.href}
              href={link.href}
              className="relative py-2 text-sm font-medium text-pearl-muted hover:text-velvet-light transition-colors"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 + i * 0.05 }}
            >
              {link.label}
              <motion.span
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-velvet scale-x-0 origin-left"
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              />
            </motion.link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          {/* Search */}
          <button
            onClick={() => setSearchOpen(true)}
            className="p-2 rounded-full hover:bg-midnight-elevated transition-colors text-pearl-muted hover:text-pearl"
            aria-label="Search"
            data-magnetic
          >
            <Search className="h-5 w-5" />
          </button>

          {/* Wishlist */}
          <Link
            href="/wishlist"
            className="relative p-2 rounded-full hover:bg-midnight-elevated transition-colors text-pearl-muted hover:text-velvet-light"
            aria-label={`Wishlist ${wishlistCount > 0 ? `(${wishlistCount})` : ""}`}
            data-magnetic
          >
            <Heart className="h-5 w-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-5 text-[10px] font-semibold bg-velvet text-midnight rounded-full flex items-center justify-center px-1.5">
                {wishlistCount > 99 ? "99+" : wishlistCount}
              </span>
            )}
          </Link>

          {/* Cart */}
          <button
            onClick={toggleCart}
            className="relative p-2 rounded-full hover:bg-midnight-elevated transition-colors text-pearl-muted hover:text-pearl"
            aria-label={`Shopping bag ${totalItems > 0 ? `(${totalItems})` : ""}`}
            data-magnetic
          >
            <ShoppingBag className="h-5 w-5" />
            {totalItems > 0 && (
              <motion.span
                className="absolute -top-1 -right-1 min-w-[18px] h-5 text-[10px] font-semibold bg-champagne text-midnight rounded-full flex items-center justify-center px-1.5"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 0.3 }}
              >
                {totalItems > 99 ? "99+" : totalItems}
              </motion.span>
            )}
          </button>

          {/* Account */}
          <Link
            href="/account"
            className="p-2 rounded-full hover:bg-midnight-elevated transition-colors text-pearl-muted hover:text-pearl"
            aria-label="My account"
            data-magnetic
          >
            <User className="h-5 w-5" />
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 rounded-full hover:bg-midnight-elevated transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 md:hidden bg-midnight flex flex-col"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="container py-6 flex items-center justify-between">
              <Link href="/" className="flex items-center gap-2" onClick={() => setMobileMenuOpen(false)}>
                <span className="text-xl font-display font-light tracking-tight text-pearl">VELVET NOIR</span>
              </Link>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2"
                aria-label="Close menu"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <nav className="flex-1 px-6 py-8 space-y-4">
              {NAV_LINKS.map((link, i) => (
                <motion.link
                  key={link.href}
                  href={link.href}
                  className="block py-3 text-lg font-medium text-pearl-muted hover:text-velvet-light transition-colors border-b border-border/50"
                  onClick={() => setMobileMenuOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 + i * 0.05 }}
                >
                  {link.label}
                </motion.link>
              ))}
            </nav>
            <div className="px-6 pb-8 space-y-3">
              <Link href="/wishlist" className="block py-3 text-lg font-medium text-pearl" onClick={() => setMobileMenuOpen(false)}>
                Wishlist {wishlistCount > 0 && `(${wishlistCount})`}
              </Link>
              <Link href="/account" className="block py-3 text-lg font-medium text-pearl" onClick={() => setMobileMenuOpen(false)}>
                My Account
              </Link>
            </div>
          </motion.div>
        )}

        {/* Search Modal */}
        {searchOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-midnight/95 backdrop-blur-xl flex flex-col"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="container h-20 flex items-center justify-between border-b border-border">
              <h2 className="text-xl font-display font-light text-pearl">Search</h2>
              <button
                onClick={() => setSearchOpen(false)}
                className="p-2 rounded-full hover:bg-midnight-elevated transition-colors"
                aria-label="Close search"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="flex-1 container py-12">
              <form className="max-w-2xl mx-auto">
                <label htmlFor="search-input" className="sr-only">Search products</label>
                <input
                  id="search-input"
                  type="search"
                  autoFocus
                  placeholder="Search for products, collections, journals..."
                  className="w-full bg-transparent border-none placeholder:text-pearl-muted/50 text-2xl font-light text-pearl focus:outline-none"
                />
                <div className="mt-4 h-px bg-border" />
              </form>
              <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                {["Dresses", "Tops", "Bottoms", "Accessories", "Outerwear", "Shoes", "Bags", "Jewelry"].map((cat) => (
                  <Link
                    key={cat}
                    href={`/shop?category=${cat.toLowerCase()}`}
                    className="p-4 rounded-lg bg-midnight-soft hover:bg-midnight-elevated transition-colors"
                    onClick={() => setSearchOpen(false)}
                  >
                    <span className="text-sm font-medium text-pearl-muted">{cat}</span>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}