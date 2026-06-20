"use client";

import { motion } from "framer-motion";
import { Heart, Star, ShoppingCart, ArrowRight, Zap, BadgeCheck } from "lucide-react";
import { useState } from "react";

/* ── Product data with real Unsplash photos ── */
const products = [
  {
    id: 1,
    name: "Airdopes 141 Pro",
    brand: "boAt",
    brandColor: "#FF6B35",
    brandBg: "#0f172a",
    category: "True Wireless Earbuds",
    price: 1299,
    originalPrice: 2999,
    rating: 4.8,
    reviews: 12400,
    badge: "New Launch",
    badgeColor: "#10B981",
    discount: "57% OFF",
    productImg: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&h=380&fit=crop&q=80",
    delivery: "Free delivery by tomorrow",
  },
  {
    id: 2,
    name: "Vitamin C Face Serum",
    brand: "Minimalist",
    brandColor: "#e2e8f0",
    brandBg: "#0f172a",
    category: "10% Vitamin C + Lactic Acid",
    price: 399,
    originalPrice: 699,
    rating: 4.9,
    reviews: 8900,
    badge: "Bestseller",
    badgeColor: "#FACC15",
    discount: "43% OFF",
    productImg: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&h=380&fit=crop&q=80",
    delivery: "Free delivery by tomorrow",
  },
  {
    id: 3,
    name: "ColorFit Pulse 2 Max",
    brand: "Noise",
    brandColor: "#34d399",
    brandBg: "#042f2e",
    category: "Fitness & Health Smart Watch",
    price: 2499,
    originalPrice: 5999,
    rating: 4.6,
    reviews: 6700,
    badge: "Trending",
    badgeColor: "#F97316",
    discount: "58% OFF",
    productImg: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=380&fit=crop&q=80",
    delivery: "Express delivery available",
  },
  {
    id: 4,
    name: "Onion Hair Oil 150ml",
    brand: "Mamaearth",
    brandColor: "#86efac",
    brandBg: "#14532d",
    category: "Anti-Hairfall Ayurvedic Treatment",
    price: 349,
    originalPrice: 499,
    rating: 4.7,
    reviews: 21000,
    badge: "Editor's Pick",
    badgeColor: "#8B5CF6",
    discount: "30% OFF",
    productImg: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&h=380&fit=crop&q=80",
    delivery: "Free delivery by tomorrow",
  },
  {
    id: 5,
    name: "Activated Carbon Face Wash",
    brand: "Bombay Shaving",
    brandColor: "#93c5fd",
    brandBg: "#0c1445",
    category: "Men's Deep Pore Skincare",
    price: 249,
    originalPrice: 399,
    rating: 4.7,
    reviews: 4300,
    badge: "New",
    badgeColor: "#EF4444",
    discount: "38% OFF",
    productImg: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=600&h=380&fit=crop&q=80",
    delivery: "Free delivery by tomorrow",
  },
  {
    id: 6,
    name: "Heritage Graphic Tee",
    brand: "The Souled Store",
    brandColor: "#a5b4fc",
    brandBg: "#1e1b4b",
    category: "Pop Culture Streetwear",
    price: 699,
    originalPrice: 999,
    rating: 4.5,
    reviews: 3100,
    badge: "Exclusive",
    badgeColor: "#EC4899",
    discount: "30% OFF",
    productImg: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&h=380&fit=crop&q=80",
    delivery: "Express delivery available",
  },
];

export default function NewLaunches() {
  const [liked, setLiked] = useState<number[]>([]);
  const [carted, setCarted] = useState<number[]>([]);

  return (
    <section
      id="new-launches"
      className="section-padding"
      style={{
        background: "linear-gradient(160deg, #0a0f1c 0%, #0f172a 55%, #080d18 100%)",
      }}
    >
      {/* Subtle grid overlay */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(rgba(250,204,21,0.03) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          pointerEvents: "none",
        }}
      />

      <div className="container-custom relative z-10">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          style={{
            display: "flex", flexWrap: "wrap", gap: 16,
            alignItems: "flex-end", justifyContent: "space-between",
            marginBottom: 48,
          }}
        >
          <div>
            <span style={{
              display: "inline-flex", alignItems: "center", gap: 6,
              fontFamily: "var(--font-body)", fontWeight: 700,
              fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase",
              color: "#FACC15",
              background: "rgba(250,204,21,0.08)",
              border: "1px solid rgba(250,204,21,0.18)",
              padding: "5px 14px", borderRadius: 100,
              marginBottom: 14,
            }}>
              <Zap style={{ width: 12, height: 12 }} />
              New Indian Launches
            </span>
            <h2 style={{
              fontFamily: "var(--font-heading)", fontWeight: 800,
              fontSize: "clamp(28px, 4vw, 46px)", lineHeight: 1.05,
              letterSpacing: "-0.025em", color: "#FFFFFF",
            }}>
              Freshly Launched.{" "}
              <span className="text-gradient-yellow">100% Indian.</span>
            </h2>
          </div>
          <a
            href="#"
            style={{
              display: "flex", alignItems: "center", gap: 6,
              fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 14,
              color: "rgba(255,255,255,0.55)", textDecoration: "none",
              transition: "color 0.15s",
            }}
            onMouseEnter={e => (e.currentTarget.style.color = "#FACC15")}
            onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.55)")}
          >
            View All Products
            <ArrowRight style={{ width: 16, height: 16 }} />
          </a>
        </motion.div>

        {/* ── Product Grid ── */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: 20,
        }}>
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div
                style={{
                  borderRadius: 20,
                  overflow: "hidden",
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  transition: "all 0.22s cubic-bezier(0.22,1,0.36,1)",
                  cursor: "pointer",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.borderColor = "rgba(250,204,21,0.25)";
                  e.currentTarget.style.boxShadow = "0 24px 60px rgba(0,0,0,0.45)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                {/* ── Product Photo ── */}
                <div style={{ position: "relative", height: 200, overflow: "hidden" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.productImg}
                    alt={product.name}
                    style={{
                      width: "100%", height: "100%",
                      objectFit: "cover",
                      transition: "transform 0.45s ease",
                    }}
                    onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.07)")}
                    onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                  />

                  {/* Gradient overlay - dark at bottom */}
                  <div style={{
                    position: "absolute", inset: 0,
                    background: "linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.6) 100%)",
                  }} />

                  {/* Launch badge - top left */}
                  <div style={{
                    position: "absolute", top: 12, left: 12,
                    padding: "4px 10px", borderRadius: 100,
                    fontSize: 10, fontWeight: 700,
                    fontFamily: "var(--font-body)",
                    background: `${product.badgeColor}22`,
                    color: product.badgeColor,
                    border: `1px solid ${product.badgeColor}44`,
                    backdropFilter: "blur(4px)",
                  }}>
                    {product.badge}
                  </div>

                  {/* Like button - top right */}
                  <button
                    onClick={() => setLiked(p =>
                      p.includes(product.id) ? p.filter(x => x !== product.id) : [...p, product.id]
                    )}
                    style={{
                      position: "absolute", top: 12, right: 12,
                      width: 34, height: 34, borderRadius: "50%",
                      background: "rgba(255,255,255,0.15)",
                      backdropFilter: "blur(6px)",
                      border: "1px solid rgba(255,255,255,0.2)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      cursor: "pointer", transition: "transform 0.15s",
                    }}
                    onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.15)")}
                    onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                  >
                    <Heart style={{
                      width: 14, height: 14,
                      color: liked.includes(product.id) ? "#EF4444" : "rgba(255,255,255,0.8)",
                      fill: liked.includes(product.id) ? "#EF4444" : "none",
                    }} />
                  </button>

                  {/* Brand badge - bottom left of image */}
                  <div style={{
                    position: "absolute", bottom: 12, left: 12,
                    display: "flex", alignItems: "center", gap: 8,
                  }}>
                    <div style={{
                      width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                      background: product.brandBg,
                      border: "1px solid rgba(255,255,255,0.2)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.4)",
                    }}>
                      <span style={{
                        fontFamily: "var(--font-heading)", fontWeight: 900,
                        fontSize: product.brand.length > 5 ? 7 : 10,
                        color: product.brandColor, letterSpacing: "-0.02em",
                      }}>
                        {product.brand.length > 6 ? product.brand.slice(0, 3) : product.brand}
                      </span>
                    </div>
                    <div>
                      <div style={{
                        fontFamily: "var(--font-heading)", fontWeight: 700,
                        fontSize: 12, color: "#FFFFFF",
                        textShadow: "0 1px 4px rgba(0,0,0,0.6)",
                      }}>
                        {product.brand}
                      </div>
                      <div style={{
                        display: "flex", alignItems: "center", gap: 3,
                      }}>
                        <BadgeCheck style={{ width: 10, height: 10, color: "#60A5FA" }} />
                        <span style={{
                          fontFamily: "var(--font-body)", fontSize: 9,
                          color: "rgba(255,255,255,0.6)",
                        }}>
                          Verified
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Discount badge - bottom right */}
                  <div style={{
                    position: "absolute", bottom: 12, right: 12,
                    padding: "3px 8px", borderRadius: 6,
                    background: "rgba(16,185,129,0.2)",
                    backdropFilter: "blur(4px)",
                    border: "1px solid rgba(16,185,129,0.3)",
                    fontSize: 10, fontWeight: 700,
                    fontFamily: "var(--font-body)", color: "#34D399",
                  }}>
                    {product.discount}
                  </div>
                </div>

                {/* ── Product Info ── */}
                <div style={{ padding: "14px 16px 16px" }}>

                  {/* Name & Category */}
                  <h3 style={{
                    fontFamily: "var(--font-heading)", fontWeight: 700,
                    fontSize: 14, color: "#FFFFFF", lineHeight: 1.3,
                    marginBottom: 4,
                  }}>
                    {product.name}
                  </h3>
                  <p style={{
                    fontFamily: "var(--font-body)", fontSize: 11,
                    color: "rgba(255,255,255,0.4)", marginBottom: 12,
                  }}>
                    {product.category}
                  </p>

                  {/* Rating */}
                  <div style={{
                    display: "flex", alignItems: "center", gap: 6,
                    marginBottom: 14,
                  }}>
                    <div style={{
                      display: "flex", alignItems: "center", gap: 4,
                      padding: "3px 8px", borderRadius: 6,
                      background: "rgba(250,204,21,0.1)",
                      border: "1px solid rgba(250,204,21,0.15)",
                    }}>
                      <Star style={{ width: 11, height: 11, color: "#FACC15", fill: "#FACC15" }} />
                      <span style={{
                        fontFamily: "var(--font-body)", fontWeight: 700,
                        fontSize: 11, color: "#FACC15",
                      }}>
                        {product.rating}
                      </span>
                    </div>
                    <span style={{
                      fontFamily: "var(--font-body)", fontSize: 11,
                      color: "rgba(255,255,255,0.3)",
                    }}>
                      ({(product.reviews / 1000).toFixed(1)}k reviews)
                    </span>
                  </div>

                  {/* Price + Cart */}
                  <div style={{
                    display: "flex", alignItems: "center",
                    justifyContent: "space-between",
                    paddingTop: 12,
                    borderTop: "1px solid rgba(255,255,255,0.07)",
                  }}>
                    <div>
                      <div style={{
                        fontFamily: "var(--font-heading)", fontWeight: 800,
                        fontSize: 20, color: "#FACC15", lineHeight: 1,
                      }}>
                        ₹{product.price.toLocaleString()}
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 2 }}>
                        <span style={{
                          fontFamily: "var(--font-body)", fontSize: 11,
                          color: "rgba(255,255,255,0.25)",
                          textDecoration: "line-through",
                        }}>
                          ₹{product.originalPrice.toLocaleString()}
                        </span>
                        <span style={{
                          fontFamily: "var(--font-body)", fontSize: 10, color: "#34D399",
                        }}>
                          {product.delivery}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => setCarted(p =>
                        p.includes(product.id) ? p.filter(x => x !== product.id) : [...p, product.id]
                      )}
                      style={{
                        display: "flex", alignItems: "center", gap: 6,
                        padding: "9px 16px", borderRadius: 10,
                        fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 12,
                        cursor: "pointer", transition: "all 0.15s",
                        background: carted.includes(product.id)
                          ? "rgba(16,185,129,0.15)"
                          : "linear-gradient(135deg, #FACC15, #EAB308)",
                        color: carted.includes(product.id) ? "#10B981" : "#0F172A",
                        border: carted.includes(product.id)
                          ? "1px solid rgba(16,185,129,0.3)"
                          : "none",
                        boxShadow: carted.includes(product.id)
                          ? "none"
                          : "0 4px 14px rgba(250,204,21,0.35)",
                      }}
                      onMouseEnter={e => {
                        if (!carted.includes(product.id)) {
                          e.currentTarget.style.transform = "translateY(-1px)";
                          e.currentTarget.style.boxShadow = "0 6px 20px rgba(250,204,21,0.5)";
                        }
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.transform = "translateY(0)";
                        if (!carted.includes(product.id)) {
                          e.currentTarget.style.boxShadow = "0 4px 14px rgba(250,204,21,0.35)";
                        }
                      }}
                    >
                      <ShoppingCart style={{ width: 13, height: 13 }} />
                      {carted.includes(product.id) ? "Added ✓" : "Add to Cart"}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Bottom CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          style={{ textAlign: "center", marginTop: 52 }}
        >
          <a
            href="#"
            className="btn btn-primary btn-lg"
            style={{ borderRadius: 14 }}
          >
            Explore All New Launches
            <ArrowRight style={{ width: 18, height: 18 }} />
          </a>
          <p style={{
            fontFamily: "var(--font-body)", fontSize: 12,
            color: "rgba(255,255,255,0.25)", marginTop: 12,
          }}>
            New products added daily from verified Indian brands
          </p>
        </motion.div>
      </div>
    </section>
  );
}
