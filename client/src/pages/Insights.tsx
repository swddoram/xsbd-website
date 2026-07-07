// XSBD Insights Page
// Design: Cobalt Command — multi-author blog hub with category filters

import { useState } from "react";
import { Link } from "wouter";
import { Search, Clock, ArrowRight, Star } from "lucide-react";
import Layout from "@/components/Layout";
import { INSIGHTS } from "@/lib/data";

const CATEGORIES = ["전체", "기술", "워크플로우", "VR/AR", "AI", "동아리 소식"];

export default function Insights() {
  const [activeCategory, setActiveCategory] = useState("전체");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = INSIGHTS.filter((insight) => {
    const matchCategory = activeCategory === "전체" || insight.category === activeCategory;
    const matchSearch =
      searchQuery === "" ||
      insight.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      insight.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      insight.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  const featured = filtered.filter((i) => i.featured);
  const rest = filtered.filter((i) => !i.featured);

  return (
    <Layout>
      {/* Hero */}
      <section
        className="relative pt-32 pb-16 overflow-hidden"
        style={{ background: "oklch(0.10 0.01 264)" }}
      >
        <div className="absolute inset-0 hex-texture" style={{ opacity: 0.5 }} />
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-40"
          style={{
            background: "oklch(0.45 0.22 264 / 8%)",
            filter: "blur(60px)",
          }}
        />
        <div className="container relative z-10">
          <div className="max-w-2xl">
            <p className="section-label mb-4">인사이트</p>
            <h1
              className="mb-4"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                fontSize: "clamp(2rem, 4vw, 3.5rem)",
                color: "oklch(0.92 0.01 264)",
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
              }}
            >
              기술 리더십의<br />
              <span style={{ color: "oklch(0.60 0.20 264)" }}>최전선에서</span>
            </h1>
            <p
              style={{
                color: "oklch(0.65 0.02 264)",
                fontFamily: "'Inter', sans-serif",
                fontSize: "1.0625rem",
                lineHeight: 1.7,
              }}
            >
              XSBD 팀이 직접 경험한 게임 개발 기술, 워크플로우, 그리고 업계 트렌드를 공유합니다.
            </p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section
        className="sticky top-16 z-40"
        style={{
          background: "oklch(0.12 0.01 264 / 95%)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid oklch(1 0 0 / 8%)",
        }}
      >
        <div className="container py-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            {/* Category Tabs */}
            <div className="flex items-center gap-1 flex-wrap">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className="px-3 py-1.5 rounded text-sm font-medium transition-all"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    background: activeCategory === cat ? "oklch(0.45 0.22 264)" : "transparent",
                    color: activeCategory === cat ? "white" : "oklch(0.65 0.02 264)",
                    border: activeCategory === cat ? "1px solid transparent" : "1px solid oklch(1 0 0 / 10%)",
                  }}
                  onMouseEnter={(e) => {
                    if (activeCategory !== cat) e.currentTarget.style.color = "oklch(0.85 0.01 264)";
                  }}
                  onMouseLeave={(e) => {
                    if (activeCategory !== cat) e.currentTarget.style.color = "oklch(0.65 0.02 264)";
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search */}
            <div
              className="flex items-center gap-2 px-3 py-1.5 rounded ml-auto"
              style={{
                background: "oklch(0.18 0.015 264)",
                border: "1px solid oklch(1 0 0 / 10%)",
                minWidth: "200px",
              }}
            >
              <Search size={14} style={{ color: "oklch(0.55 0.02 264)" }} />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="인사이트 검색..."
                className="bg-transparent outline-none text-sm flex-1"
                style={{ color: "oklch(0.85 0.01 264)", fontFamily: "'Inter', sans-serif" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="container py-12">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p style={{ color: "oklch(0.55 0.02 264)", fontFamily: "'Inter', sans-serif", fontSize: "1rem" }}>
              검색 결과가 없습니다.
            </p>
          </div>
        ) : (
          <>
            {/* Featured */}
            {featured.length > 0 && activeCategory === "전체" && searchQuery === "" && (
              <div className="mb-12">
                <p className="section-label mb-6">주요 인사이트</p>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {featured.map((insight) => (
                    <Link key={insight.id} href={`/insights/${insight.id}`}>
                      <a className="xsbd-card rounded-xl overflow-hidden block group">
                        <div className="relative" style={{ aspectRatio: "16/9" }}>
                          <img
                            src={insight.image}
                            alt={insight.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div
                            className="absolute inset-0"
                            style={{ background: "linear-gradient(to top, oklch(0.15 0.013 264 / 90%), transparent 50%)" }}
                          />
                          <div className="absolute top-3 left-3 flex items-center gap-2">
                            <span
                              className="px-2 py-1 rounded text-xs"
                              style={{
                                background: "oklch(0.45 0.22 264 / 85%)",
                                backdropFilter: "blur(8px)",
                                color: "white",
                                fontFamily: "'JetBrains Mono', monospace",
                                fontSize: "0.6875rem",
                              }}
                            >
                              {insight.category}
                            </span>
                            <span
                              className="px-2 py-1 rounded text-xs flex items-center gap-1"
                              style={{
                                background: "oklch(0.55 0.20 60 / 80%)",
                                backdropFilter: "blur(8px)",
                                color: "white",
                                fontFamily: "'JetBrains Mono', monospace",
                                fontSize: "0.6875rem",
                              }}
                            >
                              <Star size={9} />
                              FEATURED
                            </span>
                          </div>
                        </div>
                        <div className="p-6">
                          <h3
                            className="mb-2 line-clamp-2"
                            style={{
                              fontFamily: "'Space Grotesk', sans-serif",
                              fontWeight: 700,
                              fontSize: "1.125rem",
                              color: "oklch(0.92 0.01 264)",
                              lineHeight: 1.4,
                            }}
                          >
                            {insight.title}
                          </h3>
                          <p
                            className="text-sm mb-4 line-clamp-2"
                            style={{ color: "oklch(0.65 0.02 264)", fontFamily: "'Inter', sans-serif", lineHeight: 1.6 }}
                          >
                            {insight.excerpt}
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div
                                className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                                style={{ background: "oklch(0.45 0.22 264)", color: "white", fontFamily: "'Space Grotesk', sans-serif" }}
                              >
                                {insight.authorAvatar}
                              </div>
                              <div>
                                <div style={{ color: "oklch(0.85 0.01 264)", fontSize: "0.8125rem", fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>
                                  {insight.author}
                                </div>
                                <div style={{ color: "oklch(0.55 0.02 264)", fontSize: "0.6875rem", fontFamily: "'JetBrains Mono', monospace" }}>
                                  {insight.authorRole}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-1" style={{ color: "oklch(0.55 0.02 264)", fontSize: "0.75rem", fontFamily: "'JetBrains Mono', monospace" }}>
                              <Clock size={11} />
                              {insight.readTime}
                            </div>
                          </div>
                        </div>
                      </a>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* All Posts */}
            <div>
              {(activeCategory !== "전체" || searchQuery !== "" || featured.length === 0) ? null : (
                <p className="section-label mb-6">전체 인사이트</p>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {(activeCategory === "전체" && searchQuery === "" ? rest : filtered).map((insight, i) => (
                  <Link key={insight.id} href={`/insights/${insight.id}`}>
                    <a
                      className="xsbd-card rounded-lg overflow-hidden block group"
                      style={{ animationDelay: `${i * 0.05}s` }}
                    >
                      <div className="relative h-40 overflow-hidden">
                        <img
                          src={insight.image}
                          alt={insight.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div
                          className="absolute inset-0"
                          style={{ background: "linear-gradient(to top, oklch(0.15 0.013 264 / 80%), transparent 60%)" }}
                        />
                        <span
                          className="absolute top-2 left-2 px-2 py-0.5 rounded text-xs"
                          style={{
                            background: "oklch(0.45 0.22 264 / 80%)",
                            backdropFilter: "blur(8px)",
                            color: "white",
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: "0.625rem",
                            letterSpacing: "0.05em",
                          }}
                        >
                          {insight.category}
                        </span>
                      </div>
                      <div className="p-5">
                        <h3
                          className="mb-2 line-clamp-2"
                          style={{
                            fontFamily: "'Space Grotesk', sans-serif",
                            fontWeight: 700,
                            fontSize: "0.9375rem",
                            color: "oklch(0.92 0.01 264)",
                            lineHeight: 1.4,
                          }}
                        >
                          {insight.title}
                        </h3>
                        <p
                          className="text-sm mb-4 line-clamp-2"
                          style={{ color: "oklch(0.60 0.02 264)", fontFamily: "'Inter', sans-serif", lineHeight: 1.6, fontSize: "0.8125rem" }}
                        >
                          {insight.excerpt}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div
                              className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                              style={{ background: "oklch(0.45 0.22 264)", color: "white", fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.625rem" }}
                            >
                              {insight.authorAvatar}
                            </div>
                            <span style={{ color: "oklch(0.70 0.015 264)", fontSize: "0.8125rem", fontFamily: "'Inter', sans-serif" }}>
                              {insight.author}
                            </span>
                          </div>
                          <div className="flex items-center gap-1" style={{ color: "oklch(0.50 0.02 264)", fontSize: "0.6875rem", fontFamily: "'JetBrains Mono', monospace" }}>
                            <Clock size={10} />
                            {insight.readTime}
                          </div>
                        </div>
                      </div>
                    </a>
                  </Link>
                ))}
              </div>
            </div>
          </>
        )}
      </section>
    </Layout>
  );
}
