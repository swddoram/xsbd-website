// XSBD Layout Component
// Design: Cobalt Command — dark nav with cobalt accent, asymmetric layout

import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { Search, X, Menu, ChevronRight, Gamepad2 } from "lucide-react";
import { NAV_ITEMS, PRODUCTS, INSIGHTS, CASE_STUDIES } from "@/lib/data";

// ─── Global Search ────────────────────────────────────────────────────────────
interface SearchResult {
  type: "product" | "insight" | "case";
  title: string;
  subtitle: string;
  href: string;
}

function GlobalSearch({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const results: SearchResult[] = query.length > 1
    ? [
        ...PRODUCTS.filter(p =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase())
        ).map(p => ({ type: "product" as const, title: p.name, subtitle: p.tagline, href: "/products" })),
        ...INSIGHTS.filter(i =>
          i.title.toLowerCase().includes(query.toLowerCase()) ||
          i.excerpt.toLowerCase().includes(query.toLowerCase())
        ).map(i => ({ type: "insight" as const, title: i.title, subtitle: i.category, href: `/insights/${i.id}` })),
        ...CASE_STUDIES.filter(c =>
          c.title.toLowerCase().includes(query.toLowerCase()) ||
          c.description.toLowerCase().includes(query.toLowerCase())
        ).map(c => ({ type: "case" as const, title: c.title, subtitle: c.subtitle, href: "/case-studies" })),
      ]
    : [];

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery("");
    }
  }, [open]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  if (!open) return null;

  const typeLabel: Record<string, string> = {
    product: "제품",
    insight: "인사이트",
    case: "사례 연구",
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center pt-20 px-4"
      style={{ background: "oklch(0 0 0 / 70%)", backdropFilter: "blur(8px)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="w-full max-w-2xl rounded-lg overflow-hidden"
        style={{
          background: "oklch(0.15 0.012 264)",
          border: "1px solid oklch(1 0 0 / 12%)",
          boxShadow: "0 24px 80px oklch(0 0 0 / 60%)",
          animation: "fadeInUp 0.2s cubic-bezier(0.23, 1, 0.32, 1) both",
        }}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-5 py-4" style={{ borderBottom: "1px solid oklch(1 0 0 / 8%)" }}>
          <Search size={18} style={{ color: "oklch(0.60 0.20 264)" }} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="제품, 인사이트, 사례 연구 검색..."
            className="flex-1 bg-transparent outline-none text-base"
            style={{
              color: "oklch(0.92 0.01 264)",
              fontFamily: "'Inter', sans-serif",
            }}
          />
          <button
            onClick={onClose}
            className="p-1 rounded transition-colors"
            style={{ color: "oklch(0.65 0.02 264)" }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-80 overflow-y-auto">
          {query.length > 1 && results.length === 0 && (
            <div className="px-5 py-8 text-center" style={{ color: "oklch(0.65 0.02 264)", fontFamily: "'Inter', sans-serif", fontSize: "0.875rem" }}>
              "{query}"에 대한 결과가 없습니다.
            </div>
          )}
          {results.length > 0 && (
            <div className="py-2">
              {results.map((r, i) => (
                <Link key={i} href={r.href}>
                  <a
                    onClick={onClose}
                    className="flex items-center gap-4 px-5 py-3 transition-colors"
                    style={{ color: "oklch(0.92 0.01 264)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "oklch(0.20 0.015 264)")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                  >
                    <span
                      className="text-xs px-2 py-0.5 rounded font-mono"
                      style={{
                        background: "oklch(0.45 0.22 264 / 20%)",
                        color: "oklch(0.60 0.20 264)",
                        border: "1px solid oklch(0.45 0.22 264 / 30%)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {typeLabel[r.type]}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium truncate" style={{ fontSize: "0.875rem", fontFamily: "'Space Grotesk', sans-serif" }}>{r.title}</div>
                      <div className="truncate" style={{ fontSize: "0.75rem", color: "oklch(0.65 0.02 264)", fontFamily: "'Inter', sans-serif" }}>{r.subtitle}</div>
                    </div>
                    <ChevronRight size={14} style={{ color: "oklch(0.45 0.22 264)", flexShrink: 0 }} />
                  </a>
                </Link>
              ))}
            </div>
          )}
          {query.length <= 1 && (
            <div className="px-5 py-6">
              <p className="text-xs mb-3" style={{ color: "oklch(0.65 0.02 264)", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.1em", textTransform: "uppercase" }}>빠른 탐색</p>
              <div className="flex flex-wrap gap-2">
                {["Nexus Engine", "Arena SDK", "ECS 패턴", "VR 개발", "멀티플레이어"].map((s) => (
                  <button
                    key={s}
                    onClick={() => setQuery(s)}
                    className="text-xs px-3 py-1.5 rounded transition-colors"
                    style={{
                      background: "oklch(0.24 0.015 264)",
                      color: "oklch(0.85 0.01 264)",
                      border: "1px solid oklch(1 0 0 / 10%)",
                      fontFamily: "'Inter', sans-serif",
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer hint */}
        <div
          className="px-5 py-3 flex items-center gap-4"
          style={{ borderTop: "1px solid oklch(1 0 0 / 8%)", background: "oklch(0.12 0.01 264)" }}
        >
          <span className="text-xs" style={{ color: "oklch(0.50 0.02 264)", fontFamily: "'JetBrains Mono', monospace" }}>ESC 닫기</span>
          <span className="text-xs" style={{ color: "oklch(0.50 0.02 264)", fontFamily: "'JetBrains Mono', monospace" }}>↵ 이동</span>
        </div>
      </div>
    </div>
  );
}

// ─── Navigation ───────────────────────────────────────────────────────────────
export default function Layout({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <div style={{ background: "oklch(0.10 0.01 264)", minHeight: "100vh" }}>
      {/* ── Header ── */}
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? "oklch(0.10 0.01 264 / 95%)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid oklch(1 0 0 / 8%)" : "1px solid transparent",
        }}
      >
        <div className="container">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/">
              <a className="flex items-center gap-3 group">
                <div
                  className="flex items-center justify-center transition-all duration-200 group-hover:scale-105"
                  style={{
                    width: "32px",
                    height: "32px",
                    background: "oklch(0.45 0.22 264)",
                    clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                  }}
                >
                  <span style={{ color: "white", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 900, fontSize: "0.75rem", letterSpacing: "-0.05em" }}>XS</span>
                </div>
                <span
                  className="font-bold tracking-tight"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "1.125rem",
                    color: "oklch(0.92 0.01 264)",
                    letterSpacing: "-0.02em",
                  }}
                >
                  XSBD
                </span>
              </a>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {NAV_ITEMS.map((item) => (
                <Link key={item.href} href={item.href}>
                  <a
                    className="px-4 py-2 rounded text-sm font-medium transition-colors relative"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      color: location === item.href ? "oklch(0.60 0.20 264)" : "oklch(0.75 0.015 264)",
                    }}
                    onMouseEnter={(e) => {
                      if (location !== item.href) e.currentTarget.style.color = "oklch(0.92 0.01 264)";
                    }}
                    onMouseLeave={(e) => {
                      if (location !== item.href) e.currentTarget.style.color = "oklch(0.75 0.015 264)";
                    }}
                  >
                    {item.label}
                    {location === item.href && (
                      <span
                        className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full"
                        style={{ background: "oklch(0.45 0.22 264)" }}
                      />
                    )}
                  </a>
                </Link>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              {/* Search Button */}
              <button
                onClick={() => setSearchOpen(true)}
                className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded transition-all"
                style={{
                  background: "oklch(0.18 0.015 264)",
                  border: "1px solid oklch(1 0 0 / 10%)",
                  color: "oklch(0.65 0.02 264)",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.8125rem",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = "oklch(0.45 0.22 264 / 50%)")}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = "oklch(1 0 0 / 10%)")}
              >
                <Search size={14} />
                <span>검색</span>
                <kbd
                  className="px-1.5 py-0.5 rounded text-xs"
                  style={{
                    background: "oklch(0.24 0.015 264)",
                    color: "oklch(0.50 0.02 264)",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.6875rem",
                  }}
                >
                  ⌘K
                </kbd>
              </button>

              {/* CTA */}
              <Link href="/products">
                <a
                  className="hidden md:block px-4 py-1.5 rounded text-sm font-semibold transition-all btn-cobalt"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  제품 탐색
                </a>
              </Link>

              {/* Mobile Menu Toggle */}
              <button
                className="md:hidden p-2 rounded transition-colors"
                style={{ color: "oklch(0.75 0.015 264)" }}
                onClick={() => setMobileOpen(!mobileOpen)}
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div
            className="md:hidden border-t"
            style={{
              background: "oklch(0.12 0.01 264)",
              borderColor: "oklch(1 0 0 / 8%)",
            }}
          >
            <div className="container py-4 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <Link key={item.href} href={item.href}>
                  <a
                    className="flex items-center justify-between px-4 py-3 rounded"
                    style={{
                      color: location === item.href ? "oklch(0.60 0.20 264)" : "oklch(0.85 0.01 264)",
                      background: location === item.href ? "oklch(0.45 0.22 264 / 10%)" : "transparent",
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 500,
                    }}
                  >
                    {item.label}
                    <ChevronRight size={16} />
                  </a>
                </Link>
              ))}
              <button
                onClick={() => { setMobileOpen(false); setSearchOpen(true); }}
                className="flex items-center gap-3 px-4 py-3 rounded mt-2"
                style={{
                  background: "oklch(0.18 0.015 264)",
                  border: "1px solid oklch(1 0 0 / 10%)",
                  color: "oklch(0.65 0.02 264)",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                <Search size={16} />
                <span>검색</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Global Search Modal */}
      <GlobalSearch open={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Page Content */}
      <main>{children}</main>

      {/* ── Footer ── */}
      <footer
        style={{
          background: "oklch(0.08 0.008 264)",
          borderTop: "1px solid oklch(1 0 0 / 8%)",
          marginTop: "6rem",
        }}
      >
        <div className="container py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="flex items-center justify-center"
                  style={{
                    width: "32px",
                    height: "32px",
                    background: "oklch(0.45 0.22 264)",
                    clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                  }}
                >
                  <span style={{ color: "white", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 900, fontSize: "0.75rem", letterSpacing: "-0.05em" }}>XS</span>
                </div>
                <span
                  className="font-bold"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", color: "oklch(0.92 0.01 264)", fontSize: "1.125rem" }}
                >
                  XSBD
                </span>
              </div>
              <p style={{ color: "oklch(0.55 0.02 264)", fontSize: "0.875rem", fontFamily: "'Inter', sans-serif", lineHeight: 1.7 }}>
                게임을 만드는 사람들이<br />세상을 바꾼다.
              </p>
            </div>

            {/* Links */}
            {[
              { title: "제품", links: [{ label: "Nexus Engine", href: "/products" }, { label: "Forge Toolkit", href: "/products" }, { label: "Arena SDK", href: "/products" }] },
              { title: "리소스", links: [{ label: "사례 연구", href: "/case-studies" }, { label: "인사이트", href: "/insights" }, { label: "기술 문서", href: "/insights" }] },
              { title: "회사", links: [{ label: "투자자 센터", href: "/investor" }, { label: "언론 센터", href: "/investor" }, { label: "팀 소개", href: "/" }] },
            ].map((col) => (
              <div key={col.title}>
                <h4
                  className="font-semibold mb-4"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", color: "oklch(0.92 0.01 264)", fontSize: "0.875rem" }}
                >
                  {col.title}
                </h4>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href}>
                        <a
                          style={{ color: "oklch(0.55 0.02 264)", fontSize: "0.875rem", fontFamily: "'Inter', sans-serif", transition: "color 150ms" }}
                          onMouseEnter={(e) => (e.currentTarget.style.color = "oklch(0.75 0.015 264)")}
                          onMouseLeave={(e) => (e.currentTarget.style.color = "oklch(0.55 0.02 264)")}
                        >
                          {link.label}
                        </a>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div
            className="mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
            style={{ borderTop: "1px solid oklch(1 0 0 / 8%)" }}
          >
            <p style={{ color: "oklch(0.45 0.02 264)", fontSize: "0.8125rem", fontFamily: "'JetBrains Mono', monospace" }}>
              © 2026 XSBD Game Development Studio. All rights reserved.
            </p>
            <div className="flex items-center gap-1">
              <span
                className="w-2 h-2 rounded-full"
                style={{ background: "oklch(0.60 0.20 264)", animation: "cobaltPulse 2s infinite" }}
              />
              <span style={{ color: "oklch(0.45 0.02 264)", fontSize: "0.75rem", fontFamily: "'JetBrains Mono', monospace" }}>
                All systems operational
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
