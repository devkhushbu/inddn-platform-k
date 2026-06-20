"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, Heart, ShoppingCart, User, Menu, X,
  ChevronDown, MapPin, ArrowRight, Zap, Bell,
} from "lucide-react";

/* ── data ── */
const megaCategories = [
  { emoji: "👗", name: "Fashion & Apparel",      sub: "Ethnic, Western, Sarees, Kurtis",    count: "89K+" },
  { emoji: "📱", name: "Electronics",            sub: "Mobiles, Audio, Cameras, TV",        count: "45K+" },
  { emoji: "🏠", name: "Home & Kitchen",         sub: "Decor, Cookware, Bedding, Tools",    count: "124K+" },
  { emoji: "💄", name: "Beauty & Personal Care", sub: "Skincare, Makeup, Haircare",         count: "67K+" },
  { emoji: "🌿", name: "Ayurveda & Wellness",    sub: "Herbs, Supplements, Yoga",           count: "24K+" },
  { emoji: "🏺", name: "Handicrafts & Art",      sub: "Pottery, Textiles, Jewellery",       count: "18K+" },
  { emoji: "🥗", name: "Food & Grocery",         sub: "Organic, Spices, Snacks, Dairy",    count: "55K+" },
  { emoji: "🏋️", name: "Sports & Fitness",       sub: "Equipment, Nutrition, Apparel",      count: "19K+" },
  { emoji: "⚙️", name: "Industrial Supplies",    sub: "Tools, Safety, Machinery, Parts",   count: "110K+" },
  { emoji: "🚗", name: "Automotive",             sub: "Accessories, Parts, Care Products", count: "32K+" },
];

const searchCategories = [
  "All Categories", "Fashion", "Electronics", "Home & Kitchen",
  "Beauty", "Ayurveda", "Handicrafts", "Food & Grocery", "Sports",
];

const navLinks = [
  { label: "Products",      href: "#",             hot: false },
  { label: "Brands",        href: "#brands",        hot: false },
  { label: "Manufacturers", href: "#manufacturers", hot: false },
  { label: "Deals",         href: "#",             hot: true  },
  { label: "New Launches",  href: "#products",      hot: true  },
  { label: "Made in India", href: "#",             hot: false },
  { label: "Bulk Buy",      href: "#",             hot: false },
];

export default function Navbar() {
  const [scrolled,    setScrolled]    = useState(false);
  const [mobileOpen,  setMobileOpen]  = useState(false);
  const [catOpen,     setCatOpen]     = useState(false);
  const [menuOpen,    setMenuOpen]    = useState(false);
  const [selectedCat, setSelectedCat] = useState("All Categories");
  const [searchVal,   setSearchVal]   = useState("");
  const [focused,     setFocused]     = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);
  const catRef  = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 4);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const fn = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
      if (catRef.current  && !catRef.current.contains(e.target as Node))  setCatOpen(false);
    };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, []);

  return (
    <header
      className="sticky top-0 z-50 w-full"
      style={{
        background: "#FFFFFF",
        boxShadow: scrolled
          ? "0 1px 0 #E2E8F0, 0 4px 24px rgba(0,0,0,0.07)"
          : "0 1px 0 #E2E8F0",
        transition: "box-shadow 0.2s ease",
      }}
    >
      {/* ════════════════════════════════
          ROW 1 — Main Header
          ════════════════════════════════ */}
      <div className="container-wide">
        <div style={{
          display: "flex",
          alignItems: "center",
          height: 76,
          gap: 20,
        }}>

          {/* Logo */}
          <a
            href="/"
            style={{
              display: "flex", alignItems: "center", gap: 10,
              textDecoration: "none", flexShrink: 0,
            }}
          >
            <div style={{
              width: 40, height: 40, borderRadius: 12, flexShrink: 0,
              background: "linear-gradient(135deg, #FACC15 0%, #EAB308 100%)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "var(--font-heading)", fontWeight: 800,
              fontSize: 14, color: "#0F172A",
              boxShadow: "0 4px 12px rgba(234,179,8,0.4)",
            }}>
              IB
            </div>
            <div className="hidden sm:block">
              <div style={{
                fontFamily: "var(--font-heading)", fontWeight: 800,
                fontSize: 18, color: "#0F172A", lineHeight: 1.1,
                letterSpacing: "-0.02em",
              }}>
                Indian<span style={{ color: "#EAB308" }}>Brand</span>
                <span style={{ color: "#CBD5E1", fontWeight: 400 }}>.in</span>
              </div>
              <div style={{
                fontFamily: "var(--font-body)", fontSize: 9,
                color: "#94A3B8", letterSpacing: "0.06em",
                textTransform: "uppercase", marginTop: 1,
              }}>
                Discover · Buy · Grow India
              </div>
            </div>
          </a>

          {/* Search bar */}
          <div style={{ flex: 1, maxWidth: 680 }} className="hidden md:block">
            <div
              style={{
                display: "flex", alignItems: "center",
                height: 50, borderRadius: 14,
                background: "#FFFFFF",
                border: focused ? "2px solid #FACC15" : "2px solid #E2E8F0",
                boxShadow: focused
                  ? "0 0 0 4px rgba(250,204,21,0.13), 0 2px 8px rgba(0,0,0,0.05)"
                  : "0 1px 3px rgba(0,0,0,0.04)",
                overflow: "hidden",
                transition: "border-color 0.18s ease, box-shadow 0.18s ease",
              }}
            >
              {/* Category selector */}
              <div style={{ position: "relative", flexShrink: 0 }} ref={catRef}>
                <button
                  onClick={() => setCatOpen(v => !v)}
                  style={{
                    display: "flex", alignItems: "center", gap: 6,
                    padding: "0 14px", height: 46,
                    background: "#F8FAFC",
                    fontFamily: "var(--font-body)", fontWeight: 600,
                    fontSize: 12, color: "#475569",
                    cursor: "pointer", flexShrink: 0, whiteSpace: "nowrap",
                    border: "none", borderRight: "1px solid #E2E8F0",
                    outline: "none",
                  }}
                >
                  <span style={{
                    maxWidth: 100, overflow: "hidden",
                    textOverflow: "ellipsis", whiteSpace: "nowrap",
                  }}>
                    {selectedCat}
                  </span>
                  <ChevronDown style={{
                    width: 13, height: 13, flexShrink: 0,
                    transition: "transform 0.18s ease",
                    transform: catOpen ? "rotate(180deg)" : "rotate(0deg)",
                  }} />
                </button>

                <AnimatePresence>
                  {catOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.97 }}
                      transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
                      style={{
                        position: "absolute", top: "calc(100% + 8px)", left: 0,
                        width: 200, borderRadius: 14, overflow: "hidden",
                        background: "#FFFFFF",
                        border: "1px solid #E2E8F0",
                        boxShadow: "0 12px 40px rgba(0,0,0,0.12)",
                        zIndex: 100,
                      }}
                    >
                      {searchCategories.map(c => (
                        <button
                          key={c}
                          onClick={() => { setSelectedCat(c); setCatOpen(false); }}
                          style={{
                            display: "flex", alignItems: "center",
                            justifyContent: "space-between",
                            width: "100%", padding: "10px 16px",
                            fontFamily: "var(--font-body)", fontSize: 13,
                            color: c === selectedCat ? "#0F172A" : "#475569",
                            background: c === selectedCat ? "#FFFBEB" : "transparent",
                            fontWeight: c === selectedCat ? 700 : 400,
                            cursor: "pointer", border: "none", textAlign: "left",
                            borderBottom: "1px solid #F8FAFC",
                            transition: "background 0.1s",
                          }}
                          onMouseEnter={e => { if (c !== selectedCat) e.currentTarget.style.background = "#F8FAFC"; }}
                          onMouseLeave={e => { if (c !== selectedCat) e.currentTarget.style.background = "transparent"; }}
                        >
                          {c}
                          {c === selectedCat && (
                            <span style={{
                              width: 6, height: 6, borderRadius: "50%",
                              background: "#EAB308", flexShrink: 0,
                            }} />
                          )}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Input */}
              <input
                type="text"
                value={searchVal}
                onChange={e => setSearchVal(e.target.value)}
                placeholder="Search brands, products, manufacturers..."
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                style={{
                  flex: 1, padding: "0 16px", fontSize: 14,
                  fontFamily: "var(--font-body)", color: "#0F172A",
                  background: "transparent", outline: "none", border: "none",
                }}
              />

              {/* Clear button */}
              {searchVal && (
                <button
                  onClick={() => setSearchVal("")}
                  style={{
                    padding: 6, marginRight: 4, borderRadius: 8,
                    color: "#94A3B8", background: "none", border: "none",
                    cursor: "pointer", display: "flex", alignItems: "center",
                    flexShrink: 0,
                  }}
                >
                  <X style={{ width: 14, height: 14 }} />
                </button>
              )}

              {/* Search button */}
              <button
                className="btn btn-primary"
                style={{
                  height: 42, margin: 4, borderRadius: 10,
                  padding: "0 20px", fontSize: 13, gap: 7, flexShrink: 0,
                  boxShadow: "none",
                }}
              >
                <Search style={{ width: 15, height: 15 }} />
                Search
              </button>
            </div>
          </div>

          {/* Right actions */}
          <div style={{
            display: "flex", alignItems: "center",
            gap: 4, marginLeft: "auto", flexShrink: 0,
          }}>

            {/* Location */}
            <button
              className="hidden lg:flex"
              style={{
                flexDirection: "column", alignItems: "flex-start",
                padding: "6px 12px", borderRadius: 10,
                background: "none", border: "none", cursor: "pointer",
                transition: "background 0.15s",
              }}
              onMouseEnter={e => (e.currentTarget.style.background = "#F8FAFC")}
              onMouseLeave={e => (e.currentTarget.style.background = "none")}
            >
              <span style={{
                display: "flex", alignItems: "center", gap: 3,
                fontFamily: "var(--font-body)", fontSize: 10, color: "#94A3B8",
              }}>
                <MapPin style={{ width: 10, height: 10 }} />
                Deliver to
              </span>
              <span style={{
                fontFamily: "var(--font-heading)", fontWeight: 700,
                fontSize: 12, color: "#0F172A",
              }}>
                India
              </span>
            </button>

            {/* Divider */}
            <div className="hidden lg:block" style={{
              width: 1, height: 28, background: "#E2E8F0", margin: "0 4px",
            }} />

            {/* Account */}
            <button
              className="hidden sm:flex"
              style={{
                flexDirection: "column", alignItems: "flex-start",
                padding: "6px 12px", borderRadius: 10,
                background: "none", border: "none", cursor: "pointer",
                transition: "background 0.15s",
              }}
              onMouseEnter={e => (e.currentTarget.style.background = "#F8FAFC")}
              onMouseLeave={e => (e.currentTarget.style.background = "none")}
            >
              <span style={{
                fontFamily: "var(--font-body)", fontSize: 10, color: "#94A3B8",
              }}>
                Hello, Sign in
              </span>
              <span style={{
                display: "flex", alignItems: "center", gap: 4,
                fontFamily: "var(--font-heading)", fontWeight: 700,
                fontSize: 12, color: "#0F172A",
              }}>
                <User style={{ width: 11, height: 11 }} />
                My Account
              </span>
            </button>

            {/* Wishlist */}
            <button
              className="hidden sm:flex"
              style={{
                flexDirection: "column", alignItems: "center",
                padding: "6px 10px", borderRadius: 10,
                background: "none", border: "none", cursor: "pointer",
                transition: "background 0.15s",
              }}
              onMouseEnter={e => (e.currentTarget.style.background = "#FFF1F2")}
              onMouseLeave={e => (e.currentTarget.style.background = "none")}
            >
              <Heart style={{ width: 19, height: 19, color: "#475569" }} />
              <span style={{
                fontFamily: "var(--font-body)", fontSize: 10,
                color: "#64748B", marginTop: 2,
              }}>
                Wishlist
              </span>
            </button>

            {/* Cart */}
            <button
              style={{
                display: "flex", flexDirection: "column", alignItems: "center",
                padding: "6px 10px", borderRadius: 10,
                background: "none", border: "none", cursor: "pointer",
                position: "relative", transition: "background 0.15s",
              }}
              onMouseEnter={e => (e.currentTarget.style.background = "#FFFBEB")}
              onMouseLeave={e => (e.currentTarget.style.background = "none")}
            >
              <div style={{ position: "relative" }}>
                <ShoppingCart style={{ width: 19, height: 19, color: "#475569" }} />
                <span style={{
                  position: "absolute", top: -6, right: -6,
                  width: 16, height: 16, borderRadius: "50%",
                  background: "linear-gradient(135deg, #FACC15, #EAB308)",
                  color: "#0F172A", fontSize: 9, fontWeight: 800,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "var(--font-heading)",
                  boxShadow: "0 2px 6px rgba(234,179,8,0.5)",
                }}>
                  3
                </span>
              </div>
              <span style={{
                fontFamily: "var(--font-body)", fontSize: 10,
                color: "#64748B", marginTop: 2,
              }}>
                Cart
              </span>
            </button>

            {/* Sell CTA */}
            <a
              href="#become-seller"
              className="btn btn-dark btn-sm hidden md:inline-flex"
              style={{ marginLeft: 8, borderRadius: 10, fontSize: 12, height: 38 }}
            >
              Sell on IndianBrand.in
            </a>

            {/* Mobile hamburger */}
            <button
              className="flex md:hidden"
              onClick={() => setMobileOpen(v => !v)}
              style={{
                marginLeft: 8, padding: 8, borderRadius: 10,
                background: mobileOpen ? "#F1F5F9" : "none",
                border: "none", cursor: "pointer",
                transition: "background 0.15s",
              }}
            >
              {mobileOpen
                ? <X style={{ width: 20, height: 20, color: "#0F172A" }} />
                : <Menu style={{ width: 20, height: 20, color: "#0F172A" }} />
              }
            </button>
          </div>
        </div>
      </div>

      {/* ════════════════════════════════
          ROW 2 — Category Nav Bar
          ════════════════════════════════ */}
      <div style={{ background: "#0F172A", borderTop: "1px solid #1E293B" }}>
        <div className="container-wide">
          <div
            className="hidden md:flex"
            style={{ alignItems: "center", height: 44 }}
          >
            {/* Shop by Categories trigger */}
            <div style={{ position: "relative", flexShrink: 0 }} ref={menuRef}>
              <button
                onClick={() => setMenuOpen(v => !v)}
                style={{
                  display: "flex", alignItems: "center", gap: 8,
                  height: 44, padding: "0 18px",
                  background: menuOpen
                    ? "linear-gradient(135deg, #EAB308, #CA8A04)"
                    : "linear-gradient(135deg, #FACC15, #EAB308)",
                  color: "#0F172A",
                  fontFamily: "var(--font-heading)", fontWeight: 700,
                  fontSize: 12, cursor: "pointer",
                  border: "none", outline: "none", flexShrink: 0,
                  transition: "filter 0.15s",
                  letterSpacing: "-0.01em",
                }}
                onMouseEnter={e => (e.currentTarget.style.filter = "brightness(0.97)")}
                onMouseLeave={e => (e.currentTarget.style.filter = "none")}
              >
                {menuOpen
                  ? <X style={{ width: 14, height: 14 }} />
                  : <Menu style={{ width: 14, height: 14 }} />
                }
                Shop by Categories
                <ChevronDown style={{
                  width: 13, height: 13,
                  transition: "transform 0.2s ease",
                  transform: menuOpen ? "rotate(180deg)" : "rotate(0deg)",
                }} />
              </button>

              {/* ── Mega Menu ── */}
              <AnimatePresence>
                {menuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      position: "absolute", top: "calc(100% + 0px)",
                      left: 0, width: 320, zIndex: 100,
                      background: "#FFFFFF",
                      borderRadius: "0 0 20px 20px",
                      boxShadow: "0 20px 60px rgba(0,0,0,0.14), 0 4px 12px rgba(0,0,0,0.06)",
                      border: "1px solid #F1F5F9",
                      borderTop: "none",
                      overflow: "hidden",
                    }}
                  >
                    {/* Menu header */}
                    <div style={{
                      padding: "12px 16px 10px",
                      borderBottom: "1px solid #F1F5F9",
                      display: "flex", alignItems: "center",
                      justifyContent: "space-between",
                    }}>
                      <span style={{
                        fontFamily: "var(--font-heading)", fontWeight: 700,
                        fontSize: 12, color: "#0F172A", letterSpacing: "-0.01em",
                      }}>
                        Browse Categories
                      </span>
                      <span className="badge badge-yellow" style={{ fontSize: 10 }}>
                        50+ Categories
                      </span>
                    </div>

                    {/* Category items */}
                    <div>
                      {megaCategories.map((cat, i) => (
                        <motion.a
                          key={cat.name}
                          href="#"
                          initial={{ opacity: 0, x: -6 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.025 }}
                          style={{
                            display: "flex", alignItems: "center",
                            gap: 12, padding: "10px 16px",
                            textDecoration: "none",
                            borderBottom: "1px solid #F8FAFC",
                            transition: "background 0.12s ease",
                            cursor: "pointer",
                          }}
                          onMouseEnter={e => {
                            e.currentTarget.style.background = "#FFFBEB";
                            const arrow = e.currentTarget.querySelector(".cat-arrow") as HTMLElement;
                            if (arrow) { arrow.style.opacity = "1"; arrow.style.transform = "translateX(0)"; }
                          }}
                          onMouseLeave={e => {
                            e.currentTarget.style.background = "transparent";
                            const arrow = e.currentTarget.querySelector(".cat-arrow") as HTMLElement;
                            if (arrow) { arrow.style.opacity = "0"; arrow.style.transform = "translateX(-4px)"; }
                          }}
                        >
                          <span style={{
                            width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                            background: "#F8FAFC", border: "1px solid #E2E8F0",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: 18,
                          }}>
                            {cat.emoji}
                          </span>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{
                              fontFamily: "var(--font-heading)", fontWeight: 600,
                              fontSize: 12, color: "#0F172A",
                              whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                            }}>
                              {cat.name}
                            </div>
                            <div style={{
                              fontFamily: "var(--font-body)", fontSize: 10,
                              color: "#94A3B8", marginTop: 1,
                              whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                            }}>
                              {cat.sub}
                            </div>
                          </div>
                          <span style={{
                            fontFamily: "var(--font-body)", fontWeight: 700,
                            fontSize: 10, color: "#D97706", flexShrink: 0,
                          }}>
                            {cat.count}
                          </span>
                          <ArrowRight
                            className="cat-arrow"
                            style={{
                              width: 13, height: 13, color: "#EAB308",
                              flexShrink: 0, opacity: 0,
                              transform: "translateX(-4px)",
                              transition: "opacity 0.15s, transform 0.15s",
                            }}
                          />
                        </motion.a>
                      ))}
                    </div>

                    {/* Footer */}
                    <div style={{
                      padding: "10px 16px",
                      background: "#FFFBEB",
                      borderTop: "1px solid #FDE68A",
                    }}>
                      <a
                        href="#"
                        className="btn btn-primary btn-sm"
                        style={{ width: "100%", borderRadius: 10, fontSize: 12 }}
                      >
                        View All 50+ Categories
                        <ArrowRight style={{ width: 13, height: 13 }} />
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Separator */}
            <div style={{
              width: 1, height: 20, background: "rgba(255,255,255,0.1)",
              margin: "0 12px", flexShrink: 0,
            }} />

            {/* Nav links */}
            <nav style={{
              display: "flex", alignItems: "center",
              gap: 2, overflow: "hidden", flex: 1,
            }}>
              {navLinks.map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  style={{
                    display: "flex", alignItems: "center", gap: 5,
                    padding: "4px 10px", borderRadius: 8,
                    fontFamily: "var(--font-body)", fontWeight: 500,
                    fontSize: 12, color: "rgba(255,255,255,0.72)",
                    textDecoration: "none", whiteSpace: "nowrap",
                    flexShrink: 0, transition: "color 0.15s, background 0.15s",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.color = "#FACC15";
                    e.currentTarget.style.background = "rgba(250,204,21,0.08)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.color = "rgba(255,255,255,0.72)";
                    e.currentTarget.style.background = "transparent";
                  }}
                >
                  {link.label}
                  {link.hot && (
                    <span style={{
                      fontSize: 9, fontWeight: 700, padding: "1px 5px",
                      borderRadius: 4, background: "#EF4444",
                      color: "#FFFFFF", letterSpacing: "0.04em",
                      fontFamily: "var(--font-body)",
                    }}>
                      HOT
                    </span>
                  )}
                </a>
              ))}
            </nav>

            {/* Live pill */}
            <div
              className="hidden xl:flex"
              style={{
                alignItems: "center", gap: 7,
                padding: "5px 12px", borderRadius: 100,
                background: "rgba(16,185,129,0.1)",
                border: "1px solid rgba(16,185,129,0.25)",
                marginLeft: "auto", flexShrink: 0,
              }}
            >
              <span
                className="pulse-green"
                style={{
                  width: 7, height: 7, borderRadius: "50%",
                  background: "#10B981", display: "block", flexShrink: 0,
                }}
              />
              <Zap style={{ width: 12, height: 12, color: "#34D399" }} />
              <span style={{
                fontFamily: "var(--font-body)", fontWeight: 600,
                fontSize: 11, color: "#6EE7B7",
              }}>
                312 brands live now
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ════════════════════════════════
          Mobile Menu
          ════════════════════════════════ */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{
              overflow: "hidden", background: "#FFFFFF",
              borderTop: "1px solid #E2E8F0",
            }}
          >
            <div style={{ padding: "16px 20px" }}>

              {/* Mobile search */}
              <div style={{
                display: "flex", borderRadius: 12, overflow: "hidden",
                border: "2px solid #FACC15", marginBottom: 16,
                boxShadow: "0 4px 16px rgba(250,204,21,0.15)",
              }}>
                <input
                  type="text"
                  placeholder="Search products, brands..."
                  style={{
                    flex: 1, padding: "12px 16px", fontSize: 14,
                    fontFamily: "var(--font-body)", color: "#0F172A",
                    background: "#FFFFFF", outline: "none", border: "none",
                  }}
                />
                <button style={{
                  padding: "0 16px", background: "#FACC15",
                  border: "none", cursor: "pointer",
                  display: "flex", alignItems: "center",
                }}>
                  <Search style={{ width: 18, height: 18, color: "#0F172A" }} />
                </button>
              </div>

              {/* Nav links */}
              <div style={{ display: "flex", flexDirection: "column", gap: 2, marginBottom: 16 }}>
                {navLinks.map(link => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    style={{
                      display: "flex", alignItems: "center",
                      justifyContent: "space-between",
                      padding: "11px 12px", borderRadius: 10,
                      fontFamily: "var(--font-body)", fontSize: 14,
                      color: "#374151", textDecoration: "none",
                      transition: "background 0.12s",
                    }}
                    onMouseEnter={e => (e.currentTarget.style.background = "#F8FAFC")}
                    onMouseLeave={e => (e.currentTarget.style.background = "none")}
                  >
                    <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      {link.label}
                      {link.hot && (
                        <span style={{
                          fontSize: 9, fontWeight: 700, padding: "1px 5px",
                          borderRadius: 4, background: "#EF4444",
                          color: "#FFFFFF", fontFamily: "var(--font-body)",
                        }}>HOT</span>
                      )}
                    </span>
                    <ArrowRight style={{ width: 15, height: 15, color: "#CBD5E1" }} />
                  </a>
                ))}
              </div>

              {/* Bottom CTAs */}
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <a
                  href="#become-seller"
                  className="btn btn-dark btn-md"
                  style={{ width: "100%", borderRadius: 12 }}
                  onClick={() => setMobileOpen(false)}
                >
                  Sell on IndianBrand.in
                </a>
                <a
                  href="#brands"
                  className="btn btn-primary btn-md"
                  style={{ width: "100%", borderRadius: 12 }}
                  onClick={() => setMobileOpen(false)}
                >
                  Explore Brands
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
