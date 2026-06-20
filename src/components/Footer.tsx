"use client";

import { motion } from "framer-motion";
import { Camera, Link2, PlayCircle, Share2, MessageCircle, Mail, Phone, MapPin, ArrowRight } from "lucide-react";

const links = {
  Shop: ["All Products", "All Brands", "Manufacturers", "Categories", "Deals", "New Launches"],
  Company: ["About Us", "Our Mission", "Careers", "Blog", "Press", "Contact Us"],
  Support: ["Help Center", "Track Order", "Returns & Refunds", "Buyer Protection", "Seller Support", "Sitemap"],
  "For Sellers": ["Sell on IndianBrand.in", "Seller Login", "Seller Resources", "Pricing Plans", "Seller Academy", "Partner Program"],
};

const socialLinks = [
  { icon: Camera, label: "Instagram", color: "#E1306C" },
  { icon: Share2, label: "Facebook", color: "#1877F2" },
  { icon: PlayCircle, label: "YouTube", color: "#FF0000" },
  { icon: Link2, label: "LinkedIn", color: "#0A66C2" },
];

export default function Footer() {
  return (
    <footer style={{ background: "#050505" }}>
      {/* Newsletter */}
      <div
        className="py-10 border-b"
        style={{ borderColor: "rgba(255,255,255,0.06)" }}
      >
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col lg:flex-row items-center justify-between gap-6"
          >
            <div>
              <h3
                className="text-xl font-bold text-white mb-1"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Subscribe to Newsletter
              </h3>
              <p
                className="text-sm"
                style={{ color: "rgba(255,255,255,0.4)", fontFamily: "var(--font-body)" }}
              >
                Get the best offers on new products, Indian brands & startup stories.
              </p>
            </div>
            <div className="flex gap-2 w-full lg:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 lg:w-64 px-4 py-3 rounded-xl text-sm outline-none"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "#FFFFFF",
                  fontFamily: "var(--font-body)",
                }}
                onFocus={(e) => (e.target.style.borderColor = "rgba(250,204,21,0.4)")}
                onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
              />
              <button
                className="flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm whitespace-nowrap"
                style={{
                  background: "linear-gradient(135deg, #FACC15, #EAB308)",
                  color: "#050505",
                  fontFamily: "var(--font-heading)",
                }}
              >
                Subscribe
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Links */}
      <div
        className="py-14 border-b"
        style={{ borderColor: "rgba(255,255,255,0.06)" }}
      >
        <div className="container-wide">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10">
            {/* Brand */}
            <div className="col-span-2">
              <div className="flex items-center gap-2.5 mb-4">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm"
                  style={{
                    background: "linear-gradient(135deg, #FACC15, #EAB308)",
                    color: "#050505",
                    fontFamily: "var(--font-heading)",
                  }}
                >
                  IB
                </div>
                <span
                  className="font-bold text-lg text-white"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Indian<span style={{ color: "#FACC15" }}>Brand</span>
                  <span style={{ color: "rgba(255,255,255,0.3)" }}>.in</span>
                </span>
              </div>
              <p
                className="text-sm leading-relaxed mb-5"
                style={{ color: "rgba(255,255,255,0.4)", fontFamily: "var(--font-body)", maxWidth: "260px" }}
              >
                India&apos;s largest marketplace for Indian brands, manufacturers, artisans & D2C startups.
              </p>
              <p
                className="text-sm font-semibold italic mb-5"
                style={{ color: "#FACC15", fontFamily: "var(--font-heading)" }}
              >
                &ldquo;Discover India. Buy India. Grow India.&rdquo;
              </p>
              <div className="space-y-2">
                {[
                  { icon: Mail, text: "hello@indianbrand.in" },
                  { icon: Phone, text: "+91 98765 43210" },
                  { icon: MapPin, text: "Bengaluru, India" },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.text} className="flex items-center gap-2">
                      <Icon className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "#FACC15" }} />
                      <span
                        className="text-xs"
                        style={{ color: "rgba(255,255,255,0.35)", fontFamily: "var(--font-body)" }}
                      >
                        {item.text}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Links */}
            {Object.entries(links).map(([cat, items], i) => (
              <motion.div
                key={cat}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
              >
                <h4
                  className="font-bold text-sm text-white mb-4"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {cat}
                </h4>
                <ul className="space-y-2.5">
                  {items.map((item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="text-xs transition-colors duration-150"
                        style={{ color: "rgba(255,255,255,0.35)", fontFamily: "var(--font-body)" }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = "#FACC15")}
                        onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.35)")}
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="py-5">
        <div className="container-wide">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4">
              {[
                "🇮🇳 Made in India",
                "✅ Verified Sellers",
                "🔒 Secure Payments",
                "🚚 Pan India Delivery",
                "⭐ 7 Days Returns",
                "🎧 24x7 Support",
              ].map((badge) => (
                <span
                  key={badge}
                  className="text-xs"
                  style={{ color: "rgba(255,255,255,0.25)", fontFamily: "var(--font-body)" }}
                >
                  {badge}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2">
              {socialLinks.map((s) => {
                const Icon = s.icon;
                return (
                  <motion.a
                    key={s.label}
                    href="#"
                    aria-label={s.label}
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.4)" }}
                    whileHover={{ background: `${s.color}20`, color: s.color, scale: 1.1 }}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </motion.a>
                );
              })}
            </div>

            <p
              className="text-xs"
              style={{ color: "rgba(255,255,255,0.2)", fontFamily: "var(--font-body)" }}
            >
              © 2025 IndianBrand.in. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
