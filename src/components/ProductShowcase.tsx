"use client";

import { motion } from "framer-motion";
import { Heart, Star, ArrowRight, Zap, Tag, ShoppingBag } from "lucide-react";
import { useState } from "react";

const topPicks = [
  {
    name: "ColorFit Pro 5 Max Smart Watch",
    brand: "Noise",
    price: 1999,
    original: 12290,
    rating: 4.5,
    reviews: 23500,
    badge: "83% OFF",
    img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=320&fit=crop&q=80",
    bg: "#EFF6FF",
    delivery: "Free Delivery",
  },
  {
    name: "750W Mixer Grinder 3 Jars",
    brand: "Philips India",
    price: 2299,
    original: 5349,
    rating: 4.5,
    reviews: 13900,
    badge: "Best Seller",
    img: "https://images.unsplash.com/photo-1585837146751-a44a9a1fdae8?w=400&h=320&fit=crop&q=80",
    bg: "#FFFBEB",
    delivery: "Free Delivery",
  },
  {
    name: "Men's Sports Running Shoes",
    brand: "Campus",
    price: 1299,
    original: 3499,
    rating: 4.5,
    reviews: 3300,
    badge: "Top Rated",
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=320&fit=crop&q=80",
    bg: "#F0FDF4",
    delivery: "Free Delivery",
  },
  {
    name: "3 Seater Solid Wood Sofa",
    brand: "Pepperfry",
    price: 17999,
    original: 42049,
    rating: 4.2,
    reviews: 1560,
    badge: "Handmade",
    img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=320&fit=crop&q=80",
    bg: "#FFF7ED",
    delivery: "Free Delivery",
  },
  {
    name: "Code Titanium EDP 100ml",
    brand: "Wild Stone",
    price: 899,
    original: null,
    rating: 4.3,
    reviews: 756,
    badge: "New",
    img: "https://images.unsplash.com/photo-1541643600914-78b084683702?w=400&h=320&fit=crop&q=80",
    bg: "#FDF2F8",
    delivery: "Free Delivery",
  },
  {
    name: "Celeste Structured Handbag",
    brand: "Lavie",
    price: 1899,
    original: 3499,
    rating: 4.5,
    reviews: 811,
    badge: "Trending",
    img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=320&fit=crop&q=80",
    bg: "#F5F3FF",
    delivery: "Free Delivery",
  },
  {
    name: "HP 15s Intel Core i3 Laptop",
    brand: "HP India",
    price: 32990,
    original: 41990,
    rating: 4.5,
    reviews: 5196,
    badge: "Top Brand",
    img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=320&fit=crop&q=80",
    bg: "#EFF6FF",
    delivery: "Free Delivery",
  },
];

const newArrivals = [
  {
    name: "boAt Airdopes 141 TWS",
    price: "₹1,299",
    original: "₹2,499",
    img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300&h=240&fit=crop&q=80",
    bg: "#EFF6FF",
    badge: "New Arrival",
  },
  {
    name: "Minimalist SPF 50+ Sunscreen",
    price: "₹399",
    original: "₹599",
    img: "https://images.unsplash.com/photo-1576426863848-c21f53c60b19?w=300&h=240&fit=crop&q=80",
    bg: "#FFFBEB",
    badge: "Launched",
  },
  {
    name: "Noise Pulse 2 Max Watch",
    price: "₹2,499",
    original: "₹5,999",
    img: "https://images.unsplash.com/photo-1617043786394-f977fa12eddf?w=300&h=240&fit=crop&q=80",
    bg: "#F0FDF4",
    badge: "New",
  },
  {
    name: "Sugar Matte Attack Lipstick",
    price: "₹599",
    original: "₹899",
    img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300&h=240&fit=crop&q=80",
    bg: "#FDF2F8",
    badge: "Trending",
  },
];

function ProductCard({ product, i }: { product: typeof topPicks[0]; i: number }) {
  const [liked, setLiked] = useState(false);
  const discount = product.original
    ? Math.round(((product.original - product.price) / product.original) * 100)
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.06 }}
      style={{ flexShrink: 0, width: 172, cursor: "pointer" }}
    >
      <div
        style={{
          borderRadius: 16, overflow: "hidden",
          background: "#FFFFFF",
          border: "1px solid #E5E7EB",
          transition: "all 0.2s cubic-bezier(0.22,1,0.36,1)",
          height: "100%", display: "flex", flexDirection: "column",
        }}
        onMouseEnter={e => {
          e.currentTarget.style.boxShadow = "0 10px 32px rgba(0,0,0,0.1)";
          e.currentTarget.style.borderColor = "rgba(250,204,21,0.4)";
          e.currentTarget.style.transform = "translateY(-4px)";
        }}
        onMouseLeave={e => {
          e.currentTarget.style.boxShadow = "none";
          e.currentTarget.style.borderColor = "#E5E7EB";
          e.currentTarget.style.transform = "translateY(0)";
        }}
      >
        {/* Product image */}
        <div style={{ position: "relative", height: 148, overflow: "hidden", background: product.bg }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.img}
            alt={product.name}
            style={{
              width: "100%", height: "100%", objectFit: "cover",
              transition: "transform 0.35s ease",
            }}
            onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.07)")}
            onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
          />
          {discount && (
            <span style={{
              position: "absolute", top: 8, left: 8,
              padding: "2px 7px", borderRadius: 100,
              background: "#DCFCE7", color: "#166534",
              fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 9,
            }}>
              {discount}% OFF
            </span>
          )}
          <span style={{
            position: "absolute", top: 8, right: 8,
            padding: "2px 7px", borderRadius: 100,
            background: "rgba(250,204,21,0.18)", color: "#92400E",
            fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 9,
          }}>
            {product.badge}
          </span>
          <button
            style={{
              position: "absolute", bottom: 8, right: 8,
              width: 26, height: 26, borderRadius: "50%",
              background: "rgba(255,255,255,0.92)",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              border: "none", cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
            onClick={e => { e.preventDefault(); setLiked(v => !v); }}
          >
            <Heart style={{
              width: 12, height: 12,
              color: liked ? "#EF4444" : "#9CA3AF",
              fill: liked ? "#EF4444" : "none",
            }} />
          </button>
        </div>

        {/* Info */}
        <div style={{ padding: "10px 12px 12px", flex: 1, display: "flex", flexDirection: "column" }}>
          <span style={{
            fontFamily: "var(--font-body)", fontWeight: 600,
            fontSize: 9, color: "#EAB308", marginBottom: 3, display: "block",
          }}>
            {product.brand}
          </span>
          <h3 style={{
            fontFamily: "var(--font-heading)", fontWeight: 600,
            fontSize: 11, color: "#374151", lineHeight: 1.35,
            marginBottom: 8, flex: 1,
            display: "-webkit-box", WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical", overflow: "hidden",
          }}>
            {product.name}
          </h3>
          <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 6 }}>
            <span style={{
              display: "flex", alignItems: "center", gap: 3,
              padding: "2px 5px", borderRadius: 4,
              background: "#DCFCE7",
              fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 9, color: "#166534",
            }}>
              <Star style={{ width: 9, height: 9, fill: "#16a34a", color: "#16a34a" }} />
              {product.rating}
            </span>
            <span style={{ fontFamily: "var(--font-body)", fontSize: 9, color: "#9CA3AF" }}>
              ({(product.reviews / 1000).toFixed(1)}k)
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 5 }}>
            <span style={{
              fontFamily: "var(--font-heading)", fontWeight: 800,
              fontSize: 13, color: "#111827",
            }}>
              ₹{product.price.toLocaleString()}
            </span>
            {product.original && (
              <span style={{
                fontFamily: "var(--font-body)", fontSize: 9,
                color: "#9CA3AF", textDecoration: "line-through",
              }}>
                ₹{product.original.toLocaleString()}
              </span>
            )}
          </div>
          <span style={{ fontFamily: "var(--font-body)", fontSize: 9, color: "#10B981", marginTop: 3 }}>
            {product.delivery}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProductShowcase() {
  return (
    <>
      {/* ══════════════ Top Picks + Deal of Day ══════════════ */}
      <section className="section-gap-sm" style={{ background: "#FFFFFF" }}>
        <div className="container-wide">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 24, alignItems: "start" }}>

            {/* Top Picks */}
            <div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                    background: "rgba(234,179,8,0.12)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <Zap style={{ width: 17, height: 17, color: "#EAB308" }} />
                  </div>
                  <div>
                    <span style={{
                      fontFamily: "var(--font-body)", fontWeight: 700,
                      fontSize: 9, letterSpacing: "0.1em", color: "#EAB308",
                      textTransform: "uppercase", display: "block", marginBottom: 1,
                    }}>
                      Curated For You
                    </span>
                    <h2 className="section-title">Top Picks For You</h2>
                  </div>
                </div>
                <a href="#" style={{
                  display: "flex", alignItems: "center", gap: 4,
                  fontFamily: "var(--font-heading)", fontWeight: 600,
                  fontSize: 12, color: "#374151", textDecoration: "none",
                }}>
                  View All <ArrowRight style={{ width: 14, height: 14 }} />
                </a>
              </div>

              <div style={{ display: "flex", gap: 12, overflowX: "auto", paddingBottom: 12 }} className="no-scrollbar">
                {topPicks.map((p, i) => <ProductCard key={p.name} product={p} i={i} />)}
              </div>
            </div>

            {/* Deal of the Day */}
            <div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                    background: "rgba(239,68,68,0.1)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <Tag style={{ width: 17, height: 17, color: "#EF4444" }} />
                  </div>
                  <div>
                    <span style={{
                      fontFamily: "var(--font-body)", fontWeight: 700,
                      fontSize: 9, letterSpacing: "0.1em", color: "#EF4444",
                      textTransform: "uppercase", display: "block", marginBottom: 1,
                    }}>
                      Limited Time
                    </span>
                    <h2 className="section-title">Deal of the Day</h2>
                  </div>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                style={{
                  borderRadius: 20, overflow: "hidden", cursor: "pointer",
                  background: "linear-gradient(145deg, #0f172a 0%, #1a2744 100%)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  position: "relative",
                }}
              >
                {/* Real product photo */}
                <div style={{ height: 180, overflow: "hidden", position: "relative" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&h=360&fit=crop&q=80"
                    alt="boAt earbuds deal"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                  <div style={{
                    position: "absolute", inset: 0,
                    background: "linear-gradient(to bottom, transparent 30%, rgba(15,23,42,0.9) 100%)",
                  }} />
                  <span style={{
                    position: "absolute", top: 12, left: 12,
                    padding: "4px 10px", borderRadius: 100,
                    background: "rgba(239,68,68,0.2)", color: "#FCA5A5",
                    border: "1px solid rgba(239,68,68,0.3)",
                    fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 10,
                  }}>
                    🔥 70% OFF — Ends Tonight
                  </span>
                </div>

                <div style={{ padding: "14px 16px 16px" }}>
                  <span style={{
                    fontFamily: "var(--font-body)", fontWeight: 600,
                    fontSize: 11, color: "#FACC15",
                  }}>
                    boAt
                  </span>
                  <h3 style={{
                    fontFamily: "var(--font-heading)", fontWeight: 700,
                    fontSize: 14, color: "#FFFFFF", marginTop: 2, marginBottom: 10,
                    lineHeight: 1.3,
                  }}>
                    Airdopes 141 — Top Seller
                  </h3>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 14 }}>
                    <span style={{
                      fontFamily: "var(--font-heading)", fontWeight: 800,
                      fontSize: 22, color: "#FACC15",
                    }}>
                      ₹999
                    </span>
                    <span style={{
                      fontFamily: "var(--font-body)", fontSize: 13,
                      color: "rgba(255,255,255,0.3)", textDecoration: "line-through",
                    }}>
                      ₹2,999
                    </span>
                  </div>
                  <button
                    className="btn btn-primary btn-sm"
                    style={{ width: "100%", borderRadius: 10 }}
                  >
                    <ShoppingBag style={{ width: 13, height: 13 }} />
                    Shop Now
                  </button>
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* ══════════════ New Arrivals Grid ══════════════ */}
      <section style={{ background: "#F8FAFC", borderTop: "1px solid #E2E8F0" }}>
        <div className="container-wide" style={{ paddingTop: 40, paddingBottom: 40 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: "rgba(139,92,246,0.1)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <Zap style={{ width: 17, height: 17, color: "#8B5CF6" }} />
              </div>
              <div>
                <span style={{
                  fontFamily: "var(--font-body)", fontSize: 9, fontWeight: 700,
                  letterSpacing: "0.1em", color: "#8B5CF6",
                  textTransform: "uppercase", display: "block", marginBottom: 1,
                }}>
                  Just Arrived
                </span>
                <h2 className="section-title">New Launches</h2>
              </div>
            </div>
            <a href="#" style={{
              display: "flex", alignItems: "center", gap: 4,
              fontFamily: "var(--font-heading)", fontWeight: 600,
              fontSize: 12, color: "#374151", textDecoration: "none",
            }}>
              View All <ArrowRight style={{ width: 14, height: 14 }} />
            </a>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: 16,
          }}>
            {newArrivals.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                style={{
                  borderRadius: 16, overflow: "hidden",
                  background: "#FFFFFF",
                  border: "1px solid #E5E7EB",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "0 8px 24px rgba(0,0,0,0.08)";
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)";
                  (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(250,204,21,0.3)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLDivElement).style.borderColor = "#E5E7EB";
                }}
              >
                <div style={{ height: 160, overflow: "hidden", background: p.bg }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.img}
                    alt={p.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div style={{ padding: "12px 14px 14px" }}>
                  <span style={{
                    padding: "2px 7px", borderRadius: 4,
                    background: "#DCFCE7", color: "#166534",
                    fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 9,
                  }}>
                    {p.badge}
                  </span>
                  <p style={{
                    fontFamily: "var(--font-heading)", fontWeight: 600,
                    fontSize: 12, color: "#374151", marginTop: 8, marginBottom: 8,
                    lineHeight: 1.3,
                  }}>
                    {p.name}
                  </p>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                    <span style={{
                      fontFamily: "var(--font-heading)", fontWeight: 800,
                      fontSize: 14, color: "#111827",
                    }}>
                      {p.price}
                    </span>
                    <span style={{
                      fontFamily: "var(--font-body)", fontSize: 10,
                      color: "#9CA3AF", textDecoration: "line-through",
                    }}>
                      {p.original}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
