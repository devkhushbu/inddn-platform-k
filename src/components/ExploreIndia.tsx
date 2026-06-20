"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowRight, MapPin, TrendingUp } from "lucide-react";

const states = [
  {
    id: "delhi",
    name: "Delhi NCR",
    brands: 2640,
    products: 110000,
    specialty: "Fashion, Electronics, Startups",
    emoji: "🏛️",
    gradient: "linear-gradient(135deg, #1e3a5f 0%, #1d4ed8 100%)",
    accent: "#60A5FA",
  },
  {
    id: "maharashtra",
    name: "Maharashtra",
    brands: 2180,
    products: 89000,
    specialty: "Fashion, Tech, Finance",
    emoji: "🏙️",
    gradient: "linear-gradient(135deg, #292524 0%, #57534e 100%)",
    accent: "#D4A574",
  },
  {
    id: "karnataka",
    name: "Karnataka",
    brands: 1830,
    products: 71000,
    specialty: "IT, Silk, Aerospace",
    emoji: "💻",
    gradient: "linear-gradient(135deg, #14532d 0%, #16a34a 100%)",
    accent: "#4ADE80",
  },
  {
    id: "tamilnadu",
    name: "Tamil Nadu",
    brands: 1560,
    products: 62000,
    specialty: "Auto Parts, Silk, IT",
    emoji: "🥻",
    gradient: "linear-gradient(135deg, #7c2d12 0%, #ea580c 100%)",
    accent: "#FD8C4A",
  },
  {
    id: "uttarpradesh",
    name: "Uttar Pradesh",
    brands: 1420,
    products: 57000,
    specialty: "Leather, Chikan, Brassware",
    emoji: "🕌",
    gradient: "linear-gradient(135deg, #78350f 0%, #d97706 100%)",
    accent: "#FCD34D",
  },
  {
    id: "gujarat",
    name: "Gujarat",
    brands: 1240,
    products: 45000,
    specialty: "Textiles, Diamonds, Handicrafts",
    emoji: "💎",
    gradient: "linear-gradient(135deg, #4c1d95 0%, #7c3aed 100%)",
    accent: "#C4B5FD",
  },
  {
    id: "rajasthan",
    name: "Rajasthan",
    brands: 1090,
    products: 41000,
    specialty: "Gems, Handicrafts, Textiles",
    emoji: "🏰",
    gradient: "linear-gradient(135deg, #831843 0%, #db2777 100%)",
    accent: "#F9A8D4",
  },
  {
    id: "westbengal",
    name: "West Bengal",
    brands: 980,
    products: 38000,
    specialty: "Jute, Handicrafts, Fashion",
    emoji: "🎨",
    gradient: "linear-gradient(135deg, #164e63 0%, #0891b2 100%)",
    accent: "#67E8F9",
  },
  {
    id: "kerala",
    name: "Kerala",
    brands: 740,
    products: 31000,
    specialty: "Spices, Ayurveda, Seafood",
    emoji: "🌴",
    gradient: "linear-gradient(135deg, #064e3b 0%, #059669 100%)",
    accent: "#6EE7B7",
  },
  {
    id: "punjab",
    name: "Punjab",
    brands: 820,
    products: 28000,
    specialty: "Agriculture, Food, Apparel",
    emoji: "🌾",
    gradient: "linear-gradient(135deg, #1a2e05 0%, #4d7c0f 100%)",
    accent: "#A3E635",
  },
];

export default function ExploreIndia() {
  const [activeId, setActiveId] = useState("maharashtra");
  const selected = states.find((s) => s.id === activeId)!;

  return (
    <section
      id="explore"
      className="section-padding overflow-hidden relative"
      style={{
        background: "linear-gradient(160deg, #0a0f1c 0%, #0f172a 50%, #0a1020 100%)",
      }}
    >
      {/* Decorative background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 40% at 50% 0%, rgba(250,204,21,0.05) 0%, transparent 70%)",
        }}
      />

      <div className="container-wide relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span
            className="inline-block text-xs font-semibold tracking-widest uppercase mb-3 px-4 py-1.5 rounded-full"
            style={{
              color: "#FACC15",
              background: "rgba(250,204,21,0.08)",
              border: "1px solid rgba(250,204,21,0.2)",
              fontFamily: "var(--font-body)",
            }}
          >
            Explore By State
          </span>
          <h2
            className="font-bold leading-tight tracking-tight text-white mt-2"
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(28px, 4vw, 44px)",
              letterSpacing: "-0.02em",
            }}
          >
            Discover Brands Across{" "}
            <span className="text-gradient-yellow">Incredible India</span>
          </h2>
          <p
            className="text-sm mt-3 max-w-lg mx-auto"
            style={{ color: "rgba(255,255,255,0.4)", fontFamily: "var(--font-body)" }}
          >
            Every state has its own story. Explore brands, artisans and manufacturers from across the country.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* State Mosaic Grid */}
          <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-5 gap-3">
            {states.map((state, i) => (
              <motion.button
                key={state.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setActiveId(state.id)}
                className="group relative rounded-2xl overflow-hidden text-left cursor-pointer"
                style={{ minHeight: "120px" }}
                whileHover={{ scale: 1.04, zIndex: 10 }}
              >
                {/* Card gradient bg */}
                <div
                  className="absolute inset-0 transition-all duration-300"
                  style={{ background: state.gradient }}
                />

                {/* Active/hover overlay */}
                <div
                  className="absolute inset-0 transition-all duration-300"
                  style={{
                    border: activeId === state.id
                      ? `2px solid ${state.accent}`
                      : "2px solid transparent",
                    borderRadius: "inherit",
                    boxShadow: activeId === state.id
                      ? `0 0 24px ${state.accent}40, inset 0 0 16px ${state.accent}10`
                      : "none",
                  }}
                />

                <div className="relative z-10 p-4 flex flex-col justify-between h-full">
                  <span className="text-2xl">{state.emoji}</span>
                  <div>
                    <div
                      className="font-bold text-xs text-white leading-tight"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {state.name}
                    </div>
                    <div
                      className="text-xs mt-0.5 font-semibold"
                      style={{ color: state.accent, fontFamily: "var(--font-body)" }}
                    >
                      {state.brands.toLocaleString()}+ brands
                    </div>
                  </div>
                </div>
              </motion.button>
            ))}

            {/* More states placeholder */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="relative rounded-2xl overflow-hidden flex flex-col items-center justify-center cursor-pointer group"
              style={{
                minHeight: "120px",
                background: "rgba(255,255,255,0.03)",
                border: "1px dashed rgba(250,204,21,0.2)",
              }}
            >
              <span
                className="text-2xl font-bold mb-1"
                style={{ color: "rgba(250,204,21,0.6)", fontFamily: "var(--font-heading)" }}
              >
                +18
              </span>
              <span
                className="text-[10px] font-semibold text-center"
                style={{ color: "rgba(255,255,255,0.3)", fontFamily: "var(--font-body)" }}
              >
                More States
              </span>
            </motion.div>
          </div>

          {/* Selected State Detail Panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-4"
          >
            {/* Detail Card */}
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="rounded-2xl overflow-hidden relative"
              style={{ background: selected.gradient, minHeight: "200px" }}
            >
              {/* Glow */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: `radial-gradient(ellipse at bottom right, ${selected.accent}25 0%, transparent 70%)`,
                }}
              />
              <div className="relative z-10 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-4xl">{selected.emoji}</span>
                  <div>
                    <div
                      className="font-bold text-white text-lg"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {selected.name}
                    </div>
                    <div
                      className="text-xs"
                      style={{ color: selected.accent, fontFamily: "var(--font-body)" }}
                    >
                      {selected.specialty}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-5">
                  <div
                    className="rounded-xl p-3"
                    style={{ background: "rgba(0,0,0,0.25)" }}
                  >
                    <div
                      className="text-xl font-bold"
                      style={{ color: selected.accent, fontFamily: "var(--font-heading)" }}
                    >
                      {selected.brands.toLocaleString()}+
                    </div>
                    <div
                      className="text-xs mt-0.5"
                      style={{ color: "rgba(255,255,255,0.5)", fontFamily: "var(--font-body)" }}
                    >
                      Registered Brands
                    </div>
                  </div>
                  <div
                    className="rounded-xl p-3"
                    style={{ background: "rgba(0,0,0,0.25)" }}
                  >
                    <div
                      className="text-xl font-bold"
                      style={{ color: "#FACC15", fontFamily: "var(--font-heading)" }}
                    >
                      {(selected.products / 1000).toFixed(0)}K+
                    </div>
                    <div
                      className="text-xs mt-0.5"
                      style={{ color: "rgba(255,255,255,0.5)", fontFamily: "var(--font-body)" }}
                    >
                      Products Listed
                    </div>
                  </div>
                </div>

                <motion.a
                  href="#"
                  className="flex items-center gap-2 text-sm font-bold"
                  style={{ color: selected.accent, fontFamily: "var(--font-heading)" }}
                  whileHover={{ x: 4 }}
                >
                  Explore {selected.name} Brands
                  <ArrowRight className="w-4 h-4" />
                </motion.a>
              </div>
            </motion.div>

            {/* Quick list */}
            <div className="space-y-2">
              {states.slice(0, 5).map((state) => (
                <motion.button
                  key={state.id}
                  onClick={() => setActiveId(state.id)}
                  className="w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-200"
                  style={{
                    background: activeId === state.id
                      ? "rgba(250,204,21,0.08)"
                      : "rgba(255,255,255,0.03)",
                    border: activeId === state.id
                      ? "1px solid rgba(250,204,21,0.25)"
                      : "1px solid rgba(255,255,255,0.05)",
                  }}
                  whileHover={{ x: 2 }}
                >
                  <span className="text-lg">{state.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div
                      className="font-semibold text-xs truncate"
                      style={{
                        color: activeId === state.id ? "#FACC15" : "rgba(255,255,255,0.8)",
                        fontFamily: "var(--font-heading)",
                      }}
                    >
                      {state.name}
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" style={{ color: state.accent }} />
                    <span
                      className="text-[10px] font-bold"
                      style={{ color: state.accent, fontFamily: "var(--font-body)" }}
                    >
                      {state.brands.toLocaleString()}
                    </span>
                  </div>
                </motion.button>
              ))}
            </div>

            <motion.a
              href="#"
              className="flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm"
              style={{
                background: "rgba(250,204,21,0.08)",
                color: "#FACC15",
                border: "1px solid rgba(250,204,21,0.2)",
                fontFamily: "var(--font-heading)",
              }}
              whileHover={{ background: "rgba(250,204,21,0.14)" }}
            >
              <MapPin className="w-4 h-4" />
              View All States
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
