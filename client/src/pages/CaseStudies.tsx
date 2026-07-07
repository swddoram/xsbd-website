// XSBD Case Studies Page
// Design: Cobalt Command — carousel with expandable modals

import { useState, useRef, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, Users, Clock, Monitor, Tag, ArrowRight, ExternalLink } from "lucide-react";
import Layout from "@/components/Layout";
import { CASE_STUDIES } from "@/lib/data";

type CaseStudy = typeof CASE_STUDIES[0];

// ─── Case Study Modal ─────────────────────────────────────────────────────────
function CaseStudyModal({ study, onClose }: { study: CaseStudy; onClose: () => void }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const handler = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handler);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handler);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4"
      style={{ background: "oklch(0 0 0 / 75%)", backdropFilter: "blur(8px)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl"
        style={{
          background: "oklch(0.15 0.013 264)",
          border: "1px solid oklch(1 0 0 / 12%)",
          boxShadow: "0 32px 100px oklch(0 0 0 / 70%)",
          animation: "fadeInUp 0.22s cubic-bezier(0.23, 1, 0.32, 1) both",
        }}
      >
        {/* Hero Image */}
        <div className="relative h-56 overflow-hidden rounded-t-xl">
          <img src={study.image} alt={study.title} className="w-full h-full object-cover" />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(to top, oklch(0.15 0.013 264), transparent 60%)" }}
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center transition-all"
            style={{
              background: "oklch(0 0 0 / 50%)",
              backdropFilter: "blur(8px)",
              color: "white",
              border: "1px solid oklch(1 0 0 / 20%)",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "oklch(0.45 0.22 264 / 80%)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "oklch(0 0 0 / 50%)")}
          >
            <X size={16} />
          </button>
          {/* Tags */}
          <div className="absolute bottom-4 left-6 flex flex-wrap gap-2">
            {study.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-1 rounded"
                style={{
                  background: "oklch(0.45 0.22 264 / 80%)",
                  backdropFilter: "blur(8px)",
                  color: "white",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.6875rem",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          {/* Title */}
          <div className="mb-6">
            <h2
              className="mb-1"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                fontSize: "1.625rem",
                color: "oklch(0.92 0.01 264)",
                letterSpacing: "-0.02em",
              }}
            >
              {study.title}
            </h2>
            <p style={{ color: "oklch(0.60 0.20 264)", fontFamily: "'Inter', sans-serif", fontSize: "0.9375rem" }}>
              {study.subtitle}
            </p>
          </div>

          {/* Meta Grid */}
          <div
            className="grid grid-cols-3 gap-4 p-4 rounded-lg mb-6"
            style={{ background: "oklch(0.12 0.01 264)", border: "1px solid oklch(1 0 0 / 8%)" }}
          >
            {[
              { icon: Users, label: "팀 규모", value: study.team },
              { icon: Clock, label: "개발 기간", value: study.duration },
              { icon: Monitor, label: "플랫폼", value: study.platform },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="text-center">
                <Icon size={16} style={{ color: "oklch(0.55 0.02 264)", margin: "0 auto 0.375rem" }} />
                <div style={{ color: "oklch(0.55 0.02 264)", fontSize: "0.6875rem", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                  {label}
                </div>
                <div style={{ color: "oklch(0.85 0.01 264)", fontSize: "0.9375rem", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, marginTop: "0.25rem" }}>
                  {value}
                </div>
              </div>
            ))}
          </div>

          {/* Description */}
          <p
            className="mb-6"
            style={{ color: "oklch(0.72 0.015 264)", fontFamily: "'Inter', sans-serif", lineHeight: 1.7 }}
          >
            {study.description}
          </p>

          {/* Challenge / Solution / Result */}
          <div className="space-y-4">
            {[
              { label: "도전 과제", content: study.challenge, color: "oklch(0.70 0.20 30)" },
              { label: "해결 방법", content: study.solution, color: "oklch(0.60 0.20 264)" },
              { label: "성과", content: study.result, color: "oklch(0.65 0.20 145)" },
            ].map(({ label, content, color }) => (
              <div
                key={label}
                className="p-4 rounded-lg"
                style={{
                  background: "oklch(0.12 0.01 264)",
                  borderLeft: `3px solid ${color}`,
                }}
              >
                <div
                  className="text-xs mb-2 font-mono"
                  style={{ color, letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {label}
                </div>
                <p style={{ color: "oklch(0.80 0.01 264)", fontFamily: "'Inter', sans-serif", fontSize: "0.9375rem", lineHeight: 1.65 }}>
                  {content}
                </p>
              </div>
            ))}
          </div>

          {/* Author */}
          <div
            className="flex items-center gap-3 mt-6 pt-6"
            style={{ borderTop: "1px solid oklch(1 0 0 / 8%)" }}
          >
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm"
              style={{ background: "oklch(0.45 0.22 264)", color: "white", fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {study.author.slice(0, 2)}
            </div>
            <div>
              <div style={{ color: "oklch(0.85 0.01 264)", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: "0.9375rem" }}>
                {study.author}
              </div>
              <div style={{ color: "oklch(0.55 0.02 264)", fontFamily: "'JetBrains Mono', monospace", fontSize: "0.75rem" }}>
                {study.authorRole}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Carousel ─────────────────────────────────────────────────────────────────
function CaseStudyCarousel() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<CaseStudy | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef(0);
  const total = CASE_STUDIES.length;

  const prev = () => setCurrent((c) => (c - 1 + total) % total);
  const next = () => setCurrent((c) => (c + 1) % total);

  const handleDragStart = (x: number) => {
    setIsDragging(false);
    dragStart.current = x;
  };
  const handleDragEnd = (x: number) => {
    const diff = dragStart.current - x;
    if (Math.abs(diff) > 50) {
      diff > 0 ? next() : prev();
      setIsDragging(true);
    }
  };

  return (
    <>
      {selected && <CaseStudyModal study={selected} onClose={() => setSelected(null)} />}

      <div className="relative">
        {/* Main Carousel */}
        <div
          className="overflow-hidden rounded-xl"
          onMouseDown={(e) => handleDragStart(e.clientX)}
          onMouseUp={(e) => handleDragEnd(e.clientX)}
          onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
          onTouchEnd={(e) => handleDragEnd(e.changedTouches[0].clientX)}
          style={{ cursor: "grab", userSelect: "none" }}
        >
          <div
            className="flex transition-transform duration-300"
            style={{
              transform: `translateX(-${current * 100}%)`,
              transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)",
            }}
          >
            {CASE_STUDIES.map((study) => (
              <div
                key={study.id}
                className="w-full flex-shrink-0"
              >
                <div
                  className="grid grid-cols-1 lg:grid-cols-2 rounded-xl overflow-hidden"
                  style={{
                    background: "oklch(0.15 0.013 264)",
                    border: "1px solid oklch(1 0 0 / 10%)",
                    minHeight: "460px",
                  }}
                >
                  {/* Image */}
                  <div className="relative overflow-hidden" style={{ minHeight: "280px" }}>
                    <img
                      src={study.image}
                      alt={study.title}
                      className="w-full h-full object-cover"
                      draggable={false}
                    />
                    <div
                      className="absolute inset-0"
                      style={{ background: "linear-gradient(135deg, oklch(0.10 0.01 264 / 50%), transparent)" }}
                    />
                    {/* Tags overlay */}
                    <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                      {study.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2 py-1 rounded"
                          style={{
                            background: "oklch(0 0 0 / 60%)",
                            backdropFilter: "blur(8px)",
                            color: "oklch(0.85 0.01 264)",
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: "0.6875rem",
                            border: "1px solid oklch(1 0 0 / 15%)",
                          }}
                        >
                          <Tag size={9} className="inline mr-1" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ background: "oklch(0.60 0.20 264)" }}
                        />
                        <span className="section-label" style={{ fontSize: "0.6875rem" }}>사례 연구</span>
                      </div>
                      <h3
                        className="mb-2"
                        style={{
                          fontFamily: "'Space Grotesk', sans-serif",
                          fontWeight: 700,
                          fontSize: "1.5rem",
                          color: "oklch(0.92 0.01 264)",
                          letterSpacing: "-0.02em",
                          lineHeight: 1.2,
                        }}
                      >
                        {study.title}
                      </h3>
                      <p
                        className="mb-4"
                        style={{ color: "oklch(0.60 0.20 264)", fontFamily: "'Inter', sans-serif", fontSize: "0.9375rem" }}
                      >
                        {study.subtitle}
                      </p>
                      <p
                        className="mb-6"
                        style={{ color: "oklch(0.65 0.02 264)", fontFamily: "'Inter', sans-serif", lineHeight: 1.65, fontSize: "0.9375rem" }}
                      >
                        {study.description}
                      </p>

                      {/* Quick Stats */}
                      <div className="grid grid-cols-3 gap-3 mb-6">
                        {[
                          { label: "팀", value: study.team },
                          { label: "기간", value: study.duration },
                          { label: "플랫폼", value: study.platform.split("/")[0].trim() },
                        ].map((s) => (
                          <div
                            key={s.label}
                            className="p-3 rounded-lg text-center"
                            style={{ background: "oklch(0.12 0.01 264)", border: "1px solid oklch(1 0 0 / 8%)" }}
                          >
                            <div style={{ color: "oklch(0.85 0.01 264)", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "0.9375rem" }}>
                              {s.value}
                            </div>
                            <div style={{ color: "oklch(0.55 0.02 264)", fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6875rem", letterSpacing: "0.08em", textTransform: "uppercase", marginTop: "0.125rem" }}>
                              {s.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => !isDragging && setSelected(study)}
                        className="flex items-center gap-2 px-5 py-2.5 rounded font-semibold btn-cobalt text-sm"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        자세히 보기
                        <ExternalLink size={14} />
                      </button>
                      <div className="flex items-center gap-2">
                        <div
                          className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                          style={{ background: "oklch(0.45 0.22 264)", color: "white", fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          {study.author.slice(0, 2)}
                        </div>
                        <div>
                          <div style={{ color: "oklch(0.80 0.01 264)", fontSize: "0.8125rem", fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>
                            {study.author}
                          </div>
                          <div style={{ color: "oklch(0.55 0.02 264)", fontSize: "0.6875rem", fontFamily: "'JetBrains Mono', monospace" }}>
                            {study.authorRole}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-6">
          {/* Dots */}
          <div className="flex items-center gap-2">
            {CASE_STUDIES.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className="transition-all duration-200"
                style={{
                  width: i === current ? "24px" : "8px",
                  height: "8px",
                  borderRadius: "4px",
                  background: i === current ? "oklch(0.45 0.22 264)" : "oklch(0.35 0.015 264)",
                }}
              />
            ))}
          </div>

          {/* Arrows */}
          <div className="flex items-center gap-2">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
              style={{
                background: "oklch(0.18 0.015 264)",
                border: "1px solid oklch(1 0 0 / 10%)",
                color: "oklch(0.75 0.015 264)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "oklch(0.24 0.015 264)";
                e.currentTarget.style.borderColor = "oklch(0.45 0.22 264 / 50%)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "oklch(0.18 0.015 264)";
                e.currentTarget.style.borderColor = "oklch(1 0 0 / 10%)";
              }}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
              style={{
                background: "oklch(0.45 0.22 264)",
                color: "white",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "oklch(0.55 0.22 264)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "oklch(0.45 0.22 264)")}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

// ─── All Cases Grid ───────────────────────────────────────────────────────────
function AllCasesGrid() {
  const [selected, setSelected] = useState<CaseStudy | null>(null);

  return (
    <>
      {selected && <CaseStudyModal study={selected} onClose={() => setSelected(null)} />}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CASE_STUDIES.map((study, i) => (
          <button
            key={study.id}
            onClick={() => setSelected(study)}
            className="xsbd-card rounded-lg overflow-hidden text-left group"
            style={{ animationDelay: `${i * 0.08}s` }}
          >
            <div className="relative h-44 overflow-hidden">
              <img
                src={study.image}
                alt={study.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(to top, oklch(0.15 0.013 264), transparent 60%)" }}
              />
            </div>
            <div className="p-5">
              <div className="flex flex-wrap gap-1.5 mb-3">
                {study.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2 py-0.5 rounded"
                    style={{
                      background: "oklch(0.24 0.015 264)",
                      color: "oklch(0.65 0.02 264)",
                      border: "1px solid oklch(1 0 0 / 8%)",
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.6875rem",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h3
                className="mb-1"
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "1rem", color: "oklch(0.92 0.01 264)" }}
              >
                {study.title}
              </h3>
              <p
                className="text-sm mb-3"
                style={{ color: "oklch(0.60 0.20 264)", fontFamily: "'Inter', sans-serif" }}
              >
                {study.subtitle}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-xs" style={{ color: "oklch(0.55 0.02 264)", fontFamily: "'JetBrains Mono', monospace" }}>
                  <span>{study.team}</span>
                  <span>·</span>
                  <span>{study.duration}</span>
                </div>
                <ArrowRight size={14} style={{ color: "oklch(0.55 0.02 264)", transition: "color 150ms, transform 150ms" }} className="group-hover:text-cobalt-light group-hover:translate-x-1" />
              </div>
            </div>
          </button>
        ))}
      </div>
    </>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function CaseStudies() {
  return (
    <Layout>
      {/* Hero */}
      <section
        className="relative pt-32 pb-16 overflow-hidden"
        style={{ background: "oklch(0.10 0.01 264)" }}
      >
        <div className="absolute inset-0 hex-texture" style={{ opacity: 0.5 }} />
        <div
          className="absolute top-0 right-0 w-80 h-80 rounded-full"
          style={{
            background: "oklch(0.45 0.22 264 / 6%)",
            filter: "blur(80px)",
            transform: "translate(30%, -30%)",
          }}
        />
        <div className="container relative z-10">
          <div className="max-w-2xl">
            <p className="section-label mb-4">사례 연구</p>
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
              실제 프로젝트,<br />
              <span style={{ color: "oklch(0.60 0.20 264)" }}>실제 성과</span>
            </h1>
            <p
              style={{
                color: "oklch(0.65 0.02 264)",
                fontFamily: "'Inter', sans-serif",
                fontSize: "1.0625rem",
                lineHeight: 1.7,
              }}
            >
              XSBD가 완성한 프로젝트들의 도전 과제, 해결 방법, 그리고 측정 가능한 성과를 확인하세요.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Carousel */}
      <section className="container py-16">
        <div className="mb-8">
          <p className="section-label mb-2">주요 사례</p>
          <h2
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "1.75rem",
              color: "oklch(0.92 0.01 264)",
              letterSpacing: "-0.02em",
            }}
          >
            Featured Projects
          </h2>
        </div>
        <CaseStudyCarousel />
      </section>

      {/* All Cases */}
      <section
        className="py-16"
        style={{ background: "oklch(0.13 0.012 264)" }}
      >
        <div className="container">
          <div className="mb-8 cobalt-accent">
            <p className="section-label mb-2">전체 사례</p>
            <h2
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                fontSize: "1.75rem",
                color: "oklch(0.92 0.01 264)",
                letterSpacing: "-0.02em",
              }}
            >
              모든 프로젝트
            </h2>
          </div>
          <AllCasesGrid />
        </div>
      </section>
    </Layout>
  );
}
