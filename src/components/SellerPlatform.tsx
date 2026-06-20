"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, BarChart3, Target, Package, TrendingUp, Award, Megaphone } from "lucide-react";

const features = [
  { icon: Award, title: "Verified Seller Badge", desc: "Build trust with buyers instantly", color: "#FACC15" },
  { icon: BarChart3, title: "Analytics Dashboard", desc: "Sales, visitor & conversion insights", color: "#10B981" },
  { icon: Megaphone, title: "Marketing Tools", desc: "Reach millions of targeted buyers", color: "#3B82F6" },
  { icon: Target, title: "Lead Generation", desc: "Wholesale & export buyer connections", color: "#8B5CF6" },
  { icon: Package, title: "Bulk Order System", desc: "Handle B2B orders with ease", color: "#F97316" },
  { icon: TrendingUp, title: "Brand Growth Engine", desc: "Scale your brand nationally", color: "#EC4899" },
];

export default function SellerPlatform() {
  return (
    <section
      id="become-seller"
      className="section-gap"
      style={{ background: "#F8FAFC" }}
    >
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-label block mb-2">For Sellers & Brands</span>
            <h2
              className="text-3xl md:text-4xl font-bold leading-tight tracking-tight mb-4"
              style={{ color: "#111827", fontFamily: "var(--font-heading)", letterSpacing: "-0.02em" }}
            >
              Grow Your Brand{" "}
              <span className="text-gradient-yellow">Across India</span>
            </h2>
            <p
              className="text-base mb-8 leading-relaxed"
              style={{ color: "#6B7280", fontFamily: "var(--font-body)" }}
            >
              Everything you need to build, scale and export your Indian brand — from a powerful dashboard to marketing tools that work.
            </p>

            <div className="grid grid-cols-2 gap-3 mb-8">
              {features.map((f, i) => {
                const Icon = f.icon;
                return (
                  <motion.div
                    key={f.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07 }}
                    className="flex items-start gap-3 p-4 rounded-2xl cursor-pointer transition-all duration-200"
                    style={{ background: "#FFFFFF", border: "1px solid #E5E7EB" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = `${f.color}40`;
                      e.currentTarget.style.boxShadow = `0 4px 16px ${f.color}10`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "#E5E7EB";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  >
                    <div
                      className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${f.color}15` }}
                    >
                      <Icon className="w-4 h-4" style={{ color: f.color }} />
                    </div>
                    <div>
                      <div
                        className="font-semibold text-sm"
                        style={{ color: "#111827", fontFamily: "var(--font-heading)" }}
                      >
                        {f.title}
                      </div>
                      <div
                        className="text-xs mt-0.5"
                        style={{ color: "#9CA3AF", fontFamily: "var(--font-body)" }}
                      >
                        {f.desc}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <motion.a
                href="#"
                className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl font-bold text-sm"
                style={{
                  background: "linear-gradient(135deg, #FACC15, #EAB308)",
                  color: "#050505",
                  fontFamily: "var(--font-heading)",
                  boxShadow: "0 4px 20px rgba(250,204,21,0.25)",
                }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Become a Seller
                <ArrowRight className="w-4 h-4" />
              </motion.a>
              <motion.a
                href="#"
                className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl font-bold text-sm border-2"
                style={{
                  borderColor: "#E5E7EB",
                  color: "#374151",
                  fontFamily: "var(--font-heading)",
                }}
                whileHover={{ borderColor: "#111827" }}
                whileTap={{ scale: 0.97 }}
              >
                View Seller Guide
              </motion.a>
            </div>
          </motion.div>

          {/* Right — Dashboard */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div
              className="rounded-3xl overflow-hidden"
              style={{
                border: "2px solid #FDE68A",
                boxShadow: "0 20px 60px rgba(234,179,8,0.12)",
              }}
            >
              {/* Mac bar */}
              <div
                className="flex items-center gap-2 px-4 py-3"
                style={{ background: "#F3F4F6", borderBottom: "1px solid #E5E7EB" }}
              >
                <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                <span
                  className="ml-3 text-xs"
                  style={{ color: "#9CA3AF", fontFamily: "var(--font-body)" }}
                >
                  IndianBrand.in — Seller Dashboard
                </span>
              </div>

              <div className="p-6 bg-white">
                {/* Greeting */}
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <p
                      className="font-bold text-sm"
                      style={{ color: "#111827", fontFamily: "var(--font-heading)" }}
                    >
                      Good morning, Priya 👋
                    </p>
                    <p
                      className="text-xs"
                      style={{ color: "#9CA3AF", fontFamily: "var(--font-body)" }}
                    >
                      Here&apos;s your brand performance today
                    </p>
                  </div>
                  <div
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold"
                    style={{ background: "#DCFCE7", color: "#166534" }}
                  >
                    <CheckCircle2 className="w-3 h-3" />
                    Verified Seller
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3 mb-5">
                  {[
                    { label: "Monthly Revenue", value: "₹8.4L", change: "+32%", color: "#10B981" },
                    { label: "Active Orders", value: "12,430", change: "+14%", color: "#3B82F6" },
                    { label: "Visitors", value: "4.2M", change: "+28%", color: "#FACC15" },
                  ].map((s) => (
                    <div
                      key={s.label}
                      className="p-3 rounded-xl"
                      style={{ background: "#F8FAFC", border: "1px solid #E5E7EB" }}
                    >
                      <p
                        className="text-base font-bold"
                        style={{ color: "#111827", fontFamily: "var(--font-heading)" }}
                      >
                        {s.value}
                      </p>
                      <p
                        className="text-[10px] mb-1"
                        style={{ color: "#9CA3AF", fontFamily: "var(--font-body)" }}
                      >
                        {s.label}
                      </p>
                      <span
                        className="text-[10px] font-bold"
                        style={{ color: s.color }}
                      >
                        {s.change}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Chart */}
                <div
                  className="p-4 rounded-2xl mb-4"
                  style={{ background: "#F8FAFC", border: "1px solid #E5E7EB" }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="text-xs font-semibold"
                      style={{ color: "#374151", fontFamily: "var(--font-heading)" }}
                    >
                      Revenue Trend
                    </span>
                    <span
                      className="text-xs font-semibold"
                      style={{ color: "#EAB308", fontFamily: "var(--font-body)" }}
                    >
                      Last 7 days
                    </span>
                  </div>
                  <div className="flex items-end gap-2 h-16">
                    {[40, 65, 45, 80, 55, 90, 75].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 + i * 0.07 }}
                        className="flex-1 rounded-t-lg origin-bottom"
                        style={{
                          height: `${h}%`,
                          background: i === 5
                            ? "linear-gradient(to top, #FACC15, #EAB308)"
                            : "#F3F4F6",
                          border: i === 5 ? "none" : "1px solid #E5E7EB",
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-4 gap-2">
                  {["Products", "Orders", "Analytics", "Marketing"].map((a) => (
                    <button
                      key={a}
                      className="py-2 rounded-xl text-xs font-semibold transition-all duration-150"
                      style={{
                        background: "#FFFBEB",
                        color: "#92400E",
                        border: "1px solid #FDE68A",
                        fontFamily: "var(--font-heading)",
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = "#FACC15"; e.currentTarget.style.color = "#050505"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = "#FFFBEB"; e.currentTarget.style.color = "#92400E"; }}
                    >
                      {a}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
