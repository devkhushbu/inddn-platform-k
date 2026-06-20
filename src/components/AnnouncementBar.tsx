"use client";

import { Truck, ShieldCheck, HelpCircle, Tag } from "lucide-react";

export default function AnnouncementBar() {
  return (
    <div
      className="w-full py-2 text-xs font-medium hidden md:block"
      style={{
        background: "#050505",
        color: "rgba(255,255,255,0.75)",
        fontFamily: "var(--font-body)",
      }}
    >
      <div className="container-wide flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Truck className="w-3.5 h-3.5" style={{ color: "#FACC15" }} />
          <span>Free Delivery on orders above ₹499 · Pan India Shipping</span>
        </div>
        <div className="flex items-center gap-6">
          <a
            href="#"
            className="flex items-center gap-1.5 transition-colors duration-150 hover:text-yellow-400"
          >
            <Tag className="w-3 h-3" />
            Bulk Orders
          </a>
          <a
            href="#"
            className="flex items-center gap-1.5 transition-colors duration-150 hover:text-yellow-400"
          >
            <ShieldCheck className="w-3 h-3" />
            Buyer Protection
          </a>
          <a
            href="#"
            className="flex items-center gap-1.5 transition-colors duration-150 hover:text-yellow-400"
          >
            <HelpCircle className="w-3 h-3" />
            Help Center
          </a>
        </div>
      </div>
    </div>
  );
}
