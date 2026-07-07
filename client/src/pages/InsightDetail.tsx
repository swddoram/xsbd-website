// XSBD Insight Detail Page
// Design: Cobalt Command — article reading experience

import { Link, useParams } from "wouter";
import { ArrowLeft, Clock, Calendar, Tag, ChevronRight } from "lucide-react";
import Layout from "@/components/Layout";
import { INSIGHTS } from "@/lib/data";

export default function InsightDetail() {
  const params = useParams<{ id: string }>();
  const insight = INSIGHTS.find((i) => i.id === params.id);

  if (!insight) {
    return (
      <Layout>
        <div className="container pt-40 pb-20 text-center">
          <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", color: "oklch(0.92 0.01 264)", fontSize: "2rem" }}>
            포스트를 찾을 수 없습니다
          </h1>
          <Link href="/insights">
            <a className="inline-flex items-center gap-2 mt-6 btn-cobalt px-5 py-2.5 rounded" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              <ArrowLeft size={16} />
              인사이트로 돌아가기
            </a>
          </Link>
        </div>
      </Layout>
    );
  }

  const related = INSIGHTS.filter((i) => i.id !== insight.id && (i.category === insight.category || i.author === insight.author)).slice(0, 3);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative pt-24 pb-0 overflow-hidden">
        <div className="relative h-80 md:h-[420px]">
          <img src={insight.image} alt={insight.title} className="w-full h-full object-cover" />
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(to bottom, oklch(0.10 0.01 264 / 40%), oklch(0.10 0.01 264 / 85%) 70%, oklch(0.10 0.01 264))",
            }}
          />
        </div>
      </section>

      {/* Article */}
      <section className="container pb-20 -mt-20 relative z-10">
        <div className="max-w-2xl">
          {/* Back */}
          <Link href="/insights">
            <a
              className="inline-flex items-center gap-2 mb-8 text-sm transition-colors"
              style={{ color: "oklch(0.60 0.20 264)", fontFamily: "'Inter', sans-serif" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "oklch(0.75 0.20 264)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "oklch(0.60 0.20 264)")}
            >
              <ArrowLeft size={14} />
              인사이트로 돌아가기
            </a>
          </Link>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            <span
              className="px-2 py-1 rounded text-xs"
              style={{
                background: "oklch(0.45 0.22 264 / 20%)",
                color: "oklch(0.60 0.20 264)",
                border: "1px solid oklch(0.45 0.22 264 / 30%)",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.6875rem",
                letterSpacing: "0.05em",
              }}
            >
              {insight.category}
            </span>
            {insight.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 rounded text-xs flex items-center gap-1"
                style={{
                  background: "oklch(0.24 0.015 264)",
                  color: "oklch(0.65 0.02 264)",
                  border: "1px solid oklch(1 0 0 / 8%)",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.6875rem",
                }}
              >
                <Tag size={9} />
                {tag}
              </span>
            ))}
          </div>

          {/* Title */}
          <h1
            className="mb-6"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
              color: "oklch(0.92 0.01 264)",
              letterSpacing: "-0.025em",
              lineHeight: 1.2,
            }}
          >
            {insight.title}
          </h1>

          {/* Author & Meta */}
          <div
            className="flex items-center gap-4 pb-6 mb-8"
            style={{ borderBottom: "1px solid oklch(1 0 0 / 8%)" }}
          >
            <div
              className="w-11 h-11 rounded-full flex items-center justify-center font-bold"
              style={{ background: "oklch(0.45 0.22 264)", color: "white", fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.875rem" }}
            >
              {insight.authorAvatar}
            </div>
            <div className="flex-1">
              <div style={{ color: "oklch(0.85 0.01 264)", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: "0.9375rem" }}>
                {insight.author}
              </div>
              <div style={{ color: "oklch(0.55 0.02 264)", fontFamily: "'JetBrains Mono', monospace", fontSize: "0.75rem" }}>
                {insight.authorRole}
              </div>
            </div>
            <div className="flex items-center gap-4 text-xs" style={{ color: "oklch(0.55 0.02 264)", fontFamily: "'JetBrains Mono', monospace" }}>
              <span className="flex items-center gap-1">
                <Calendar size={11} />
                {new Date(insight.date).toLocaleDateString("ko-KR", { year: "numeric", month: "long", day: "numeric" })}
              </span>
              <span className="flex items-center gap-1">
                <Clock size={11} />
                {insight.readTime}
              </span>
            </div>
          </div>

          {/* Content */}
          <div
            style={{
              color: "oklch(0.78 0.012 264)",
              fontFamily: "'Inter', sans-serif",
              fontSize: "1rem",
              lineHeight: 1.8,
            }}
          >
            {insight.content.split("\n\n").map((para, i) => {
              if (para.startsWith("## ")) {
                return (
                  <h2
                    key={i}
                    className="mt-8 mb-4"
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontWeight: 700,
                      fontSize: "1.375rem",
                      color: "oklch(0.92 0.01 264)",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {para.replace("## ", "")}
                  </h2>
                );
              }
              return (
                <p key={i} className="mb-5">
                  {para}
                </p>
              );
            })}
          </div>

          {/* Tags Footer */}
          <div
            className="mt-10 pt-8 flex flex-wrap gap-2"
            style={{ borderTop: "1px solid oklch(1 0 0 / 8%)" }}
          >
            {insight.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 rounded text-sm"
                style={{
                  background: "oklch(0.18 0.015 264)",
                  color: "oklch(0.70 0.015 264)",
                  border: "1px solid oklch(1 0 0 / 10%)",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section
          className="py-16"
          style={{ background: "oklch(0.13 0.012 264)", borderTop: "1px solid oklch(1 0 0 / 8%)" }}
        >
          <div className="container">
            <div className="flex items-center justify-between mb-8">
              <h2
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700,
                  fontSize: "1.375rem",
                  color: "oklch(0.92 0.01 264)",
                }}
              >
                관련 인사이트
              </h2>
              <Link href="/insights">
                <a
                  className="flex items-center gap-1 text-sm"
                  style={{ color: "oklch(0.60 0.20 264)", fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  전체 보기
                  <ChevronRight size={14} />
                </a>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {related.map((r) => (
                <Link key={r.id} href={`/insights/${r.id}`}>
                  <a className="xsbd-card rounded-lg overflow-hidden block group">
                    <div className="h-36 overflow-hidden">
                      <img
                        src={r.image}
                        alt={r.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4">
                      <span
                        className="text-xs"
                        style={{ color: "oklch(0.60 0.20 264)", fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6875rem" }}
                      >
                        {r.category}
                      </span>
                      <h3
                        className="mt-1 line-clamp-2"
                        style={{
                          fontFamily: "'Space Grotesk', sans-serif",
                          fontWeight: 700,
                          fontSize: "0.9375rem",
                          color: "oklch(0.85 0.01 264)",
                          lineHeight: 1.4,
                        }}
                      >
                        {r.title}
                      </h3>
                    </div>
                  </a>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
}
