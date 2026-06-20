"use client";

import { motion } from "framer-motion";
import { ArrowRight, Grid3X3 } from "lucide-react";

const collections = [
  {
    id: 1,
    title: "Handmade India",
    subtitle: "Artisan Crafts",
    count: "12,400+ Products",
    emoji: "🏺",
    gradient: "linear-gradient(135deg, #431407 0%, #9a3412 100%)",
    accent: "#F97316",
    size: "large",
  },
  {
    id: 2,
    title: "Indian Fashion",
    subtitle: "Ethnic & Contemporary",
    count: "89,000+ Products",
    emoji: "🥻",
    gradient: "linear-gradient(135deg, #2e1065 0%, #6d28d9 100%)",
    accent: "#A78BFA",
    size: "medium",
  },
  {
    id: 3,
    title: "Ayurveda & Wellness",
    subtitle: "Ancient Indian Wisdom",
    count: "24,000+ Products",
    emoji: "🌿",
    gradient: "linear-gradient(135deg, #052e16 0%, #15803d 100%)",
    accent: "#4ADE80",
    size: "medium",
  },
  {
    id: 4,
    title: "Homegrown Brands",
    subtitle: "Born in India",
    count: "10,000+ Brands",
    emoji: "🇮🇳",
    gradient: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 100%)",
    accent: "#60A5FA",
    size: "medium",
  },
  {
    id: 5,
    title: "Startup Picks",
    subtitle: "Curated by Founders",
    count: "3,200+ Products",
    emoji: "🚀",
    gradient: "linear-gradient(135deg, #1a1a1a 0%, #404040 100%)",
    accent: "#FACC15",
    size: "medium",
  },
  {
    id: 6,
    title: "Women Entrepreneurs",
    subtitle: "Brands by Women",
    count: "5,600+ Brands",
    emoji: "💪",
    gradient: "linear-gradient(135deg, #4c0519 0%, #be185d 100%)",
    accent: "#F9A8D4",
    size: "large",
  },
];

export default function Collections() {
  return (
    <section
      id="collections"
      className="section-padding"
      style={{ background: "#F8FAFC" }}
    >
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <span
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest uppercase mb-3 px-3 py-1 rounded-full"
              style={{
                color: "#EAB308",
                background: "rgba(250,204,21,0.1)",
                fontFamily: "var(--font-body)",
              }}
            >
              <Grid3X3 className="w-3 h-3" />
              Curated Collections
            </span>
            <h2
              className="text-4xl md:text-5xl font-bold leading-tight tracking-tight"
              style={{ color: "#050505", fontFamily: "var(--font-heading)" }}
            >
              Made In India{" "}
              <span className="text-gradient-yellow">Collections</span>
            </h2>
            <p
              className="text-base mt-3 max-w-lg"
              style={{ color: "#6B7280", fontFamily: "var(--font-body)" }}
            >
              Thoughtfully curated collections celebrating India&apos;s diverse
              crafts, culture, and innovation.
            </p>
          </div>
          <motion.a
            href="#"
            className="flex items-center gap-2 font-semibold text-sm whitespace-nowrap"
            style={{ color: "#050505", fontFamily: "var(--font-heading)" }}
            whileHover={{ x: 4 }}
          >
            All Collections
            <ArrowRight className="w-4 h-4" />
          </motion.a>
        </motion.div>

        {/* Collections Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {/* Large Featured — col span 2 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="col-span-2 row-span-1 group cursor-pointer"
          >
            <motion.div
              className="relative rounded-3xl overflow-hidden"
              style={{ background: collections[0].gradient, minHeight: "240px" }}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div className="absolute inset-0 p-8 flex flex-col justify-between">
                <span className="text-5xl">{collections[0].emoji}</span>
                <div>
                  <h3
                    className="text-2xl font-bold text-white mb-1"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {collections[0].title}
                  </h3>
                  <p
                    className="text-sm mb-2"
                    style={{ color: "rgba(255,255,255,0.5)", fontFamily: "var(--font-body)" }}
                  >
                    {collections[0].subtitle}
                  </p>
                  <span
                    className="text-xs font-semibold"
                    style={{ color: collections[0].accent, fontFamily: "var(--font-body)" }}
                  >
                    {collections[0].count}
                  </span>
                </div>
              </div>
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `radial-gradient(ellipse at bottom right, ${collections[0].accent}20, transparent 70%)`,
                }}
              />
            </motion.div>
          </motion.div>

          {/* Regular Cards */}
          {collections.slice(1, 5).map((col, i) => (
            <motion.div
              key={col.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group cursor-pointer"
            >
              <motion.div
                className="relative rounded-2xl overflow-hidden"
                style={{ background: col.gradient, minHeight: "180px" }}
                whileHover={{ scale: 1.04 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <div className="absolute inset-0 p-6 flex flex-col justify-between">
                  <span className="text-3xl">{col.emoji}</span>
                  <div>
                    <h3
                      className="font-bold text-white text-sm mb-0.5"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {col.title}
                    </h3>
                    <p
                      className="text-xs"
                      style={{ color: "rgba(255,255,255,0.45)", fontFamily: "var(--font-body)" }}
                    >
                      {col.count}
                    </p>
                  </div>
                </div>
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(ellipse at bottom, ${col.accent}15, transparent 70%)`,
                  }}
                />
              </motion.div>
            </motion.div>
          ))}

          {/* Second Large — col span 2 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="col-span-2 group cursor-pointer"
          >
            <motion.div
              className="relative rounded-3xl overflow-hidden"
              style={{ background: collections[5].gradient, minHeight: "180px" }}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div className="absolute inset-0 p-8 flex flex-col justify-between">
                <span className="text-5xl">{collections[5].emoji}</span>
                <div className="flex items-end justify-between">
                  <div>
                    <h3
                      className="text-2xl font-bold text-white mb-1"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {collections[5].title}
                    </h3>
                    <p
                      className="text-sm"
                      style={{ color: "rgba(255,255,255,0.5)", fontFamily: "var(--font-body)" }}
                    >
                      {collections[5].subtitle} · {collections[5].count}
                    </p>
                  </div>
                  <motion.div
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm"
                    style={{
                      background: collections[5].accent,
                      color: "#050505",
                      fontFamily: "var(--font-heading)",
                    }}
                    whileHover={{ scale: 1.05 }}
                  >
                    Explore
                    <ArrowRight className="w-4 h-4" />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
