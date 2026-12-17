import { Metadata } from "next";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Truck, Shield, RotateCcw, Headphones } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { products, featuredProducts, newArrivals, categories } from "@/lib/products";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Luxury Women's Fashion",
  description: "Discover timeless elegance at VELVET NOIR. Luxury women's fashion crafted with precision. Dresses, tops, outerwear, accessories & more.",
};

const HERO_STATS = [
  { value: "2024", label: "Established" },
  { value: "12", label: "Collections" },
  { value: "50+", label: "Countries" },
  { value: "100%", label: "Sustainable" },
];

const BENEFITS = [
  { icon: Truck, title: "Free Shipping", desc: "On orders over 500 SAR" },
  { icon: Shield, title: "Secure Payment", desc: "100% secure checkout" },
  { icon: RotateCcw, title: "Easy Returns", desc: "30-day return policy" },
  { icon: Headphones, title: "24/7 Support", desc: "Dedicated customer care" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden" aria-labelledby="hero-title">
        {/* Background Atmosphere */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-midnight via-midnight-soft to-midnight" />
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-velvet/10 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-champagne/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: "2s" }} />
          <div className="grain" />
        </div>

        <div className="container relative z-10 py-20 lg:py-32">
          <motion.div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
            {/* Left: Copy */}
            <div className="text-center lg:text-left">
              <motion.span className="inline-block eyebrow eyebrow--accent mb-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                Fall Winter 2024 Collection
              </motion.span>

              <motion.h1 id="hero-title" className="display text-5xl lg:text-7xl xl:text-8xl font-light text-pearl leading-[0.88] mb-8" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.7 }}>
                Where Fabric
                <br />
                <span className="gradient-text">Meets Midnight</span>
              </motion.h1>

              <motion.p className="text-lg lg:text-xl text-pearl-muted max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                Discover timeless elegance crafted for the modern woman. Luxurious fabrics, impeccable tailoring, and designs that transcend seasons.
              </motion.p>

              <motion.div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                <Link href="/shop" className="btn btn--primary group">
                  Shop Collection
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link href="/about" className="btn btn--outline">
                  Our Story
                </Link>
              </motion.div>

              {/* Stats */}
              <motion.div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-16 pt-8 border-t border-border/50" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
                {HERO_STATS.map((stat, i) => (
                  <motion.div key={stat.value} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 + i * 0.1 }}>
                    <div className="display text-3xl lg:text-4xl font-light text-velvet-light mb-1">{stat.value}</div>
                    <div className="text-sm text-pearl-muted uppercase tracking-wider">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Right: Hero Product Showcase */}
            <div className="relative">
              <motion.div
                className="relative aspect-[3/4] rounded-3xl overflow-hidden bg-midnight-elevated"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
              >
                <img
                  src={featuredProducts[0].images[0]}
                  alt={featuredProducts[0].name}
                  className="w-full h-full object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-transparent to-transparent" />
              </motion.div>

              {/* Floating Cards */}
              <motion.div
                className="absolute -bottom-6 -left-6 lg:-left-10 bg-midnight/90 backdrop-blur-xl border border-border/50 rounded-2xl p-5 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)]"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                whileHover={{ y: -4, boxShadow: "0 40px 80px -20px rgba(201,123,141,0.2)" }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-velvet/10 flex items-center justify-center">
                    <Sparkles className="h-7 w-7 text-velvet" />
                  </div>
                  <div>
                    <p className="font-medium text-pearl">New Collection</p>
                    <p className="text-sm text-pearl-muted">Fall Winter 2024</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="absolute -top-6 -right-6 lg:-right-10 bg-midnight/90 backdrop-blur-xl border border-border/50 rounded-2xl p-5 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)]"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                whileHover={{ y: -4, boxShadow: "0 40px 80px -20px rgba(232,213,183,0.15)" }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-champagne/10 flex items-center justify-center">
                    <Truck className="h-7 w-7 text-champagne" />
                  </div>
                  <div>
                    <p className="font-medium text-pearl">Free Shipping</p>
                    <p className="text-sm text-pearl-muted">Over 500 SAR</p>
                  </div>
                </div>
              </motion.div>

              {/* Category Pills */}
              <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-wrap gap-2 justify-center max-w-[80%]"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
              >
                {categories.slice(1, 6).map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/shop?category=${cat.id}`}
                    className="px-4 py-2 text-sm font-medium text-pearl-muted hover:text-velvet hover:bg-midnight-elevated/50 rounded-full transition-all duration-300 whitespace-nowrap"
                  >
                    {cat.name}
                  </Link>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-pearl-muted/50" animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <span className="text-xs uppercase tracking-wider">Scroll to explore</span>
          <motion.div className="w-px h-8 bg-gradient-to-b from-velvet to-transparent" animate={{ scaleY: [1, 0.3, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />
        </motion.div>
      </section>

      {/* Benefits Bar */}
      <section className="py-16 bg-midnight-soft/30 border-y border-border/50">
        <div className="container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {BENEFITS.map((benefit, i) => (
              <motion.div
                key={benefit.title}
                className="flex items-center gap-4 p-5 rounded-2xl bg-midnight/50 border border-border/50 hover:border-velvet/30 hover:bg-midnight-elevated/50 transition-all duration-300 group"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.1 }}
              >
                <div className="w-12 h-12 rounded-xl bg-velvet/10 flex items-center justify-center group-hover:bg-velvet/20 group-hover:scale-110 transition-all duration-300">
                  <benefit.icon className="h-6 w-6 text-velvet group-hover:text-velvet-light transition-colors" />
                </div>
                <div>
                  <h4 className="font-medium text-pearl">{benefit.title}</h4>
                  <p className="text-sm text-pearl-muted mt-0.5">{benefit.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section" aria-labelledby="featured-heading">
        <div className="container">
          <motion.div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div>
              <motion.span className="inline-block eyebrow mb-4">Curated Selection</motion.span>
              <motion.h2 id="featured-heading" className="headline text-4xl lg:text-5xl font-light text-pearl">
                Featured
                <br />
                <span className="gradient-text">Favorites</span>
              </motion.h2>
            </div>
            <Link href="/shop" className="link-line self-end lg:self-auto">
              View All Products
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {featuredProducts.slice(0, 8).map((product, i) => (
              <ProductCard key={product.id} product={product} priority={i < 4} />
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="section bg-midnight-soft/30" aria-labelledby="new-heading">
        <div className="container">
          <motion.div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div>
              <motion.span className="inline-block eyebrow eyebrow--accent mb-4">Just Landed</motion.span>
              <motion.h2 id="new-heading" className="headline text-4xl lg:text-5xl font-light text-pearl">
                New
                <br />
                <span className="gradient-text">Arrivals</span>
              </motion.h2>
            </div>
            <Link href="/new-arrivals" className="link-line self-end lg:self-auto">
              Shop New Arrivals
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {newArrivals.slice(0, 8).map((product, i) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Editorial / Brand Story */}
      <section className="section" aria-labelledby="story-heading">
        <div className="container">
          <motion.div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="lg:order-2">
              <motion.span className="inline-block eyebrow mb-4">Our Philosophy</motion.span>
              <motion.h2 id="story-heading" className="headline text-4xl lg:text-5xl font-light text-pearl mb-6">
                Crafted for
                <br />
                <em className="serif-italic gradient-text">The Modern Muse</em>
              </motion.h2>
              <motion.p className="text-lg text-pearl-muted leading-relaxed mb-6">
                Every piece in our collection begins with a single question: how does it feel to wear? We believe luxury is not in the label, but in the drape of silk against skin, the weight of cashmere on shoulders, the confidence of a perfect fit.
              </motion.p>
              <motion.p className="text-pearl-muted leading-relaxed mb-8">
                From the ateliers of Italy to the workshops of Portugal, we partner with artisans who share our obsession with detail. Each garment passes through expert hands — cut, stitched, finished — before it reaches yours.
              </motion.p>
              <motion.div className="flex flex-wrap gap-4">
                <Link href="/about" className="btn btn--outline">
                  Discover Our Story
                </Link>
                <Link href="/sustainability" className="btn btn--ghost">
                  Our Commitment
                </Link>
              </motion.div>
            </div>

            <div className="relative lg:order-1">
              <motion.div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-midnight-elevated" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}>
                <img
                  src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&h=1000&fit=crop"
                  alt="VELVET NOIR Atelier"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-midnight/60 via-transparent to-velvet/10" />
              </motion.div>

              <motion.div className="absolute -bottom-6 -right-6 lg:-right-10 bg-midnight/95 backdrop-blur-xl border border-border/50 rounded-2xl p-6 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)] max-w-xs" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                <p className="eyebrow eyebrow--accent mb-2">Sustainability</p>
                <h3 className="font-medium text-pearl mb-3">Conscious Luxury</h3>
                <ul className="space-y-2 text-sm text-pearl-muted">
                  <li className="flex items-center gap-2">✓ Organic & recycled fabrics</li>
                  <li className="flex items-center gap-2">✓ Carbon-neutral shipping</li>
                  <li className="flex items-center gap-2">✓ Ethical manufacturing</li>
                  <li className="flex items-center gap-2">✓ Circular design principles</li>
                </ul>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section bg-gradient-to-br from-velvet/10 via-midnight to-champagne/10 border-y border-border/50" aria-labelledby="newsletter-heading">
        <div className="container text-center max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <motion.span className="inline-block eyebrow eyebrow--accent mb-4">Join the Circle</motion.span>
            <motion.h2 id="newsletter-heading" className="headline text-4xl lg:text-5xl font-light text-pearl mb-6">
              The Velvet
              <br />
              <span className="gradient-text">Newsletter</span>
            </motion.h2>
            <motion.p className="text-lg text-pearl-muted leading-relaxed mb-10 max-w-lg mx-auto">
              Exclusive access to new collections, private pre-sales, styling guides, and invitations to intimate events. No spam, only inspiration.
            </motion.p>
            <motion.form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <label htmlFor="email-home" className="sr-only">Email address</label>
              <input
                id="email-home"
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-xl bg-midnight/50 border border-border text-pearl placeholder:text-pearl-muted/50 focus:outline-none focus:border-velvet focus:bg-midnight transition-all"
                required
              />
              <button type="submit" className="btn btn--primary whitespace-nowrap">
                Subscribe
                <ArrowRight className="h-4 w-4 ml-1" />
              </button>
            </motion.form>
            <motion.p className="text-xs text-pearl-muted/70 mt-6">
              By subscribing, you agree to our <Link href="/privacy" className="underline hover:text-velvet">Privacy Policy</Link>. Unsubscribe anytime.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Instagram Feed Placeholder */}
      <section className="section" aria-labelledby="instagram-heading">
        <div className="container">
          <motion.div className="text-center mb-12" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <motion.span className="inline-block eyebrow mb-4">#VELVETNOIR</motion.span>
            <motion.h2 id="instagram-heading" className="headline text-4xl lg:text-5xl font-light text-pearl">
              As Seen on
              <br />
              <span className="gradient-text">You</span>
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3" role="list" aria-label="Instagram feed">
            {Array.from({ length: 8 }).map((_, i) => (
              <motion.article
                key={i}
                className="relative aspect-square overflow-hidden rounded-xl group cursor-pointer"
                role="listitem"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 + i * 0.05 }}
                whileHover={{ scale: 1.02 }}
              >
                <img
                  src={`https://images.unsplash.com/photo-${1500000000000 + i * 100000}?w=400&h=400&fit=crop`}
                  alt={`Customer style ${i + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <div className="w-full flex items-center justify-between">
                    <span className="text-sm font-medium text-pearl">@velvetnoir</span>
                    <span className="text-xs text-pearl-muted/70">Shop this look →</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <motion.div className="text-center mt-10" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Link href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="btn btn--outline">
              Follow Us on Instagram
              <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}