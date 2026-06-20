"use client";

import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, Package, Star } from "lucide-react";

const manufacturers = [
  {
    id: 1, name: "ControlCase", emoji: "📦", city: "Ahmedabad, Gujarat",
    rating: 4.8, reviews: 1000, products: 500,
    specialty: "Packaging Solutions", bg: "#F0FDF4", verified: true, tag: "Verified Manufacturer",
  },
  {
    id: 2, name: "Shivam Textiles", emoji: "🧵", city: "Surat, Gujarat",
    rating: 4.7, reviews: 980, products: 600,
    specialty: "Textile & Fabric", bg: "#EFF6FF", verified: true, tag: "Verified Manufacturer",
  },
  {
    id: 3, name: "Kaveri Home", emoji: "🏠", city: "Mumbai, Maharashtra",
    rating: 4.6, reviews: 870, products: 700,
    specialty: "Home Furnishings", bg: "#FFFBEB", verified: true, tag: "Verified Manufacturer",
  },
  {
    id: 4, name: "Green Growth India", emoji: "🌱", city: "Delhi, Delhi",
    rating: 4.9, reviews: 1100, products: 600,
    specialty: "Organic Products", bg: "#ECFDF5", verified: true, tag: "Verified Manufacturer",
  },
  {
    id: 5, name: "Shree Balaji Exports", emoji: "🏭", city: "Jaipur, Rajasthan",
    rating: 4.7, reviews: 950, products: 500,
    specialty: "Export House", bg: "#F5F3FF", verified: true, tag: "Verified Manufacturer",
  },
];

export default function FeaturedManufacturers() {
  return (
    <section
      id="manufacturers"
      className="section-gap"
      style={{ background: "#F8FAFC" }}
    >
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8"
        >
          <div>
            <span className="section-label block mb-1">Direct From Factory</span>
            <h2 className="section-title">
              Featured{" "}
              <span style={{ color: "#EAB308" }}>Manufacturers</span>
            </h2>
            <p
              className="text-sm mt-2"
              style={{ color: "#6B7280", fontFamily: "var(--font-body)" }}
            >
              Connect directly with verified Indian manufacturers for the best prices.
            </p>
          </div>
          <motion.a
            href="#"
            className="flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap"
            style={{ color: "#374151", fontFamily: "var(--font-heading)" }}
            whileHover={{ x: 3 }}
          >
            View All Manufacturers
            <ArrowRight className="w-4 h-4" />
          </motion.a>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {manufacturers.map((mfr, i) => (
            <motion.div
              key={mfr.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl overflow-hidden cursor-pointer"
              style={{
                background: "#FFFFFF",
                border: "1px solid #E5E7EB",
              }}
              whileHover={{
                y: -4,
                boxShadow: "0 8px 32px rgba(0,0,0,0.09)",
                borderColor: "rgba(250,204,21,0.3)",
              }}
            >
              {/* Top */}
              <div
                className="flex flex-col items-center pt-6 pb-4 px-4"
                style={{ background: mfr.bg }}
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-3"
                  style={{ background: "rgba(255,255,255,0.8)", border: "1px solid rgba(0,0,0,0.06)" }}
                >
                  {mfr.emoji}
                </div>
                <h3
                  className="font-bold text-sm text-center"
                  style={{ color: "#111827", fontFamily: "var(--font-heading)" }}
                >
                  {mfr.name}
                </h3>
                <p
                  className="text-[10px] text-center mt-0.5"
                  style={{ color: "#9CA3AF", fontFamily: "var(--font-body)" }}
                >
                  {mfr.city}
                </p>
              </div>

              {/* Bottom */}
              <div className="p-4">
                <p
                  className="text-xs font-medium mb-3"
                  style={{ color: "#374151", fontFamily: "var(--font-body)" }}
                >
                  {mfr.specialty}
                </p>

                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 star-filled" />
                    <span
                      className="text-xs font-semibold"
                      style={{ color: "#374151", fontFamily: "var(--font-body)" }}
                    >
                      {mfr.rating}
                    </span>
                    <span
                      className="text-[10px]"
                      style={{ color: "#9CA3AF", fontFamily: "var(--font-body)" }}
                    >
                      ({mfr.reviews}+)
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Package className="w-3 h-3" style={{ color: "#9CA3AF" }} />
                    <span
                      className="text-[10px]"
                      style={{ color: "#6B7280", fontFamily: "var(--font-body)" }}
                    >
                      {mfr.products}+ Products
                    </span>
                  </div>
                </div>

                {mfr.verified && (
                  <div className="flex items-center gap-1.5 mb-3">
                    <BadgeCheck className="w-3.5 h-3.5" style={{ color: "#3B82F6" }} />
                    <span
                      className="text-[10px] font-semibold"
                      style={{ color: "#3B82F6", fontFamily: "var(--font-body)" }}
                    >
                      {mfr.tag}
                    </span>
                  </div>
                )}

                <button
                  className="w-full py-2 rounded-xl text-xs font-bold transition-all duration-150"
                  style={{
                    background: "#FFFBEB",
                    color: "#92400E",
                    border: "1px solid #FDE68A",
                    fontFamily: "var(--font-heading)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#FACC15";
                    e.currentTarget.style.color = "#050505";
                    e.currentTarget.style.borderColor = "#FACC15";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "#FFFBEB";
                    e.currentTarget.style.color = "#92400E";
                    e.currentTarget.style.borderColor = "#FDE68A";
                  }}
                >
                  Contact Supplier
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
