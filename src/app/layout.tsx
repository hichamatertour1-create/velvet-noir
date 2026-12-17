import type { Metadata, Viewport } from "next";
import { Inter, DM_Sans, Playfair_Display, Almarai } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CartDrawer } from "@/components/cart-drawer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const almarai = Almarai({ subsets: ["arabic"], weight: ["300", "400", "700"], variable: "--font-almarai" });

export const metadata: Metadata = {
  title: {
    default: "VELVET NOIR | Luxury Women's Fashion",
    template: "%s | VELVET NOIR",
  },
  description: "Discover timeless elegance at VELVET NOIR. Luxury women's fashion crafted with precision. Dresses, tops, outerwear, accessories & more. Free shipping on orders over 500 SAR.",
  keywords: ["luxury fashion", "women's clothing", "designer dresses", "premium accessories", "velvet noir"],
  authors: [{ name: "VELVET NOIR" }],
  creator: "VELVET NOIR",
  publisher: "VELVET NOIR",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://velvetnoir.com",
    siteName: "VELVET NOIR",
    title: "VELVET NOIR | Luxury Women's Fashion",
    description: "Discover timeless elegance at VELVET NOIR. Luxury women's fashion crafted with precision.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "VELVET NOIR - Luxury Women's Fashion",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VELVET NOIR | Luxury Women's Fashion",
    description: "Discover timeless elegance at VELVET NOIR. Luxury women's fashion crafted with precision.",
    images: ["/og-image.jpg"],
  },
  verification: {
    google: "google-site-verification-code",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0F",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const fontVariables = `${inter.variable} ${dmSans.variable} ${playfair.variable} ${almarai.variable}`;

  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
      </head>
      <body className="font-sans antialiased">
        <Providers>
          <Header />
          <main id="main-content" className="min-h-screen">
            {children}
          </main>
          <Footer />
          <CartDrawer />
        </Providers>
      </body>
    </html>
  );
}