// XSBD Investor & Press Center
// Design: Cobalt Command — authoritative investor relations page

import { useState } from "react";
import { Download, ExternalLink, FileText, Award, Handshake, Megaphone, ChevronRight, ArrowRight, Calendar, BookOpen } from "lucide-react";
import Layout from "@/components/Layout";
import { PRESS_RELEASES, REPORTS, STATS } from "@/lib/data";
import { toast } from "sonner";

// ─── Hero ─────────────────────────────────────────────────────────────────────
function InvestorHero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/manus-storage/xsbd-investor-bg_7992fa99.jpg"
          alt=""
          className="w-full h-full object-cover"
          style={{ opacity: 0.4 }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(135deg, oklch(0.08 0.01 264 / 95%), oklch(0.12 0.015 264 / 80%))" }}
        />
        <div className="absolute inset-0 hex-texture" />
      </div>

      <div className="container relative z-10">
        <div className="max-w-2xl">
          <p className="section-label mb-4">투자자 & 언론 센터</p>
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
            투명성과 신뢰를<br />
            <span style={{ color: "oklch(0.60 0.20 264)" }}>기반으로 성장합니다</span>
          </h1>
          <p
            style={{
              color: "oklch(0.65 0.02 264)",
              fontFamily: "'Inter', sans-serif",
              fontSize: "1.0625rem",
              lineHeight: 1.7,
            }}
          >
            XSBD의 성과, 기술 로드맵, 그리고 미래 비전에 대한 상세한 정보를 제공합니다.
            투자자와 언론 관계자를 위한 공식 자료를 이곳에서 확인하세요.
          </p>
        </div>
      </div>
    </section>
  );
}

// ─── Key Metrics ──────────────────────────────────────────────────────────────
function KeyMetrics() {
  const metrics = [
    { label: "완성 프로젝트", value: "7+", desc: "2020년 이후 출시" },
    { label: "동아리 멤버", value: "50+", desc: "현재 활동 중" },
    { label: "오픈소스 도구", value: "3", desc: "MIT 라이선스 공개" },
    { label: "수상 경력", value: "2", desc: "게임 페스티벌 수상" },
  ];

  return (
    <section
      style={{
        background: "oklch(0.14 0.012 264)",
        borderTop: "1px solid oklch(1 0 0 / 8%)",
        borderBottom: "1px solid oklch(1 0 0 / 8%)",
      }}
    >
      <div className="container py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {metrics.map((m, i) => (
            <div
              key={i}
              className="text-center"
              style={{ animation: `fadeInUp 0.4s cubic-bezier(0.23, 1, 0.32, 1) ${i * 0.08}s both` }}
            >
              <div
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700,
                  fontSize: "2.5rem",
                  color: "oklch(0.60 0.20 264)",
                  letterSpacing: "-0.03em",
                  lineHeight: 1,
                }}
              >
                {m.value}
              </div>
              <div
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.875rem",
                  color: "oklch(0.85 0.01 264)",
                  marginTop: "0.375rem",
                }}
              >
                {m.label}
              </div>
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.6875rem",
                  color: "oklch(0.50 0.02 264)",
                  marginTop: "0.25rem",
                }}
              >
                {m.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Reports Download ─────────────────────────────────────────────────────────
function ReportsSection() {
  const typeLabels: Record<string, { label: string; color: string }> = {
    annual: { label: "연간 보고서", color: "oklch(0.60 0.20 264)" },
    whitepaper: { label: "기술 백서", color: "oklch(0.65 0.20 145)" },
    market: { label: "시장 분석", color: "oklch(0.70 0.20 30)" },
  };

  const handleDownload = (title: string) => {
    toast.info(`"${title}" 다운로드가 시작됩니다.`, {
      description: "샘플 데이터입니다. 실제 파일은 준비 중입니다.",
    });
  };

  return (
    <section className="container py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Reports */}
        <div>
          <div className="cobalt-accent mb-8">
            <p className="section-label mb-2">보고서 & 백서</p>
            <h2
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                fontSize: "1.75rem",
                color: "oklch(0.92 0.01 264)",
                letterSpacing: "-0.02em",
              }}
            >
              공식 문서 다운로드
            </h2>
          </div>
          <div className="space-y-4">
            {REPORTS.map((report) => {
              const typeInfo = typeLabels[report.type];
              return (
                <div
                  key={report.id}
                  className="xsbd-card rounded-lg p-5 flex items-start gap-4"
                >
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{
                      background: "oklch(0.45 0.22 264 / 15%)",
                      border: "1px solid oklch(0.45 0.22 264 / 25%)",
                    }}
                  >
                    <FileText size={20} style={{ color: "oklch(0.60 0.20 264)" }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className="text-xs px-2 py-0.5 rounded font-mono"
                        style={{
                          background: `${typeInfo.color}20`,
                          color: typeInfo.color,
                          border: `1px solid ${typeInfo.color}40`,
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: "0.625rem",
                          letterSpacing: "0.05em",
                        }}
                      >
                        {typeInfo.label}
                      </span>
                      <span style={{ color: "oklch(0.50 0.02 264)", fontSize: "0.6875rem", fontFamily: "'JetBrains Mono', monospace" }}>
                        {report.pages}p · {report.size}
                      </span>
                    </div>
                    <h3
                      className="mb-1"
                      style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontWeight: 600,
                        fontSize: "0.9375rem",
                        color: "oklch(0.88 0.01 264)",
                      }}
                    >
                      {report.title}
                    </h3>
                    <p
                      className="text-sm mb-3 line-clamp-2"
                      style={{ color: "oklch(0.60 0.02 264)", fontFamily: "'Inter', sans-serif", lineHeight: 1.5, fontSize: "0.8125rem" }}
                    >
                      {report.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span style={{ color: "oklch(0.50 0.02 264)", fontSize: "0.75rem", fontFamily: "'JetBrains Mono', monospace" }}>
                        {new Date(report.date).toLocaleDateString("ko-KR", { year: "numeric", month: "long" })}
                      </span>
                      <button
                        onClick={() => handleDownload(report.title)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded text-sm font-medium transition-all btn-cobalt"
                        style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.8125rem" }}
                      >
                        <Download size={13} />
                        다운로드
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Press Releases */}
        <div>
          <div className="cobalt-accent mb-8">
            <p className="section-label mb-2">언론 보도</p>
            <h2
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                fontSize: "1.75rem",
                color: "oklch(0.92 0.01 264)",
                letterSpacing: "-0.02em",
              }}
            >
              최신 뉴스 & 발표
            </h2>
          </div>
          <div className="space-y-4">
            {PRESS_RELEASES.map((pr) => {
              const typeIcons: Record<string, React.ReactNode> = {
                press: <Megaphone size={16} style={{ color: "oklch(0.60 0.20 264)" }} />,
                award: <Award size={16} style={{ color: "oklch(0.65 0.20 60)" }} />,
                partnership: <Handshake size={16} style={{ color: "oklch(0.65 0.20 145)" }} />,
              };
              const typeColors: Record<string, string> = {
                press: "oklch(0.60 0.20 264)",
                award: "oklch(0.65 0.20 60)",
                partnership: "oklch(0.65 0.20 145)",
              };
              const typeNames: Record<string, string> = {
                press: "보도자료",
                award: "수상",
                partnership: "파트너십",
              };

              return (
                <div
                  key={pr.id}
                  className="xsbd-card rounded-lg p-5"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{
                        background: `${typeColors[pr.type]}15`,
                        border: `1px solid ${typeColors[pr.type]}30`,
                      }}
                    >
                      {typeIcons[pr.type]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span
                          className="text-xs px-2 py-0.5 rounded font-mono"
                          style={{
                            background: `${typeColors[pr.type]}15`,
                            color: typeColors[pr.type],
                            border: `1px solid ${typeColors[pr.type]}30`,
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: "0.625rem",
                          }}
                        >
                          {typeNames[pr.type]}
                        </span>
                        <span
                          className="flex items-center gap-1"
                          style={{ color: "oklch(0.50 0.02 264)", fontSize: "0.6875rem", fontFamily: "'JetBrains Mono', monospace" }}
                        >
                          <Calendar size={10} />
                          {new Date(pr.date).toLocaleDateString("ko-KR", { year: "numeric", month: "long", day: "numeric" })}
                        </span>
                      </div>
                      <h3
                        className="mb-1.5"
                        style={{
                          fontFamily: "'Space Grotesk', sans-serif",
                          fontWeight: 600,
                          fontSize: "0.9375rem",
                          color: "oklch(0.88 0.01 264)",
                          lineHeight: 1.4,
                        }}
                      >
                        {pr.title}
                      </h3>
                      <p
                        className="text-sm mb-3 line-clamp-2"
                        style={{ color: "oklch(0.60 0.02 264)", fontFamily: "'Inter', sans-serif", lineHeight: 1.5, fontSize: "0.8125rem" }}
                      >
                        {pr.excerpt}
                      </p>
                      <div className="flex items-center justify-between">
                        <span style={{ color: "oklch(0.50 0.02 264)", fontSize: "0.75rem", fontFamily: "'JetBrains Mono', monospace" }}>
                          {pr.source}
                        </span>
                        <button
                          onClick={() => toast.info("전문 보기 기능이 준비 중입니다.")}
                          className="flex items-center gap-1 text-sm transition-colors"
                          style={{ color: "oklch(0.60 0.20 264)", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 500, fontSize: "0.8125rem" }}
                          onMouseEnter={(e) => (e.currentTarget.style.color = "oklch(0.75 0.20 264)")}
                          onMouseLeave={(e) => (e.currentTarget.style.color = "oklch(0.60 0.20 264)")}
                        >
                          전문 보기
                          <ExternalLink size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────
function InvestorContact() {
  return (
    <section
      className="py-20"
      style={{ background: "oklch(0.13 0.012 264)", borderTop: "1px solid oklch(1 0 0 / 8%)" }}
    >
      <div className="container">
        <div className="max-w-2xl mx-auto text-center">
          <p className="section-label mb-4">문의하기</p>
          <h2
            className="mb-4"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
              color: "oklch(0.92 0.01 264)",
              letterSpacing: "-0.02em",
            }}
          >
            투자 및 파트너십 문의
          </h2>
          <p
            className="mb-8"
            style={{ color: "oklch(0.65 0.02 264)", fontFamily: "'Inter', sans-serif", lineHeight: 1.7 }}
          >
            XSBD와의 협력, 투자, 또는 언론 관련 문의는 아래 연락처로 보내주세요.
            48시간 이내에 답변 드리겠습니다.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {[
              { label: "투자자 문의", email: "invest@xsbd.dev", icon: BookOpen },
              { label: "언론 문의", email: "press@xsbd.dev", icon: Megaphone },
            ].map(({ label, email, icon: Icon }) => (
              <div
                key={label}
                className="xsbd-card rounded-lg p-5 text-center"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-3"
                  style={{ background: "oklch(0.45 0.22 264 / 15%)", border: "1px solid oklch(0.45 0.22 264 / 25%)" }}
                >
                  <Icon size={18} style={{ color: "oklch(0.60 0.20 264)" }} />
                </div>
                <div
                  style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, color: "oklch(0.85 0.01 264)", marginBottom: "0.375rem" }}
                >
                  {label}
                </div>
                <button
                  onClick={() => window.location.href = `mailto:${email}`}
                  style={{
                    color: "oklch(0.60 0.20 264)",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.875rem",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: 0,
                    transition: "color 150ms",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "oklch(0.75 0.20 264)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "oklch(0.60 0.20 264)")}
                >
                  {email}
                </button>
              </div>
            ))}
          </div>
          <button
            onClick={() => window.location.href = "mailto:invest@xsbd.dev"}
            className="inline-flex items-center gap-2 px-6 py-3 rounded font-semibold btn-cobalt"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            문의 이메일 보내기
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Investor() {
  return (
    <Layout>
      <InvestorHero />
      <KeyMetrics />
      <ReportsSection />
      <InvestorContact />
    </Layout>
  );
}
