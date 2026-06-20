"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { BadgeCheck, Globe, Package, Users, Star } from "lucide-react";

const stats = [
  { icon: Users, value: 25000, suffix: "+", label: "Verified Sellers", color: "#FACC15" },
  { icon: Package, value: 1500000, suffix: "+", label: "Orders Delivered", color: "#10B981" },
  { icon: Star, value: 98, suffix: "%", label: "Buyer Satisfaction", color: "#8B5CF6" },
  { icon: BadgeCheck, value: 100, suffix: "%", label: "Secure Payments", color: "#3B82F6" },
  { icon: Globe, value: 25, suffix: "+", label: "Countries Served", color: "#F97316" },
];

function CountUp({ end, suffix, color }: { end: number; suffix: string; color: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const steps = 50;
    const inc = end / steps;
    let cur = 0;
    const t = setInterval(() => {
      cur += inc;
      if (cur >= end) { setCount(end); clearInterval(t); }
      else setCount(Math.floor(cur));
    }, 40);
    return () => clearInterval(t);
  }, [inView, end]);

  const display = end >= 100000
    ? `${(count / 100000).toFixed(count >= 500000 ? 1 : 1)}L`
    : end >= 1000
    ? `${Math.floor(count / 1000)}K`
    : count;

  return (
    <div ref={ref} className="text-3xl font-bold" style={{ color, fontFamily: "var(--font-heading)" }}>
      {display}{suffix}
    </div>
  );
}

export default function WhyBuyIndian() {
  return (
    <section
      className="section-gap"
      style={{ background: "linear-gradient(160deg, #0a0f1c 0%, #0f172a 50%, #0a1020 100%)" }}
    >
      <div className="container-wide">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-16">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center p-6 rounded-2xl"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = `${stat.color}08`;
                  e.currentTarget.style.borderColor = `${stat.color}25`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                  style={{ background: `${stat.color}15` }}
                >
                  <Icon className="w-5 h-5" style={{ color: stat.color }} />
                </div>
                <CountUp end={stat.value} suffix={stat.suffix} color={stat.color} />
                <div
                  className="text-xs mt-1.5"
                  style={{ color: "rgba(255,255,255,0.45)", fontFamily: "var(--font-body)" }}
                >
                  {stat.label}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden p-10 text-center"
          style={{
            background: "linear-gradient(135deg, rgba(250,204,21,0.08) 0%, rgba(234,179,8,0.04) 100%)",
            border: "1px solid rgba(250,204,21,0.15)",
          }}
        >
          <span className="text-5xl block mb-4">🇮🇳</span>
          <h2
            className="text-3xl md:text-4xl font-bold text-white mb-3"
            style={{ fontFamily: "var(--font-heading)", letterSpacing: "-0.02em" }}
          >
            Discover India. Buy India.{" "}
            <span className="text-gradient-yellow">Grow India.</span>
          </h2>
          <p
            className="text-base mb-8 max-w-xl mx-auto"
            style={{ color: "rgba(255,255,255,0.5)", fontFamily: "var(--font-body)" }}
          >
            Join millions of buyers, sellers and manufacturers building a stronger Indian economy together.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              href="#brands"
              className="px-8 py-4 rounded-2xl font-bold text-base"
              style={{
                background: "linear-gradient(135deg, #FACC15, #EAB308)",
                color: "#050505",
                fontFamily: "var(--font-heading)",
              }}
              whileHover={{ scale: 1.04, boxShadow: "0 0 40px rgba(250,204,21,0.4)" }}
              whileTap={{ scale: 0.97 }}
            >
              Explore Indian Brands
            </motion.a>
            <motion.a
              href="#become-seller"
              className="px-8 py-4 rounded-2xl font-bold text-base"
              style={{
                background: "transparent",
                color: "rgba(255,255,255,0.8)",
                border: "1px solid rgba(255,255,255,0.15)",
                fontFamily: "var(--font-heading)",
              }}
              whileHover={{ borderColor: "rgba(250,204,21,0.4)", color: "#FACC15" }}
              whileTap={{ scale: 0.97 }}
            >
              Sell Your Brand
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
