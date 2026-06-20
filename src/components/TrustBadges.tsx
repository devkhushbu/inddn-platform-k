"use client";

import { motion } from "framer-motion";
import { ShieldCheck, CreditCard, Truck, BadgeCheck, Headphones, RotateCcw } from "lucide-react";

const badges = [
  {
    icon: BadgeCheck,
    title: "100% Genuine",
    sub: "Quality Assured",
    color: "#10B981",
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    sub: "100% Safe & Secure",
    color: "#3B82F6",
  },
  {
    icon: Truck,
    title: "Pan India Delivery",
    sub: "Fast & Reliable",
    color: "#8B5CF6",
  },
  {
    icon: ShieldCheck,
    title: "Buyer Protection",
    sub: "100% Refund",
    color: "#FACC15",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    sub: "7 Days Policy",
    color: "#F97316",
  },
  {
    icon: Headphones,
    title: "Seller Support",
    sub: "24/7 Assistance",
    color: "#EC4899",
  },
];

export default function TrustBadges() {
  return (
    <section
      style={{ background: "#FFFFFF", borderBottom: "1px solid #F3F4F6", borderTop: "1px solid #F3F4F6" }}
    >
      <div className="container-wide py-5">
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {badges.map((badge, i) => {
            const Icon = badge.icon;
            return (
              <motion.div
                key={badge.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="flex flex-col sm:flex-row items-center gap-2.5 text-center sm:text-left cursor-pointer group"
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-200 group-hover:scale-110"
                  style={{ background: `${badge.color}15` }}
                >
                  <Icon className="w-4.5 h-4.5" style={{ color: badge.color }} />
                </div>
                <div>
                  <div
                    className="text-xs font-semibold leading-tight"
                    style={{ color: "#111827", fontFamily: "var(--font-heading)" }}
                  >
                    {badge.title}
                  </div>
                  <div
                    className="text-[10px] leading-tight"
                    style={{ color: "#9CA3AF", fontFamily: "var(--font-body)" }}
                  >
                    {badge.sub}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
