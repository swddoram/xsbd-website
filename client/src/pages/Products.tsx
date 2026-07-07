// XSBD Products Page
// Design: Cobalt Command — product showcase with interactive comparison table

import { useState } from "react";
import { Check, X, ChevronDown, ChevronUp, Zap, Shield, Globe, BarChart3, ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import { PRODUCTS, COMPARISON_FEATURES } from "@/lib/data";

// ─── Product Hero ─────────────────────────────────────────────────────────────
function ProductHero() {
  return (
    <section
      className="relative pt-32 pb-20 overflow-hidden"
      style={{ background: "oklch(0.10 0.01 264)" }}
    >
      <div
        className="absolute inset-0 hex-texture"
        style={{ opacity: 0.6 }}
      />
      <div
        className="absolute top-0 left-0 w-96 h-96 rounded-full"
        style={{
          background: "oklch(0.45 0.22 264 / 8%)",
          filter: "blur(80px)",
          transform: "translate(-30%, -30%)",
        }}
      />
      <div className="container relative z-10">
        <div className="max-w-2xl">
          <p className="section-label mb-4">제품 라인업</p>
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
            게임 개발을 위한<br />
            <span style={{ color: "oklch(0.60 0.20 264)" }}>완전한 도구 생태계</span>
          </h1>
          <p
            style={{
              color: "oklch(0.65 0.02 264)",
              fontFamily: "'Inter', sans-serif",
              fontSize: "1.0625rem",
              lineHeight: 1.7,
            }}
          >
            XSBD는 게임 엔진부터 에셋 파이프라인, 멀티플레이어 SDK까지
            게임 개발의 모든 단계를 지원하는 통합 도구를 제공합니다.
          </p>
        </div>
      </div>
    </section>
  );
}

// ─── Product Cards ────────────────────────────────────────────────────────────
const productIcons = [Zap, Shield, Globe];

function ProductCards() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section className="container py-16">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {PRODUCTS.map((product, i) => {
          const Icon = productIcons[i];
          const isExpanded = expanded === product.id;

          return (
            <div
              key={product.id}
              className="xsbd-card rounded-lg overflow-hidden"
              style={{ transition: "all 250ms cubic-bezier(0.23, 1, 0.32, 1)" }}
            >
              {/* Product Image Area */}
              <div
                className="relative h-40 flex items-center justify-center overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, oklch(0.20 0.018 264), oklch(0.15 0.015 264))`,
                }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    background: `radial-gradient(ellipse at center, oklch(0.45 0.22 264 / 15%), transparent 70%)`,
                  }}
                />
                <div
                  className="w-16 h-16 rounded-xl flex items-center justify-center relative z-10"
                  style={{
                    background: "oklch(0.45 0.22 264 / 20%)",
                    border: "1px solid oklch(0.45 0.22 264 / 40%)",
                    boxShadow: "0 0 30px oklch(0.45 0.22 264 / 20%)",
                  }}
                >
                  <Icon size={28} style={{ color: "oklch(0.60 0.20 264)" }} />
                </div>
                {/* Badge */}
                <div
                  className="absolute top-3 right-3 px-2 py-1 rounded text-xs font-mono"
                  style={{
                    background: product.badge === "FLAGSHIP" ? "oklch(0.45 0.22 264)" : product.badge === "NEW" ? "oklch(0.35 0.22 264)" : "oklch(0.30 0.015 264)",
                    color: "white",
                    fontSize: "0.6875rem",
                    letterSpacing: "0.05em",
                  }}
                >
                  {product.badge}
                </div>
                {/* Version */}
                <div
                  className="absolute bottom-3 left-3 text-xs font-mono"
                  style={{ color: "oklch(0.55 0.02 264)", fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {product.version}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="mb-1">
                  <span
                    className="text-xs font-mono"
                    style={{ color: "oklch(0.55 0.02 264)", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.1em", textTransform: "uppercase" }}
                  >
                    {product.category}
                  </span>
                </div>
                <h3
                  className="mb-2"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "1.25rem", color: "oklch(0.92 0.01 264)" }}
                >
                  {product.name}
                </h3>
                <p
                  className="text-sm mb-4"
                  style={{ color: "oklch(0.60 0.20 264)", fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
                >
                  {product.tagline}
                </p>
                <p
                  className="text-sm mb-5"
                  style={{ color: "oklch(0.65 0.02 264)", fontFamily: "'Inter', sans-serif", lineHeight: 1.65 }}
                >
                  {product.description}
                </p>

                {/* Performance Stats */}
                <div className="space-y-3 mb-5">
                  {Object.entries(product.stats).map(([key, val]) => {
                    const labels: Record<string, string> = { performance: "성능", stability: "안정성", scalability: "확장성" };
                    return (
                      <div key={key}>
                        <div className="flex justify-between mb-1">
                          <span style={{ color: "oklch(0.65 0.02 264)", fontSize: "0.75rem", fontFamily: "'Inter', sans-serif" }}>{labels[key]}</span>
                          <span style={{ color: "oklch(0.75 0.015 264)", fontSize: "0.75rem", fontFamily: "'JetBrains Mono', monospace" }}>{val}%</span>
                        </div>
                        <div
                          className="h-1 rounded-full overflow-hidden"
                          style={{ background: "oklch(0.24 0.015 264)" }}
                        >
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${val}%`,
                              background: "linear-gradient(to right, oklch(0.45 0.22 264), oklch(0.60 0.20 264))",
                              transition: "width 0.8s cubic-bezier(0.23, 1, 0.32, 1)",
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Expandable Features */}
                <button
                  onClick={() => setExpanded(isExpanded ? null : product.id)}
                  className="flex items-center gap-2 text-sm w-full mb-4 transition-colors"
                  style={{ color: "oklch(0.60 0.20 264)", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600 }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "oklch(0.75 0.20 264)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "oklch(0.60 0.20 264)")}
                >
                  {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  {isExpanded ? "기능 접기" : `${product.features.length}개 핵심 기능 보기`}
                </button>

                {isExpanded && (
                  <div
                    className="space-y-2 mb-5 p-4 rounded-lg"
                    style={{
                      background: "oklch(0.14 0.012 264)",
                      border: "1px solid oklch(1 0 0 / 8%)",
                      animation: "fadeInUp 0.2s cubic-bezier(0.23, 1, 0.32, 1) both",
                    }}
                  >
                    {product.features.map((f) => (
                      <div key={f} className="flex items-center gap-3">
                        <div
                          className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
                          style={{ background: "oklch(0.45 0.22 264 / 20%)" }}
                        >
                          <Check size={10} style={{ color: "oklch(0.60 0.20 264)" }} />
                        </div>
                        <span style={{ color: "oklch(0.80 0.01 264)", fontSize: "0.875rem", fontFamily: "'Inter', sans-serif" }}>{f}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// ─── Comparison Table ─────────────────────────────────────────────────────────
function ComparisonTable() {
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);

  return (
    <section
      className="py-20"
      style={{ background: "oklch(0.13 0.012 264)" }}
    >
      <div className="container">
        {/* Header — left-anchored asymmetric */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="cobalt-accent">
            <p className="section-label mb-3">제품 비교</p>
            <h2
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                color: "oklch(0.92 0.01 264)",
                letterSpacing: "-0.02em",
              }}
            >
              어떤 도구가 내<br />프로젝트에 맞을까?
            </h2>
          </div>
          <p
            className="max-w-xs"
            style={{ color: "oklch(0.65 0.02 264)", fontFamily: "'Inter', sans-serif", lineHeight: 1.6, fontSize: "0.9375rem" }}
          >
            세 가지 제품의 기능을 한눈에 비교하고 최적의 도구를 선택하세요.
          </p>
        </div>

        {/* Table */}
        <div
          className="rounded-xl overflow-hidden"
          style={{ border: "1px solid oklch(1 0 0 / 10%)" }}
        >
          {/* Table Header */}
          <div
            className="grid"
            style={{
              gridTemplateColumns: "1fr 1fr 1fr 1fr",
              background: "oklch(0.16 0.014 264)",
              borderBottom: "1px solid oklch(1 0 0 / 10%)",
            }}
          >
            <div className="p-5">
              <div className="flex items-center gap-2">
                <BarChart3 size={16} style={{ color: "oklch(0.55 0.02 264)" }} />
                <span style={{ color: "oklch(0.55 0.02 264)", fontSize: "0.8125rem", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                  기능
                </span>
              </div>
            </div>
            {PRODUCTS.map((p) => (
              <div key={p.id} className="p-5 text-center" style={{ borderLeft: "1px solid oklch(1 0 0 / 8%)" }}>
                <div
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 700,
                    fontSize: "0.9375rem",
                    color: "oklch(0.92 0.01 264)",
                  }}
                >
                  {p.name}
                </div>
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.6875rem",
                    color: "oklch(0.55 0.02 264)",
                    marginTop: "0.25rem",
                  }}
                >
                  {p.version}
                </div>
              </div>
            ))}
          </div>

          {/* Table Rows */}
          {COMPARISON_FEATURES.map((row, i) => (
            <div
              key={i}
              className="grid transition-colors duration-150"
              style={{
                gridTemplateColumns: "1fr 1fr 1fr 1fr",
                background: hoveredRow === i ? "oklch(0.16 0.014 264)" : i % 2 === 0 ? "oklch(0.14 0.012 264)" : "oklch(0.15 0.013 264)",
                borderBottom: i < COMPARISON_FEATURES.length - 1 ? "1px solid oklch(1 0 0 / 6%)" : "none",
                cursor: "default",
              }}
              onMouseEnter={() => setHoveredRow(i)}
              onMouseLeave={() => setHoveredRow(null)}
            >
              <div className="px-5 py-4 flex items-center">
                <span style={{ color: "oklch(0.80 0.01 264)", fontSize: "0.875rem", fontFamily: "'Inter', sans-serif" }}>
                  {row.feature}
                </span>
              </div>
              {[row.nexus, row.forge, row.arena].map((supported, j) => (
                <div
                  key={j}
                  className="px-5 py-4 flex items-center justify-center"
                  style={{ borderLeft: "1px solid oklch(1 0 0 / 6%)" }}
                >
                  {supported ? (
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center"
                      style={{ background: "oklch(0.45 0.22 264 / 20%)" }}
                    >
                      <Check size={12} style={{ color: "oklch(0.60 0.20 264)" }} />
                    </div>
                  ) : (
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center"
                      style={{ background: "oklch(0.24 0.015 264 / 50%)" }}
                    >
                      <X size={10} style={{ color: "oklch(0.40 0.02 264)" }} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <p
            className="mb-4"
            style={{ color: "oklch(0.65 0.02 264)", fontFamily: "'Inter', sans-serif", fontSize: "0.9375rem" }}
          >
            어떤 제품이 적합한지 확실하지 않으신가요?
          </p>
          <a
            href="mailto:xsbd@example.com"
            className="inline-flex items-center gap-2 px-6 py-3 rounded font-semibold btn-cobalt"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            기술 상담 요청
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Products() {
  return (
    <Layout>
      <ProductHero />
      <ProductCards />
      <ComparisonTable />
    </Layout>
  );
}
