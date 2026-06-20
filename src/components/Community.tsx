"use client";

import { motion } from "framer-motion";
import { Star, ArrowRight } from "lucide-react";

const reviews = [
  {
    name: "Ravi Sharma",
    role: "Verified Buyer",
    emoji: "👨",
    rating: 5,
    text: "Excellent quality, competitive prices and fast delivery. Best platform to connect with genuine manufacturers.",
    tag: "Buyer",
    bg: "#EFF6FF",
    tagColor: "#3B82F6",
    tagBg: "#DBEAFE",
  },
  {
    name: "Neha Singh",
    role: "D2C Founder",
    emoji: "👩",
    rating: 5,
    text: "Best platform to connect with manufacturers. Got 50+ wholesale buyers in 3 months. Highly recommend to every Indian brand.",
    tag: "Seller",
    bg: "#ECFDF5",
    tagColor: "#10B981",
    tagBg: "#D1FAE5",
  },
  {
    name: "Pooja Mehta",
    role: "Verified Buyer",
    emoji: "👩‍💼",
    rating: 5,
    text: "Huge variety of products from verified Indian brands. I love supporting Made-in-India and this platform makes it so easy.",
    tag: "Buyer",
    bg: "#FDF2F8",
    tagColor: "#EC4899",
    tagBg: "#FCE7F3",
  },
  {
    name: "Amit Patel",
    role: "Manufacturer",
    emoji: "👨‍🏭",
    rating: 5,
    text: "Connected with 200+ export buyers through IndianBrand.in. Our factory production doubled in 6 months.",
    tag: "Manufacturer",
    bg: "#FFFBEB",
    tagColor: "#EAB308",
    tagBg: "#FEF9C3",
  },
  {
    name: "Kavya Reddy",
    role: "Artisan Seller",
    emoji: "👩‍🎨",
    rating: 5,
    text: "My handcrafted jewelry now ships globally. 3 export orders last month! This platform changed my life completely.",
    tag: "Artisan",
    bg: "#F5F3FF",
    tagColor: "#8B5CF6",
    tagBg: "#EDE9FE",
  },
  {
    name: "Suresh Kumar",
    role: "Wholesale Buyer",
    emoji: "🧑‍💼",
    rating: 5,
    text: "Finding verified Indian manufacturers used to take weeks. Now it takes hours. The platform is world-class.",
    tag: "Buyer",
    bg: "#FFF7ED",
    tagColor: "#F97316",
    tagBg: "#FFEDD5",
  },
];

export default function Community() {
  return (
    <section className="section-gap" style={{ background: "#FFFFFF" }}>
      <div className="container-wide">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8"
        >
          <div>
            <span className="section-label block mb-1">Community Love</span>
            <h2 className="section-title">
              What Our{" "}
              <span style={{ color: "#EAB308" }}>Buyers Say</span>
            </h2>
            <div className="flex items-center gap-2 mt-2">
              <div className="flex">
                {[1,2,3,4,5].map((s) => (
                  <Star key={s} className="w-4 h-4 star-filled" />
                ))}
              </div>
              <span
                className="text-sm font-semibold"
                style={{ color: "#374151", fontFamily: "var(--font-body)" }}
              >
                4.8/5
              </span>
              <span
                className="text-sm"
                style={{ color: "#9CA3AF", fontFamily: "var(--font-body)" }}
              >
                from 50,000+ reviews
              </span>
            </div>
          </div>
          <motion.a
            href="#"
            className="flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap"
            style={{ color: "#374151", fontFamily: "var(--font-heading)" }}
            whileHover={{ x: 3 }}
          >
            View All Reviews
            <ArrowRight className="w-4 h-4" />
          </motion.a>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="p-5 rounded-2xl cursor-pointer transition-all duration-200"
              style={{
                background: "#FFFFFF",
                border: "1px solid #E5E7EB",
              }}
              whileHover={{
                y: -3,
                boxShadow: "0 8px 24px rgba(0,0,0,0.07)",
                borderColor: "rgba(250,204,21,0.3)",
              }}
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: review.rating }).map((_, si) => (
                  <Star key={si} className="w-3.5 h-3.5 star-filled" />
                ))}
              </div>

              {/* Text */}
              <p
                className="text-sm leading-relaxed mb-4"
                style={{ color: "#374151", fontFamily: "var(--font-body)" }}
              >
                &ldquo;{review.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-lg flex-shrink-0"
                  style={{ background: review.bg }}
                >
                  {review.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <div
                    className="text-sm font-semibold truncate"
                    style={{ color: "#111827", fontFamily: "var(--font-heading)" }}
                  >
                    {review.name}
                  </div>
                  <div
                    className="text-xs"
                    style={{ color: "#9CA3AF", fontFamily: "var(--font-body)" }}
                  >
                    {review.role}
                  </div>
                </div>
                <span
                  className="text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0"
                  style={{
                    background: review.tagBg,
                    color: review.tagColor,
                    fontFamily: "var(--font-body)",
                  }}
                >
                  {review.tag}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
