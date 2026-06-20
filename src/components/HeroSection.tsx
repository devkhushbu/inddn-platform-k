"use client";

import { motion } from "framer-motion";
import {
  Search, TrendingUp, Package, Users, Globe,
  Zap, BadgeCheck, Star, ArrowRight, ChevronDown,
} from "lucide-react";
import { useState } from "react";

/* ── data ── */
const stats = [
  { icon: Package,    value: "12M+",  label: "Brands"        },
  { icon: TrendingUp, value: "20K+",  label: "Products"      },
  { icon: Users,      value: "5K+",   label: "Manufacturers" },
  { icon: Globe,      value: "1.5M+", label: "Happy Buyers"  },
];

const miniBrands = [
  { emoji:"🌿", name:"Mamaearth",  cat:"Skincare", rating:4.7, fans:"1.8M", color:"#ECFDF5", border:"#A7F3D0" },
  { emoji:"👕", name:"The Souled", cat:"Fashion",  rating:4.6, fans:"980K", color:"#F5F3FF", border:"#DDD6FE" },
  { emoji:"🧴", name:"Minimalist", cat:"Skincare", rating:4.9, fans:"820K", color:"#FDF2F8", border:"#FBCFE8" },
];

const popularTags = ["Cotton Sarees", "Mobile Chargers", "Ethnic Wear", "Organic Skincare"];

/* ── animation presets ── */
const fadeUp = (delay = 0) => ({
  initial:    { opacity: 0, y: 22 },
  animate:    { opacity: 1, y: 0  },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
});

export default function HeroSection() {
  const [query, setQuery] = useState("");

  return (
    <section
      className="relative overflow-hidden"
      style={{
        background:
          "linear-gradient(155deg, #FFFBEB 0%, #FEFCE8 35%, #F8FAFC 80%, #FFFFFF 100%)",
        minHeight: "clamp(500px, 75vh, 680px)",
      }}
    >
      {/* ── decorative blobs ── */}
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div style={{
          position:"absolute", top:"-20%", right:"-10%",
          width:640, height:640, borderRadius:"50%",
          background:"radial-gradient(circle, rgba(250,204,21,0.14) 0%, transparent 65%)",
        }}/>
        <div style={{
          position:"absolute", bottom:"-15%", left:"-8%",
          width:400, height:400, borderRadius:"50%",
          background:"radial-gradient(circle, rgba(234,179,8,0.07) 0%, transparent 70%)",
        }}/>
      </div>

      <div className="container-wide relative z-10 flex items-center"
        style={{ minHeight: "clamp(500px, 75vh, 680px)" }}
      >
        <div style={{
          display:"grid",
          gridTemplateColumns:"1fr 440px",
          gap:"56px",
          alignItems:"center",
          width:"100%",
          padding:"48px 0",
        }}>

          {/* ══════════════ LEFT ══════════════ */}
          <div style={{ display:"flex", flexDirection:"column", gap:"0" }}>

            {/* Trust badge */}
            <motion.div {...fadeUp(0)}>
              <span className="badge badge-yellow" style={{ marginBottom:20, fontSize:12, padding:"5px 14px" }}>
                🇮🇳 Trusted by 1.5M+ Buyers Across India
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1 {...fadeUp(0.08)} className="display-heading" style={{ marginBottom:16 }}>
              Discover &amp; Buy the Best{" "}
              <span className="text-gradient-yellow">Indian Brands</span>
              <br />
              &amp; Manufacturers
            </motion.h1>

            {/* Sub */}
            <motion.p {...fadeUp(0.15)} style={{
              fontSize:16, lineHeight:1.65, color:"#475569",
              fontFamily:"var(--font-body)", marginBottom:32, maxWidth:440,
            }}>
              Connect directly with verified Indian brands, artisans, manufacturers
              and D2C startups. Buy authentic — support local — grow India.
            </motion.p>

            {/* ── Search bar ── */}
            <motion.div {...fadeUp(0.22)} style={{ marginBottom:14 }}>
              <div style={{
                display:"flex", alignItems:"center",
                background:"#FFFFFF",
                borderRadius:16,
                border:"2px solid #FACC15",
                boxShadow:"0 8px 40px rgba(250,204,21,0.2), 0 2px 8px rgba(0,0,0,0.06)",
                overflow:"hidden",
                height:58,
              }}>
                {/* Category selector */}
                <button style={{
                  display:"flex", alignItems:"center", gap:6,
                  padding:"0 16px", height:"100%", flexShrink:0,
                  borderRight:"1px solid #E2E8F0",
                  background:"#F8FAFC",
                  fontFamily:"var(--font-body)", fontWeight:600,
                  fontSize:13, color:"#475569", whiteSpace:"nowrap",
                  cursor:"pointer",
                }}>
                  All Categories
                  <ChevronDown style={{ width:14, height:14 }} />
                </button>

                {/* Input */}
                <input
                  type="text"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Search brands, products, manufacturers…"
                  style={{
                    flex:1, padding:"0 18px", fontSize:15,
                    fontFamily:"var(--font-body)", color:"#0F172A",
                    background:"transparent", outline:"none", border:"none",
                  }}
                />

                {/* Search button */}
                <button
                  className="btn btn-primary"
                  style={{ height:50, margin:4, borderRadius:12, padding:"0 24px", fontSize:14, gap:8, flexShrink:0 }}
                  onMouseEnter={e => (e.currentTarget.style.transform = "none")}
                >
                  <Search style={{ width:16, height:16 }} />
                  Search
                </button>
              </div>

              {/* Popular tags */}
              <div style={{ display:"flex", alignItems:"center", gap:8, marginTop:12, flexWrap:"nowrap" }}>
                <span style={{ fontSize:12, color:"#94A3B8", fontFamily:"var(--font-body)", flexShrink:0 }}>
                  Popular:
                </span>
                {popularTags.map(tag => (
                  <button
                    key={tag}
                    className="btn btn-sm btn-outline"
                    style={{ height:30, padding:"0 12px", fontSize:12, borderRadius:100, flexShrink:0 }}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* ── Stats strip ── */}
            <motion.div
              {...fadeUp(0.3)}
              style={{
                display:"flex", alignItems:"center", gap:0,
                padding:"18px 20px",
                background:"rgba(255,255,255,0.8)",
                borderRadius:16,
                border:"1px solid #E2E8F0",
                marginTop:8,
                backdropFilter:"blur(8px)",
              }}
            >
              {stats.map((s, i) => {
                const Icon = s.icon;
                return (
                  <div key={s.label} style={{
                    display:"flex", alignItems:"center", gap:10,
                    flex:1,
                    paddingRight: i < stats.length - 1 ? 20 : 0,
                    marginRight: i < stats.length - 1 ? 20 : 0,
                    borderRight: i < stats.length - 1 ? "1px solid #E2E8F0" : "none",
                  }}>
                    <div style={{
                      width:36, height:36, borderRadius:10, flexShrink:0,
                      background:"rgba(234,179,8,0.1)",
                      display:"flex", alignItems:"center", justifyContent:"center",
                    }}>
                      <Icon style={{ width:16, height:16, color:"#D97706" }} />
                    </div>
                    <div>
                      <div style={{
                        fontFamily:"var(--font-heading)", fontWeight:800,
                        fontSize:16, color:"#0F172A", lineHeight:1,
                      }}>
                        {s.value}
                      </div>
                      <div style={{
                        fontFamily:"var(--font-body)", fontSize:11,
                        color:"#94A3B8", marginTop:2,
                      }}>
                        {s.label}
                      </div>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* ══════════════ RIGHT ══════════════ */}
          <motion.div
            initial={{ opacity:0, x:40 }}
            animate={{ opacity:1, x:0  }}
            transition={{ duration:0.65, delay:0.12, ease:[0.22,1,0.36,1] }}
            style={{ display:"flex", flexDirection:"column", gap:12 }}
          >
            {/* Featured brand card */}
            <div style={{
              borderRadius:24,
              overflow:"hidden",
              background:"linear-gradient(145deg, #0f172a 0%, #1a2744 55%, #0f2035 100%)",
              padding:24,
              position:"relative",
            }}>
              {/* Subtle glow inside */}
              <div aria-hidden style={{
                position:"absolute", inset:0, pointerEvents:"none",
                background:"radial-gradient(ellipse at top right, rgba(96,165,250,0.15) 0%, transparent 55%)",
              }}/>

              {/* Top labels */}
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20, position:"relative", zIndex:1 }}>
                <span style={{
                  fontFamily:"var(--font-body)", fontWeight:700,
                  fontSize:10, letterSpacing:"0.1em", textTransform:"uppercase",
                  color:"rgba(255,255,255,0.45)",
                  background:"rgba(255,255,255,0.06)",
                  border:"1px solid rgba(255,255,255,0.1)",
                  padding:"4px 10px", borderRadius:100,
                }}>
                  ⭐ Featured Brand
                </span>
                <span className="badge badge-green" style={{ fontSize:10 }}>Unicorn 🦄</span>
              </div>

              {/* Brand identity */}
              <div style={{ display:"flex", alignItems:"center", gap:16, marginBottom:20, position:"relative", zIndex:1 }}>
                <div style={{
                  width:56, height:56, borderRadius:16, flexShrink:0, fontSize:28,
                  display:"flex", alignItems:"center", justifyContent:"center",
                  background:"rgba(255,255,255,0.1)",
                  border:"1px solid rgba(255,255,255,0.14)",
                }}>
                  🎧
                </div>
                <div>
                  <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                    <span style={{
                      fontFamily:"var(--font-heading)", fontWeight:800,
                      fontSize:22, color:"#FFFFFF", letterSpacing:"-0.02em",
                    }}>
                      boAt
                    </span>
                    <BadgeCheck style={{ width:18, height:18, color:"#60A5FA" }} />
                  </div>
                  <div style={{ fontFamily:"var(--font-body)", fontSize:12, color:"rgba(255,255,255,0.5)", marginTop:2 }}>
                    Electronics &amp; Audio · New Delhi
                  </div>
                </div>
              </div>

              {/* Stat pills */}
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:8, marginBottom:20, position:"relative", zIndex:1 }}>
                {[
                  { label:"Rating",    val:"⭐ 4.8"  },
                  { label:"Followers", val:"2.4M"    },
                  { label:"Products",  val:"320+"    },
                ].map(s => (
                  <div key={s.label} style={{
                    background:"rgba(255,255,255,0.06)",
                    border:"1px solid rgba(255,255,255,0.08)",
                    borderRadius:12, padding:"10px 8px", textAlign:"center",
                  }}>
                    <div style={{ fontFamily:"var(--font-heading)", fontWeight:700, fontSize:14, color:"#FFFFFF" }}>
                      {s.val}
                    </div>
                    <div style={{ fontFamily:"var(--font-body)", fontSize:10, color:"rgba(255,255,255,0.4)", marginTop:3 }}>
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <a
                href="#brands"
                className="btn btn-md"
                style={{
                  width:"100%", background:"#60A5FA", color:"#0f172a",
                  borderRadius:12, fontWeight:700, fontSize:14,
                  boxShadow:"0 4px 20px rgba(96,165,250,0.35)",
                  position:"relative", zIndex:1,
                }}
              >
                Explore boAt Brand
                <ArrowRight style={{ width:15, height:15 }} />
              </a>
            </div>

            {/* Mini brand cards */}
            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10 }}>
              {miniBrands.map((b, i) => (
                <motion.a
                  key={b.name}
                  href="#brands"
                  initial={{ opacity:0, y:16 }}
                  animate={{ opacity:1, y:0  }}
                  transition={{ delay:0.4 + i*0.08, type:"spring", stiffness:220, damping:20 }}
                  className="card card-sm"
                  style={{
                    background:b.color, borderColor:b.border,
                    padding:14, display:"flex", flexDirection:"column", gap:6,
                    cursor:"pointer", textDecoration:"none",
                  }}
                >
                  <span style={{ fontSize:24 }}>{b.emoji}</span>
                  <div style={{ fontFamily:"var(--font-heading)", fontWeight:700, fontSize:12, color:"#0F172A" }}>
                    {b.name}
                  </div>
                  <div style={{ fontFamily:"var(--font-body)", fontSize:10, color:"#6B7280" }}>
                    {b.cat}
                  </div>
                  <div style={{ display:"flex", alignItems:"center", gap:4 }}>
                    <Star style={{ width:10, height:10, color:"#EAB308", fill:"#EAB308" }} />
                    <span style={{ fontFamily:"var(--font-body)", fontWeight:600, fontSize:11, color:"#374151" }}>
                      {b.rating}
                    </span>
                    <span style={{ fontFamily:"var(--font-body)", fontSize:10, color:"#94A3B8" }}>
                      · {b.fans}
                    </span>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Live strip */}
            <div style={{
              display:"flex", alignItems:"center", gap:10,
              padding:"12px 16px", borderRadius:14,
              background:"#F0FDF4", border:"1px solid #BBF7D0",
            }}>
              <span className="pulse-green" style={{
                width:8, height:8, borderRadius:"50%", flexShrink:0,
                background:"#10B981", display:"inline-block",
              }}/>
              <Zap style={{ width:14, height:14, color:"#10B981", flexShrink:0 }} />
              <span style={{ fontFamily:"var(--font-body)", fontWeight:600, fontSize:12, color:"#065F46" }}>
                2,847 orders today · 312 brands live now
              </span>
            </div>

            {/* Hero CTAs */}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
              <a href="#brands" className="btn btn-primary btn-md"
                style={{ borderRadius:14, fontSize:14 }}>
                Explore Brands
              </a>
              <a href="#become-seller" className="btn btn-dark btn-md"
                style={{ borderRadius:14, fontSize:14 }}>
                Become Seller
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
