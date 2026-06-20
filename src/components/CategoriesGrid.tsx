"use client";

import { motion } from "framer-motion";
import { ArrowRight, Flame, Factory, Zap, Package, Star, type LucideIcon } from "lucide-react";

type IntentItem =
  | { Icon: LucideIcon; label: string; sub: string; color: string; border: string; iconColor: string; isEmoji?: never; labelText?: never }
  | { isEmoji: true; label: string; labelText: string; sub: string; color: string; border: string; iconColor: string; Icon?: never };

/* ── Categories with real Unsplash product photos ── */
const categories = [
  {
    name: "Fashion & Apparel",
    count: "89K+ products",
    img: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=400&fit=crop&q=80",
    accent: "#EC4899",
  },
  {
    name: "Home & Kitchen",
    count: "124K+ products",
    img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop&q=80",
    accent: "#F59E0B",
  },
  {
    name: "Electronics",
    count: "45K+ products",
    img: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=400&h=400&fit=crop&q=80",
    accent: "#3B82F6",
  },
  {
    name: "Beauty & Personal Care",
    count: "67K+ products",
    img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop&q=80",
    accent: "#A855F7",
  },
  {
    name: "Furniture",
    count: "28K+ products",
    img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&q=80",
    accent: "#10B981",
  },
  {
    name: "Industrial Supplies",
    count: "110K+ products",
    img: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&h=400&fit=crop&q=80",
    accent: "#64748B",
  },
  {
    name: "Automotive",
    count: "32K+ products",
    img: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&h=400&fit=crop&q=80",
    accent: "#EF4444",
  },
  {
    name: "Sports & Fitness",
    count: "19K+ products",
    img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=400&fit=crop&q=80",
    accent: "#22C55E",
  },
];

/* ── Shop by intent chips ── */
const shopByIntent: IntentItem[] = [
  { Icon: Flame,   label: "Trending Now",           sub: "Most Popular",    color: "#FFF7ED", border: "#FED7AA", iconColor: "#F97316" },
  { Icon: Factory, label: "Buy from Manufacturers", sub: "Best Prices",     color: "#ECFDF5", border: "#A7F3D0", iconColor: "#10B981" },
  { Icon: Zap,     label: "Fast Delivery",          sub: "Express Shipping",color: "#EFF6FF", border: "#BFDBFE", iconColor: "#3B82F6" },
  { Icon: Package, label: "Best Wholesale",         sub: "Bulk Deals",      color: "#F5F3FF", border: "#DDD6FE", iconColor: "#8B5CF6" },
  { isEmoji: true, label: "🇮🇳", labelText: "Made in India", sub: "Local Products", color: "#FFFBEB", border: "#FDE68A", iconColor: "#D97706" },
  { Icon: Star,    label: "Top Rated",              sub: "4★ & Above",     color: "#FDF2F8", border: "#FBCFE8", iconColor: "#EC4899" },
];

export default function CategoriesGrid() {
  return (
    <section className="section-gap-sm" style={{ background: "#FFFFFF" }}>
      <div className="container-wide">

        {/* ── Header ── */}
        <div style={{
          display: "flex", alignItems: "flex-end",
          justifyContent: "space-between",
          marginBottom: 24,
        }}>
          <div>
            <span className="section-label" style={{ display: "block", marginBottom: 5 }}>
              Browse by Category
            </span>
            <h2 className="section-title">Trending Categories</h2>
          </div>
          <a
            href="#"
            style={{
              display: "flex", alignItems: "center", gap: 5,
              fontFamily: "var(--font-heading)", fontWeight: 600,
              fontSize: 13, color: "#374151", textDecoration: "none",
            }}
            onMouseEnter={e => (e.currentTarget.style.color = "#EAB308")}
            onMouseLeave={e => (e.currentTarget.style.color = "#374151")}
          >
            View all categories
            <ArrowRight style={{ width: 15, height: 15 }} />
          </a>
        </div>

        {/* ── Category Cards — real product photos ── */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(8, 1fr)",
          gap: 10,
        }}>
          {categories.map((cat, i) => (
            <motion.a
              key={cat.name}
              href="#"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              style={{
                display: "block", borderRadius: 16, overflow: "hidden",
                position: "relative", aspectRatio: "1 / 1.15",
                textDecoration: "none", cursor: "pointer",
                boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                transition: "transform 0.2s ease, box-shadow 0.2s ease",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-5px) scale(1.02)";
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 12px 32px rgba(0,0,0,0.18)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0) scale(1)";
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 2px 8px rgba(0,0,0,0.08)";
              }}
            >
              {/* Product photo */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={cat.img}
                alt={cat.name}
                style={{
                  position: "absolute", inset: 0,
                  width: "100%", height: "100%",
                  objectFit: "cover",
                  transition: "transform 0.4s ease",
                }}
              />

              {/* Gradient overlay — dark at bottom */}
              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(to bottom, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.18) 40%, rgba(0,0,0,0.75) 100%)",
              }} />

              {/* Accent top-left dot */}
              <div style={{
                position: "absolute", top: 8, left: 8,
                width: 8, height: 8, borderRadius: "50%",
                background: cat.accent,
                boxShadow: `0 0 8px ${cat.accent}`,
              }} />

              {/* Text at bottom */}
              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0,
                padding: "10px 10px 11px",
              }}>
                <div style={{
                  fontFamily: "var(--font-heading)", fontWeight: 700,
                  fontSize: 11, color: "#FFFFFF",
                  lineHeight: 1.25, marginBottom: 2,
                  textShadow: "0 1px 4px rgba(0,0,0,0.5)",
                }}>
                  {cat.name}
                </div>
                <div style={{
                  fontFamily: "var(--font-body)", fontSize: 9,
                  color: "rgba(255,255,255,0.65)",
                }}>
                  {cat.count}
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* ── Shop by Intent ── */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(6, 1fr)",
          gap: 10,
          marginTop: 12,
        }}>
          {shopByIntent.map((item, i) => (
            <motion.a
              key={i}
              href="#"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              style={{
                display: "flex", alignItems: "center", gap: 10,
                padding: "10px 14px", borderRadius: 12,
                background: item.color,
                border: `1px solid ${item.border}`,
                textDecoration: "none", cursor: "pointer",
                transition: "all 0.15s ease",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-2px)";
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 6px 18px rgba(0,0,0,0.08)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = "none";
              }}
            >
              {/* Icon or emoji */}
              <div style={{
                width: 32, height: 32, borderRadius: 9, flexShrink: 0,
                background: "rgba(255,255,255,0.7)",
                border: `1px solid ${item.border}`,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                {item.isEmoji ? (
                  <span style={{ fontSize: 16 }}>{item.label}</span>
                ) : (
                  <item.Icon style={{ width: 15, height: 15, color: item.iconColor }} />
                )}
              </div>

              <div style={{ minWidth: 0 }}>
                <div style={{
                  fontFamily: "var(--font-heading)", fontWeight: 700,
                  fontSize: 11, color: "#1F2937",
                  whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                }}>
                  {item.isEmoji ? item.labelText : item.label}
                </div>
                <div style={{
                  fontFamily: "var(--font-body)", fontSize: 9.5,
                  color: "#9CA3AF", marginTop: 1,
                }}>
                  {item.sub}
                </div>
              </div>
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
}
