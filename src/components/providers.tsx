"use client";

import { ThemeProvider } from "next-themes";
import { Toaster } from "@/components/ui/toaster";
import { Cursor } from "@/components/cursor";
import { SmoothScroll } from "@/components/smooth-scroll";
import { GSAPProvider } from "@/lib/gsap";
import { CartProvider } from "@/lib/cart-store";
import { WishlistProvider } from "@/lib/wishlist-store";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <GSAPProvider>
        <CartProvider>
          <WishlistProvider>
            <SmoothScroll />
            <Cursor />
            <div className="grain" aria-hidden />
            {children}
            <Toaster />
          </WishlistProvider>
        </CartProvider>
      </GSAPProvider>
    </ThemeProvider>
  );
}