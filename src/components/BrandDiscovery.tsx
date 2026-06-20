"use client";

import { motion } from "framer-motion";
import { Heart, MapPin, Users, Star, ArrowRight, BadgeCheck, ShoppingBag } from "lucide-react";
import { useState } from "react";

/* ── Brand data with real Unsplash product photos ── */
const brands = [
  {
    id: 1,
    name: "boAt",
    logoText: "boAt",
    logoBg: "#0f172a",
    logoColor: "#ff6b35",
    category: "Electronics & Audio",
    city: "New Delhi",
    followers: "2.4M",
    rating: 4.8,
    products: "320+ products",
    tag: "Unicorn 🦄",
    tagBg: "#DCFCE7",
    tagColor: "#166534",
    accentColor: "#FF6B35",
    /* boAt earbuds / headphones */
    productImg: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=640&h=420&fit=crop&q=80",
    description: "India's #1 audio brand. Premium sound for every Indian.",
  },
  {
    id: 2,
    name: "Mamaearth",
    logoText: "mama earth",
    logoBg: "#14532d",
    logoColor: "#86efac",
    category: "Skincare & Wellness",
    city: "Gurugram",
    followers: "1.8M",
    rating: 4.7,
    products: "210+ products",
    tag: "Unicorn 🦄",
    tagBg: "#DCFCE7",
    tagColor: "#166534",
    accentColor: "#16a34a",
    /* natural skincare / botanical */
    productImg: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=640&h=420&fit=crop&q=80",
    description: "Toxin-free skincare, made safe for you and planet Earth.",
  },
  {
    id: 3,
    name: "The Souled Store",
    logoText: "TSS",
    logoBg: "#1e1b4b",
    logoColor: "#a5b4fc",
    category: "Fashion & Apparel",
    city: "Mumbai",
    followers: "980K",
    rating: 4.6,
    products: "1,200+ products",
    tag: "D2C Star ⭐",
    tagBg: "#EDE9FE",
    tagColor: "#5B21B6",
    accentColor: "#7c3aed",
    /* casual fashion / t-shirts */
    productImg: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=640&h=420&fit=crop&q=80",
    description: "Pop culture fashion — fan merchandise done right.",
  },
  {
    id: 4,
    name: "Bombay Shaving",
    logoText: "BSC",
    logoBg: "#0c1445",
    logoColor: "#93c5fd",
    category: "Grooming & Beauty",
    city: "Mumbai",
    followers: "650K",
    rating: 4.7,
    products: "180+ products",
    tag: "Premium 💎",
    tagBg: "#FEF9C3",
    tagColor: "#854D0E",
    accentColor: "#1d4ed8",
    /* grooming / shaving products */
    productImg: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=640&h=420&fit=crop&q=80",
    description: "Redefining men's grooming with precision and care.",
  },
  {
    id: 5,
    name: "Patanjali",
    logoText: "पतंजलि",
    logoBg: "#431407",
    logoColor: "#fb923c",
    category: "Ayurveda & Wellness",
    city: "Haridwar",
    followers: "3.1M",
    rating: 4.3,
    products: "2,100+ products",
    tag: "Legacy Brand",
    tagBg: "#FEF3C7",
    tagColor: "#92400E",
    accentColor: "#ea580c",
    /* herbs / ayurveda / natural */
    productImg: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=640&h=420&fit=crop&q=80",
    description: "Ancient wisdom, modern wellness. Rooted in India.",
  },
  {
    id: 6,
    name: "Noise",
    logoText: "Noise",
    logoBg: "#042f2e",
    logoColor: "#34d399",
    category: "Wearables & Tech",
    city: "New Delhi",
    followers: "1.2M",
    rating: 4.5,
    products: "145+ products",
    tag: "Trending 🔥",
    tagBg: "#FEF3C7",
    tagColor: "#92400E",
    accentColor: "#059669",
    /* smartwatch */
    productImg: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=640&h=420&fit=crop&q=80",
    description: "India's fastest-growing smartwatch brand. Stay connected.",
  },
  {
    id: 7,
    name: "Minimalist",
    logoText: "min",
    logoBg: "#0f172a",
    logoColor: "#e2e8f0",
    category: "Science-led Skincare",
    city: "Jaipur",
    followers: "820K",
    rating: 4.9,
    products: "95+ products",
    tag: "Rising Star 🌟",
    tagBg: "#FCE7F3",
    tagColor: "#831843",
    accentColor: "#475569",
    /* serum / skincare vials */
    productImg: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=640&h=420&fit=crop&q=80",
    description: "Clinically proven active ingredients. No marketing fluff.",
  },
  {
    id: 8,
    name: "Sugar Cosmetics",
    logoText: "SUGAR",
    logoBg: "#4a044e",
    logoColor: "#f0abfc",
    category: "Colour Cosmetics",
    city: "Mumbai",
    followers: "1.4M",
    rating: 4.5,
    products: "420+ products",
    tag: "Popular 💜",
    tagBg: "#FCE7F3",
    tagColor: "#831843",
    accentColor: "#a21caf",
    /* makeup / lipstick */
    productImg: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=640&h=420&fit=crop&q=80",
    description: "Fierce, fun & long-lasting Indian cosmetics.",
  },
];

export default function BrandDiscovery() {
  const [liked, setLiked] = useState<number[]>([]);

  return (
    <section id="brands" className="section-gap" style={{ background: "#F8FAFC" }}>
      <div className="container-wide">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{
            display: "flex", alignItems: "flex-end",
            justifyContent: "space-between", gap: 16,
            marginBottom: 36, flexWrap: "wrap",
          }}
        >
          <div>
            <span className="section-label" style={{ display: "block", marginBottom: 6 }}>
              Brand Discovery
            </span>
            <h2 className="section-title">
              Indian Brands We{" "}
              <span style={{ color: "#EAB308" }}>Love ❤️</span>
            </h2>
            <p style={{
              marginTop: 8, fontSize: 15, color: "#6B7280",
              fontFamily: "var(--font-body)", maxWidth: 360,
            }}>
              Verified brands, trusted by millions across India.
            </p>
          </div>
          <a
            href="#"
            className="btn btn-outline btn-sm"
            style={{ borderRadius: 10, gap: 6 }}
          >
            View all brands
            <ArrowRight style={{ width: 15, height: 15 }} />
          </a>
        </motion.div>

        {/* ── Brand Cards Grid ── */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: 20,
        }}>
          {brands.map((brand, i) => (
            <motion.div
              key={brand.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <div
                style={{
                  background: "#FFFFFF",
                  borderRadius: 20,
                  overflow: "hidden",
                  border: "1px solid #E5E7EB",
                  transition: "all 0.22s cubic-bezier(0.22,1,0.36,1)",
                  cursor: "pointer",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.boxShadow = "0 16px 48px rgba(0,0,0,0.11)";
                  e.currentTarget.style.borderColor = "rgba(250,204,21,0.4)";
                  e.currentTarget.style.transform = "translateY(-5px)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.borderColor = "#E5E7EB";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                {/* ── Product Photo ── */}
                <div style={{ position: "relative", height: 188, overflow: "hidden" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={brand.productImg}
                    alt={`${brand.name} products`}
                    style={{
                      width: "100%", height: "100%",
                      objectFit: "cover",
                      transition: "transform 0.4s ease",
                    }}
                    onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.06)")}
                    onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                  />

                  {/* Gradient overlay */}
                  <div style={{
                    position: "absolute", inset: 0,
                    background: "linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 55%)",
                  }} />

                  {/* Like button */}
                  <button
                    onClick={() => setLiked(p =>
                      p.includes(brand.id) ? p.filter(x => x !== brand.id) : [...p, brand.id]
                    )}
                    style={{
                      position: "absolute", top: 12, right: 12,
                      width: 32, height: 32, borderRadius: "50%",
                      background: "rgba(255,255,255,0.9)",
                      backdropFilter: "blur(4px)",
                      border: "none", cursor: "pointer",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      transition: "transform 0.15s",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                    }}
                    onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.15)")}
                    onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                  >
                    <Heart
                      style={{
                        width: 14, height: 14,
                        color: liked.includes(brand.id) ? "#EF4444" : "#6B7280",
                        fill: liked.includes(brand.id) ? "#EF4444" : "none",
                        transition: "all 0.15s",
                      }}
                    />
                  </button>

                  {/* Brand Logo Badge */}
                  <div style={{
                    position: "absolute", bottom: 12, left: 12,
                    display: "flex", alignItems: "center", gap: 8,
                  }}>
                    <div style={{
                      width: 40, height: 40, borderRadius: 12, flexShrink: 0,
                      background: brand.logoBg,
                      border: "2px solid rgba(255,255,255,0.25)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
                    }}>
                      <span style={{
                        fontFamily: "var(--font-heading)", fontWeight: 900,
                        fontSize: brand.logoText.length > 4 ? 8 : brand.logoText.length > 3 ? 10 : 13,
                        color: brand.logoColor, letterSpacing: "-0.02em",
                        lineHeight: 1, textAlign: "center",
                      }}>
                        {brand.logoText}
                      </span>
                    </div>
                    <div>
                      <div style={{
                        fontFamily: "var(--font-heading)", fontWeight: 800,
                        fontSize: 14, color: "#FFFFFF",
                        textShadow: "0 1px 4px rgba(0,0,0,0.5)",
                      }}>
                        {brand.name}
                      </div>
                      <div style={{
                        display: "flex", alignItems: "center", gap: 3, marginTop: 1,
                      }}>
                        <BadgeCheck style={{ width: 11, height: 11, color: "#60A5FA" }} />
                        <span style={{
                          fontFamily: "var(--font-body)", fontSize: 10,
                          color: "rgba(255,255,255,0.7)",
                        }}>
                          Verified Brand
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Tag badge */}
                  <div style={{
                    position: "absolute", top: 12, left: 12,
                    padding: "3px 10px", borderRadius: 100,
                    background: brand.tagBg,
                    fontFamily: "var(--font-body)", fontWeight: 700,
                    fontSize: 10, color: brand.tagColor,
                    boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
                  }}>
                    {brand.tag}
                  </div>
                </div>

                {/* ── Card Body ── */}
                <div style={{ padding: "14px 16px 16px" }}>

                  {/* Category + City */}
                  <div style={{
                    display: "flex", alignItems: "center",
                    justifyContent: "space-between", marginBottom: 8,
                  }}>
                    <span style={{
                      fontFamily: "var(--font-body)", fontWeight: 600,
                      fontSize: 11, color: "#475569",
                    }}>
                      {brand.category}
                    </span>
                    <span style={{
                      display: "flex", alignItems: "center", gap: 3,
                      fontFamily: "var(--font-body)", fontSize: 11, color: "#94A3B8",
                    }}>
                      <MapPin style={{ width: 10, height: 10 }} />
                      {brand.city}
                    </span>
                  </div>

                  {/* Description */}
                  <p style={{
                    fontFamily: "var(--font-body)", fontSize: 12,
                    color: "#6B7280", lineHeight: 1.5, marginBottom: 12,
                  }}>
                    {brand.description}
                  </p>

                  {/* Stats row */}
                  <div style={{
                    display: "flex", alignItems: "center",
                    gap: 16, marginBottom: 14,
                    padding: "10px 0",
                    borderTop: "1px solid #F1F5F9",
                    borderBottom: "1px solid #F1F5F9",
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                      <Star style={{ width: 13, height: 13, color: "#FACC15", fill: "#FACC15" }} />
                      <span style={{
                        fontFamily: "var(--font-heading)", fontWeight: 700,
                        fontSize: 13, color: "#0F172A",
                      }}>
                        {brand.rating}
                      </span>
                      <span style={{
                        fontFamily: "var(--font-body)", fontSize: 11, color: "#94A3B8",
                      }}>
                        rating
                      </span>
                    </div>
                    <div style={{ width: 1, height: 16, background: "#E2E8F0" }} />
                    <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                      <Users style={{ width: 12, height: 12, color: "#94A3B8" }} />
                      <span style={{
                        fontFamily: "var(--font-heading)", fontWeight: 700,
                        fontSize: 13, color: "#0F172A",
                      }}>
                        {brand.followers}
                      </span>
                      <span style={{
                        fontFamily: "var(--font-body)", fontSize: 11, color: "#94A3B8",
                      }}>
                        followers
                      </span>
                    </div>
                    <div style={{ marginLeft: "auto" }}>
                      <span style={{
                        fontFamily: "var(--font-body)", fontSize: 10, color: "#94A3B8",
                      }}>
                        {brand.products}
                      </span>
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div style={{ display: "flex", gap: 8 }}>
                    <button
                      className="btn btn-outline btn-sm"
                      style={{
                        flex: 1, borderRadius: 10, fontSize: 12,
                        borderColor: "#E2E8F0",
                      }}
                    >
                      Follow
                    </button>
                    <a
                      href="#"
                      className="btn btn-primary btn-sm"
                      style={{ flex: 2, borderRadius: 10, fontSize: 12, gap: 5 }}
                    >
                      <ShoppingBag style={{ width: 13, height: 13 }} />
                      Shop Now
                    </a>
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
          style={{
            textAlign: "center",
            marginTop: 40,
            padding: "32px 24px",
            borderRadius: 20,
            background: "linear-gradient(135deg, #FFFBEB 0%, #FEF9C3 100%)",
            border: "1px solid #FDE68A",
          }}
        >
          <p style={{
            fontFamily: "var(--font-heading)", fontWeight: 700,
            fontSize: 18, color: "#0F172A", marginBottom: 4,
          }}>
            Discover 12,000+ more Indian brands
          </p>
          <p style={{
            fontFamily: "var(--font-body)", fontSize: 14,
            color: "#6B7280", marginBottom: 20,
          }}>
            From D2C startups to legacy manufacturers — all in one place.
          </p>
          <a href="#" className="btn btn-primary btn-md" style={{ borderRadius: 12 }}>
            Explore All Brands
            <ArrowRight style={{ width: 16, height: 16 }} />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
