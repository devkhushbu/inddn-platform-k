"use client";

import { motion } from "framer-motion";
import { Play, ArrowRight, Clock, Eye } from "lucide-react";

const stories = [
  {
    id: 1,
    title: "From a ₹50K Investment to a ₹500 Crore Brand",
    subtitle: "boAt Story",
    description:
      "How two college friends built India's most loved audio brand from their garage in Delhi, challenging global giants in just 5 years.",
    category: "Startup Journey",
    readTime: "8 min",
    views: "2.4M",
    emoji: "🎧",
    gradient: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 100%)",
    accentColor: "#3B82F6",
    isVideo: true,
    featured: true,
  },
  {
    id: 2,
    title: "Made in India, Loved Worldwide",
    subtitle: "Mamaearth Global",
    description:
      "A mother's quest for safe baby products turned into India's fastest unicorn. Now exporting to 25+ countries.",
    category: "D2C Success",
    readTime: "6 min",
    views: "1.8M",
    emoji: "🌿",
    gradient: "linear-gradient(135deg, #052e16 0%, #064e3b 100%)",
    accentColor: "#10B981",
    isVideo: false,
    featured: false,
  },
  {
    id: 3,
    title: "Small Town Artisan to Global Marketplace",
    subtitle: "Rajasthani Craft",
    description:
      "Ramesh Prajapat from Jaipur's old city now ships handcrafted blue pottery to 40+ countries through IndianBrand.in",
    category: "Artisan Success",
    readTime: "5 min",
    views: "980K",
    emoji: "🏺",
    gradient: "linear-gradient(135deg, #431407 0%, #7c2d12 100%)",
    accentColor: "#F97316",
    isVideo: true,
    featured: false,
  },
  {
    id: 4,
    title: "Women-Led MSME Breaks Export Records",
    subtitle: "SilkRoute India",
    description:
      "Priya Sharma bootstrapped a silk saree business from her home in Varanasi to ₹12 crore annual revenue.",
    category: "Women Entrepreneur",
    readTime: "7 min",
    views: "1.2M",
    emoji: "🥻",
    gradient: "linear-gradient(135deg, #2e1065 0%, #4c1d95 100%)",
    accentColor: "#8B5CF6",
    isVideo: false,
    featured: false,
  },
];

export default function SuccessStories() {
  const featured = stories[0];
  const rest = stories.slice(1);

  return (
    <section
      id="stories"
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
              className="inline-block text-xs font-semibold tracking-widest uppercase mb-3 px-3 py-1 rounded-full"
              style={{
                color: "#EAB308",
                background: "rgba(250,204,21,0.1)",
                fontFamily: "var(--font-body)",
              }}
            >
              Indian Success Stories
            </span>
            <h2
              className="text-4xl md:text-5xl font-bold leading-tight tracking-tight"
              style={{ color: "#050505", fontFamily: "var(--font-heading)" }}
            >
              Stories That{" "}
              <span className="text-gradient-yellow">Inspire India</span>
            </h2>
          </div>
          <motion.a
            href="#"
            className="flex items-center gap-2 font-semibold text-sm whitespace-nowrap"
            style={{ color: "#050505", fontFamily: "var(--font-heading)" }}
            whileHover={{ x: 4 }}
          >
            All Stories
            <ArrowRight className="w-4 h-4" />
          </motion.a>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-6">
          {/* Featured Story */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3 group cursor-pointer"
          >
            <motion.div
              className="relative rounded-3xl overflow-hidden"
              whileHover={{ scale: 1.01 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              style={{
                background: featured.gradient,
                minHeight: "480px",
              }}
            >
              {/* Content */}
              <div className="absolute inset-0 p-10 flex flex-col justify-between">
                {/* Top */}
                <div className="flex items-start justify-between">
                  <span
                    className="text-xs font-semibold px-3 py-1.5 rounded-full"
                    style={{
                      background: `${featured.accentColor}20`,
                      color: featured.accentColor,
                      fontFamily: "var(--font-body)",
                      border: `1px solid ${featured.accentColor}40`,
                    }}
                  >
                    {featured.category}
                  </span>
                  {featured.isVideo && (
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 group-hover:scale-110"
                      style={{
                        background: "rgba(255,255,255,0.15)",
                        backdropFilter: "blur(10px)",
                        border: "1px solid rgba(255,255,255,0.2)",
                      }}
                    >
                      <Play className="w-5 h-5 text-white ml-0.5" />
                    </div>
                  )}
                </div>

                {/* Emoji */}
                <div className="text-7xl my-6">{featured.emoji}</div>

                {/* Bottom Content */}
                <div>
                  <p
                    className="text-xs font-semibold mb-2"
                    style={{ color: featured.accentColor, fontFamily: "var(--font-body)" }}
                  >
                    {featured.subtitle}
                  </p>
                  <h3
                    className="text-2xl font-bold text-white mb-3 leading-snug"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {featured.title}
                  </h3>
                  <p
                    className="text-sm mb-6 leading-relaxed"
                    style={{ color: "rgba(255,255,255,0.55)", fontFamily: "var(--font-body)" }}
                  >
                    {featured.description}
                  </p>
                  <div className="flex items-center gap-5">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" style={{ color: "rgba(255,255,255,0.4)" }} />
                      <span
                        className="text-xs"
                        style={{ color: "rgba(255,255,255,0.4)", fontFamily: "var(--font-body)" }}
                      >
                        {featured.readTime} read
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Eye className="w-3.5 h-3.5" style={{ color: "rgba(255,255,255,0.4)" }} />
                      <span
                        className="text-xs"
                        style={{ color: "rgba(255,255,255,0.4)", fontFamily: "var(--font-body)" }}
                      >
                        {featured.views} views
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Gradient Overlay */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  background: `radial-gradient(ellipse at bottom left, ${featured.accentColor}15, transparent 70%)`,
                }}
              />
            </motion.div>
          </motion.div>

          {/* Side Stories */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            {rest.map((story, i) => (
              <motion.div
                key={story.id}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group cursor-pointer flex-1"
              >
                <motion.div
                  className="relative rounded-2xl overflow-hidden h-full"
                  style={{
                    background: story.gradient,
                    minHeight: "140px",
                  }}
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <div className="p-6 flex gap-4 h-full">
                    <span className="text-3xl flex-shrink-0">{story.emoji}</span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <span
                          className="text-xs font-semibold"
                          style={{ color: story.accentColor, fontFamily: "var(--font-body)" }}
                        >
                          {story.category}
                        </span>
                        {story.isVideo && (
                          <div
                            className="w-7 h-7 rounded-full flex items-center justify-center"
                            style={{ background: "rgba(255,255,255,0.12)" }}
                          >
                            <Play className="w-3 h-3 text-white ml-0.5" />
                          </div>
                        )}
                      </div>
                      <h3
                        className="font-bold text-white text-sm mb-1.5 leading-snug"
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        {story.title}
                      </h3>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" style={{ color: "rgba(255,255,255,0.35)" }} />
                          <span
                            className="text-xs"
                            style={{ color: "rgba(255,255,255,0.35)", fontFamily: "var(--font-body)" }}
                          >
                            {story.readTime}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye className="w-3 h-3" style={{ color: "rgba(255,255,255,0.35)" }} />
                          <span
                            className="text-xs"
                            style={{ color: "rgba(255,255,255,0.35)", fontFamily: "var(--font-body)" }}
                          >
                            {story.views}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
