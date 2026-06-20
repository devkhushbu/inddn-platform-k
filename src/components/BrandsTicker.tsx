"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const brands = [
  { name: "boAt", emoji: "🎧", color: "#EFF6FF" },
  { name: "Mamaearth", emoji: "🌿", color: "#ECFDF5" },
  { name: "The Man Company", emoji: "✂️", color: "#F5F3FF" },
  { name: "Wakefit", emoji: "🛏️", color: "#FFFBEB" },
  { name: "Bombay Shaving", emoji: "💈", color: "#FFF1F2" },
  { name: "Patanjali", emoji: "🌾", color: "#ECFDF5" },
  { name: "Sugar Cosmetics", emoji: "💄", color: "#FDF2F8" },
  { name: "Havells", emoji: "⚡", color: "#FFFBEB" },
  { name: "Noise", emoji: "⌚", color: "#EFF6FF" },
  { name: "Minimalist", emoji: "🧴", color: "#F9FAFB" },
  { name: "The Souled Store", emoji: "👕", color: "#F5F3FF" },
  { name: "Bewakoof", emoji: "😎", color: "#FFF7ED" },
];

export default function BrandsTicker() {
  const doubled = [...brands, ...brands];

  return (
    <section
      className="py-8"
      style={{ background: "#FFFFFF", borderBottom: "1px solid #F3F4F6" }}
    >
      <div className="container-wide mb-5">
        <div className="flex items-center justify-between">
          <div>
            <span className="section-label block mb-1">Indian Brands We Love</span>
          </div>
          <motion.a
            href="#brands"
            className="flex items-center gap-1.5 text-xs font-semibold"
            style={{ color: "#374151", fontFamily: "var(--font-heading)" }}
            whileHover={{ x: 3 }}
          >
            View all brands
            <ArrowRight className="w-3.5 h-3.5" />
          </motion.a>
        </div>
      </div>

      {/* Ticker */}
      <div className="overflow-hidden">
        <div className="ticker-track flex gap-4">
          {doubled.map((brand, i) => (
            <div
              key={i}
              className="flex-shrink-0 flex items-center gap-2.5 px-5 py-3 rounded-2xl cursor-pointer transition-all duration-200 hover:shadow-md"
              style={{
                background: brand.color,
                border: "1px solid rgba(0,0,0,0.05)",
                minWidth: "160px",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(250,204,21,0.4)";
                e.currentTarget.style.transform = "scale(1.03)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(0,0,0,0.05)";
                e.currentTarget.style.transform = "scale(1)";
              }}
            >
              <span className="text-xl">{brand.emoji}</span>
              <span
                className="text-sm font-semibold whitespace-nowrap"
                style={{ color: "#111827", fontFamily: "var(--font-heading)" }}
              >
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
