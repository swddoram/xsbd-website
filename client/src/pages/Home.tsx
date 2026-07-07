// XSBD Home Page
// Design: Cobalt Command — asymmetric hero, stats bar, product preview, insights teaser

import { Link } from "wouter";
import { ArrowRight, ChevronRight, Zap, Shield, Globe, Star } from "lucide-react";
import Layout from "@/components/Layout";
import { STATS, PRODUCTS, INSIGHTS, CASE_STUDIES } from "@/lib/data";

// ─── Hero Section ─────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ paddingTop: "4rem" }}
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/manus-storage/xsbd-hero-bg_3c42dccc.jpg"
          alt=""
          className="w-full h-full object-cover"
          style={{ opacity: 0.6 }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(135deg, oklch(0.08 0.01 264 / 90%) 0%, oklch(0.10 0.01 264 / 70%) 50%, oklch(0.12 0.015 264 / 85%) 100%)",
          }}
        />
        {/* Hex texture */}
        <div className="absolute inset-0 hex-texture" />
        {/* Cobalt glow bottom */}
        <div
          className="absolute bottom-0 left-0 right-0 h-64"
          style={{
            background: "linear-gradient(to top, oklch(0.10 0.01 264), transparent)",
          }}
        />
      </div>

      <div className="container relative z-10">
        <div className="max-w-3xl">
          {/* Label */}
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded mb-8"
            style={{
              background: "oklch(0.45 0.22 264 / 15%)",
              border: "1px solid oklch(0.45 0.22 264 / 30%)",
              animation: "fadeInUp 0.5s cubic-bezier(0.23, 1, 0.32, 1) 0.1s both",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: "oklch(0.60 0.20 264)" }}
            />
            <span
              className="section-label"
              style={{ fontSize: "0.6875rem" }}
            >
              XSBD Game Development Studio
            </span>
          </div>

          {/* Headline */}
          <h1
            className="mb-6"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "oklch(0.95 0.01 264)",
              animation: "fadeInUp 0.5s cubic-bezier(0.23, 1, 0.32, 1) 0.2s both",
            }}
          >
            우리는 게임을<br />
            만들지 않는다.{" "}
            <span style={{ color: "oklch(0.60 0.20 264)" }}>
              경험을
            </span>
            <br />
            설계한다.
          </h1>

          {/* Subtext */}
          <p
            className="mb-10 max-w-xl"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "1.125rem",
              lineHeight: 1.7,
              color: "oklch(0.70 0.015 264)",
              animation: "fadeInUp 0.5s cubic-bezier(0.23, 1, 0.32, 1) 0.3s both",
            }}
          >
            XSBD는 차세대 게임 경험을 설계하는 게임 개발 동아리입니다.
            혁신적인 기술과 창의적 비전으로 디지털 세계를 재정의합니다.
          </p>

          {/* CTAs */}
          <div
            className="flex flex-wrap items-center gap-4"
            style={{ animation: "fadeInUp 0.5s cubic-bezier(0.23, 1, 0.32, 1) 0.4s both" }}
          >
            <Link href="/products">
              <a
                className="flex items-center gap-2 px-6 py-3 rounded font-semibold btn-cobalt"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                포트폴리오 탐색
                <ArrowRight size={16} />
              </a>
            </Link>
            <Link href="/case-studies">
              <a
                className="flex items-center gap-2 px-6 py-3 rounded font-semibold btn-ghost-cobalt"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                사례 연구 보기
                <ChevronRight size={16} />
              </a>
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ animation: "fadeInUp 0.5s cubic-bezier(0.23, 1, 0.32, 1) 0.8s both" }}
      >
        <span style={{ color: "oklch(0.50 0.02 264)", fontSize: "0.6875rem", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.1em" }}>SCROLL</span>
        <div
          className="w-px h-8"
          style={{ background: "linear-gradient(to bottom, oklch(0.45 0.22 264), transparent)" }}
        />
      </div>
    </section>
  );
}

// ─── Stats Bar ────────────────────────────────────────────────────────────────
function StatsBar() {
  return (
    <section
      style={{
        background: "oklch(0.14 0.012 264)",
        borderTop: "1px solid oklch(1 0 0 / 8%)",
        borderBottom: "1px solid oklch(1 0 0 / 8%)",
      }}
    >
      <div className="container py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((stat, i) => (
            <div
              key={i}
              className="text-center"
              style={{ animation: `fadeInUp 0.4s cubic-bezier(0.23, 1, 0.32, 1) ${i * 0.08}s both` }}
            >
              <div
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700,
                  fontSize: "2.25rem",
                  color: "oklch(0.60 0.20 264)",
                  letterSpacing: "-0.03em",
                  lineHeight: 1,
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.8125rem",
                  color: "oklch(0.65 0.02 264)",
                  marginTop: "0.375rem",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Products Preview ─────────────────────────────────────────────────────────
function ProductsPreview() {
  const icons = [Zap, Shield, Globe];

  return (
    <section className="container py-24">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="cobalt-accent">
          <p className="section-label mb-2">제품 라인업</p>
          <h2
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
              color: "oklch(0.92 0.01 264)",
              letterSpacing: "-0.02em",
            }}
          >
            자체 개발 도구로<br />게임 개발의 한계를 넘다
          </h2>
        </div>
        <Link href="/products">
          <a
            className="flex items-center gap-2 text-sm font-medium transition-colors"
            style={{ color: "oklch(0.60 0.20 264)", fontFamily: "'Space Grotesk', sans-serif" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "oklch(0.75 0.20 264)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "oklch(0.60 0.20 264)")}
          >
            전체 제품 보기
            <ArrowRight size={14} />
          </a>
        </Link>
      </div>

      {/* Product Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PRODUCTS.map((product, i) => {
          const Icon = icons[i];
          return (
            <div
              key={product.id}
              className="xsbd-card scan-effect rounded-lg p-6"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Badge */}
              <div className="flex items-center justify-between mb-4">
                <div
                  className="w-10 h-10 rounded flex items-center justify-center"
                  style={{ background: "oklch(0.45 0.22 264 / 15%)", border: "1px solid oklch(0.45 0.22 264 / 25%)" }}
                >
                  <Icon size={18} style={{ color: "oklch(0.60 0.20 264)" }} />
                </div>
                <span
                  className="text-xs px-2 py-0.5 rounded font-mono"
                  style={{
                    background: "oklch(0.45 0.22 264 / 20%)",
                    color: "oklch(0.60 0.20 264)",
                    border: "1px solid oklch(0.45 0.22 264 / 30%)",
                  }}
                >
                  {product.badge}
                </span>
              </div>

              <h3
                className="mb-1"
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "1.125rem", color: "oklch(0.92 0.01 264)" }}
              >
                {product.name}
              </h3>
              <p
                className="mb-3 text-sm"
                style={{ color: "oklch(0.60 0.20 264)", fontFamily: "'JetBrains Mono', monospace", fontSize: "0.75rem" }}
              >
                {product.tagline}
              </p>
              <p
                className="text-sm mb-5"
                style={{ color: "oklch(0.65 0.02 264)", fontFamily: "'Inter', sans-serif", lineHeight: 1.6 }}
              >
                {product.description.slice(0, 100)}...
              </p>

              {/* Features */}
              <div className="flex flex-wrap gap-1.5 mb-5">
                {product.features.slice(0, 3).map((f) => (
                  <span
                    key={f}
                    className="text-xs px-2 py-0.5 rounded"
                    style={{
                      background: "oklch(0.24 0.015 264)",
                      color: "oklch(0.75 0.015 264)",
                      border: "1px solid oklch(1 0 0 / 8%)",
                      fontFamily: "'Inter', sans-serif",
                    }}
                  >
                    {f}
                  </span>
                ))}
              </div>

              <Link href="/products">
                <a
                  className="flex items-center gap-2 text-sm font-medium transition-colors"
                  style={{ color: "oklch(0.60 0.20 264)", fontFamily: "'Space Grotesk', sans-serif" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "oklch(0.75 0.20 264)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "oklch(0.60 0.20 264)")}
                >
                  자세히 보기
                  <ChevronRight size={14} />
                </a>
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// ─── Case Study Teaser ────────────────────────────────────────────────────────
function CaseStudyTeaser() {
  const featured = CASE_STUDIES[0];
  return (
    <section
      className="py-24"
      style={{ background: "oklch(0.13 0.012 264)" }}
    >
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative rounded-lg overflow-hidden" style={{ aspectRatio: "16/10" }}>
            <img
              src={featured.image}
              alt={featured.title}
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(135deg, oklch(0.10 0.01 264 / 60%), transparent)" }}
            />
            <div
              className="absolute top-4 left-4 px-3 py-1.5 rounded"
              style={{
                background: "oklch(0.45 0.22 264 / 90%)",
                backdropFilter: "blur(8px)",
              }}
            >
              <span style={{ color: "white", fontSize: "0.75rem", fontFamily: "'JetBrains Mono', monospace", fontWeight: 500 }}>
                FEATURED CASE
              </span>
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="section-label mb-4">사례 연구</p>
            <h2
              className="mb-4"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
                color: "oklch(0.92 0.01 264)",
                letterSpacing: "-0.02em",
              }}
            >
              {featured.title}
            </h2>
            <p
              className="mb-6"
              style={{ color: "oklch(0.65 0.02 264)", fontFamily: "'Inter', sans-serif", lineHeight: 1.7 }}
            >
              {featured.description}
            </p>

            {/* Meta */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { label: "팀 규모", value: featured.team },
                { label: "개발 기간", value: featured.duration },
                { label: "플랫폼", value: featured.platform },
              ].map((m) => (
                <div key={m.label}>
                  <div style={{ color: "oklch(0.55 0.02 264)", fontSize: "0.75rem", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                    {m.label}
                  </div>
                  <div style={{ color: "oklch(0.85 0.01 264)", fontSize: "0.9375rem", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, marginTop: "0.25rem" }}>
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            <Link href="/case-studies">
              <a
                className="flex items-center gap-2 px-6 py-3 rounded font-semibold btn-cobalt w-fit"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                전체 사례 연구 보기
                <ArrowRight size={16} />
              </a>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Insights Teaser ──────────────────────────────────────────────────────────
function InsightsTeaser() {
  const featured = INSIGHTS.filter(i => i.featured).slice(0, 2);

  return (
    <section className="container py-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="cobalt-accent">
          <p className="section-label mb-2">인사이트</p>
          <h2
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
              color: "oklch(0.92 0.01 264)",
              letterSpacing: "-0.02em",
            }}
          >
            기술 리더십의<br />최전선에서
          </h2>
        </div>
        <Link href="/insights">
          <a
            className="flex items-center gap-2 text-sm font-medium transition-colors"
            style={{ color: "oklch(0.60 0.20 264)", fontFamily: "'Space Grotesk', sans-serif" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "oklch(0.75 0.20 264)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "oklch(0.60 0.20 264)")}
          >
            모든 인사이트
            <ArrowRight size={14} />
          </a>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {featured.map((insight, i) => (
          <Link key={insight.id} href={`/insights/${insight.id}`}>
            <a className="xsbd-card rounded-lg overflow-hidden block group">
              <div className="relative" style={{ aspectRatio: "16/9" }}>
                <img
                  src={insight.image}
                  alt={insight.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, oklch(0.10 0.01 264 / 80%), transparent 60%)" }}
                />
                <span
                  className="absolute top-3 left-3 text-xs px-2 py-1 rounded"
                  style={{
                    background: "oklch(0.45 0.22 264 / 80%)",
                    backdropFilter: "blur(8px)",
                    color: "white",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.6875rem",
                    letterSpacing: "0.05em",
                  }}
                >
                  {insight.category}
                </span>
              </div>
              <div className="p-6">
                <h3
                  className="mb-2 line-clamp-2"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "1.0625rem", color: "oklch(0.92 0.01 264)", lineHeight: 1.4 }}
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
                      <div style={{ color: "oklch(0.85 0.01 264)", fontSize: "0.8125rem", fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>{insight.author}</div>
                      <div style={{ color: "oklch(0.55 0.02 264)", fontSize: "0.6875rem", fontFamily: "'JetBrains Mono', monospace" }}>{insight.readTime} 읽기</div>
                    </div>
                  </div>
                  <Star size={14} style={{ color: "oklch(0.60 0.20 264)" }} />
                </div>
              </div>
            </a>
          </Link>
        ))}
      </div>
    </section>
  );
}

// ─── CTA Banner ───────────────────────────────────────────────────────────────
function CTABanner() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, oklch(0.30 0.15 264), oklch(0.20 0.18 264))",
        borderTop: "1px solid oklch(0.45 0.22 264 / 30%)",
        borderBottom: "1px solid oklch(0.45 0.22 264 / 30%)",
      }}
    >
      {/* Hex texture */}
      <div className="absolute inset-0 hex-texture" style={{ opacity: 0.3 }} />

      <div className="container py-20 relative z-10">
        <div className="max-w-2xl">
          <p className="section-label mb-4">팀에 합류하기</p>
          <h2
            className="mb-4"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
              color: "oklch(0.95 0.01 264)",
              letterSpacing: "-0.02em",
            }}
          >
            다음 게임을 함께<br />만들 준비가 되었나요?
          </h2>
          <p
            className="mb-8"
            style={{ color: "oklch(0.75 0.015 264)", fontFamily: "'Inter', sans-serif", lineHeight: 1.7 }}
          >
            XSBD는 항상 열정적인 개발자, 아티스트, 기획자를 환영합니다.
            우리와 함께 게임 개발의 경계를 넓혀가세요.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/investor">
              <a
                className="flex items-center gap-2 px-6 py-3 rounded font-semibold"
                style={{
                  background: "oklch(0.95 0.01 264)",
                  color: "oklch(0.20 0.015 264)",
                  fontFamily: "'Space Grotesk', sans-serif",
                  transition: "all 160ms cubic-bezier(0.23, 1, 0.32, 1)",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "white")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "oklch(0.95 0.01 264)")}
              >
                투자자 정보
                <ArrowRight size={16} />
              </a>
            </Link>
            <Link href="/insights">
              <a
                className="flex items-center gap-2 px-6 py-3 rounded font-semibold btn-ghost-cobalt"
                style={{ fontFamily: "'Space Grotesk', sans-serif", borderColor: "oklch(1 0 0 / 30%)" }}
              >
                기술 블로그
                <ChevronRight size={16} />
              </a>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <Layout>
      <HeroSection />
      <StatsBar />
      <ProductsPreview />
      <CaseStudyTeaser />
      <InsightsTeaser />
      <CTABanner />
    </Layout>
  );
}
