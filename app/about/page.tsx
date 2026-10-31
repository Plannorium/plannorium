"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import SiteShell from "@/components/premium/SiteShell";
import HomeProductMark, { homeProductLinks } from "@/components/premium/HomeProductMark";

interface Stat {
  value: string;
  label: string;
}

interface Point {
  title: string;
  desc: string;
}

interface Act {
  act: string;
  title: string;
  titleLine1?: string;
  titleLine2?: string;
  desc: string;
}

interface Commitment {
  rule: string;
  desc: string;
}

export default function AboutPage() {
  const { t, language } = useLanguage();
  const isRtl = language === "ar";

  const stats = (t("about.stats") as Stat[]) || [];
  const problemPoints = (t("about.problem.points") as Point[]) || [];
  const commitments = (t("about.commitments.items") as Commitment[]) || [];
  const threeActs = (t("about.threeActs.acts") as Act[]) || [];
  const closingPillars = (t("about.closing.pillars") as string[]) || [];

  return (
    <SiteShell>
      <div className="about-shell" dir={isRtl ? "rtl" : "ltr"}>
        {/* Header Intro */}
        <header className="about-intro">
          <Link href="/" className="quiet-text-link" style={{ marginBottom: "24px" }}>
            <ArrowLeft
              size={15}
              className={`transition-transform ${isRtl ? "rotate-180" : ""}`}
            />
            {t("about.backToHome") || (isRtl ? "العودة للرئيسية" : "Back to Home")}
          </Link>

          <span className="section-eyebrow">
            {isRtl ? "عن بلانوريوم" : "ABOUT PLANNORIUM"}
          </span>

          <h1 style={{ fontSize: "clamp(38px, 5.2vw, 68px)", lineHeight: 1.08, letterSpacing: "-0.04em", margin: "16px 0 24px", color: "var(--ink)" }}>
            {t("about.hero.title")}{" "}
            <span style={{ color: "#10B981" }}>{t("about.hero.titleAccent")}</span>
          </h1>

          <p style={{ fontSize: "20px", color: "var(--muted)", lineHeight: 1.65, maxWidth: "780px" }}>
            {t("about.hero.subtext")}
          </p>

          <div style={{ marginTop: "28px", display: "flex", gap: "16px", flexWrap: "wrap" }}>
            <Link href="/team" className="quiet-text-link">
              {t("refresh.teamLink") || (isRtl ? "تعرّف على الفريق" : "Meet the team")}
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
            <Link href="/vision" className="quiet-text-link">
              {t("homeDraft.visionAction") || (isRtl ? "اقرأ رؤيتنا" : "Read our vision")}
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </header>

        {/* Guiding Metrics */}
        {stats.length > 0 && (
          <div className="about-metrics">
            {stats.map((stat, i) => (
              <div key={i} className="about-metric-tile">
                <div className="about-metric-value">{stat.value}</div>
                <div className="about-metric-label">{stat.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* 01 — The Problem */}
        <section className="about-section-band" aria-labelledby="problem-heading">
          <div className="about-section-heading">
            <span className="section-eyebrow">01 · THE PROBLEM</span>
            <h2 id="problem-heading">{t("about.problem.title")}</h2>
            <p>{t("about.problem.desc1")}</p>
          </div>

          <div className="about-card-grid">
            {problemPoints.map((point, i) => (
              <article key={i} className="about-card">
                <div>
                  <span className="act-num">0{i + 1}</span>
                  <h3>{point.title}</h3>
                </div>
                <p>{point.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 02 — The Evolution (Three Acts) */}
        <section className="about-section-band" aria-labelledby="evolution-heading">
          <div className="about-section-heading">
            <span className="section-eyebrow">
              {t("about.threeActs.number") || "02"} · {t("about.threeActs.title") || "THE EVOLUTION"}
            </span>
            <h2 id="evolution-heading">
              {isRtl ? "قصة التطور في ثلاثة فصول" : "The Story in Three Acts"}
            </h2>
            <p>
              {isRtl
                ? "كيف نتنقل من التحديات السريرية والتشغيلية المحددة إلى منظومة مترابطة وموثوقة."
                : "How we move from solving targeted high-stakes operational friction to establishing a cohesive, connected software family."}
            </p>
          </div>

          <div className="about-card-grid">
            {threeActs.map((act, i) => (
              <article key={i} className="about-card">
                <div>
                  <div className="act-num">{act.act}</div>
                  <h3>
                    {act.titleLine1 || act.title}
                    {act.titleLine2 && <div>{act.titleLine2}</div>}
                  </h3>
                </div>
                <p>{act.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 03 — Operating Commitments */}
        <section className="about-section-band" aria-labelledby="commitments-heading">
          <div className="about-section-heading">
            <span className="section-eyebrow">03 · PRINCIPLES</span>
            <h2 id="commitments-heading">{t("about.commitments.title")}</h2>
            <p>{t("about.commitments.desc")}</p>
          </div>

          <div className="about-card-grid-2">
            {commitments.map((c, i) => (
              <article key={i} className="about-card">
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
                  <CheckCircle2 size={18} style={{ color: "#10B981", flexShrink: 0 }} aria-hidden="true" />
                  <h3 style={{ margin: 0 }}>{c.rule}</h3>
                </div>
                <p>{c.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Closing & Call to Action */}
        <section className="about-section-band" style={{ textAlign: "center" }}>
          <span className="section-eyebrow">{t("about.closing.tagline")}</span>
          <h2 style={{ fontSize: "clamp(32px, 4vw, 54px)", letterSpacing: "-0.04em", margin: "16px auto", maxWidth: "800px" }}>
            {t("about.closing.headline")}
          </h2>
          <p style={{ color: "var(--muted)", fontSize: "19px", maxWidth: "640px", margin: "0 auto 36px", lineHeight: 1.7 }}>
            {t("about.closing.subtext")}
          </p>

          {closingPillars.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "10px", marginBottom: "40px" }}>
              {closingPillars.map((pillar, i) => (
                <span
                  key={i}
                  style={{
                    padding: "6px 16px",
                    borderRadius: "9999px",
                    background: "var(--panel)",
                    border: "1px solid var(--line)",
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "var(--ink)",
                  }}
                >
                  {pillar}
                </span>
              ))}
            </div>
          )}

          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "24px" }}>
            <Link href="/ecosystem" className="quiet-text-link" style={{ fontSize: "16px" }}>
              {t("about.closing.ctaEcosystem") || (isRtl ? "استكشف المنظومة" : "Explore the ecosystem")}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/roadmap" className="quiet-text-link" style={{ fontSize: "16px" }}>
              {t("refresh.roadmap") || (isRtl ? "خارطة الطريق" : "Roadmap")}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/manifesto" className="quiet-text-link" style={{ fontSize: "16px" }}>
              {t("about.closing.ctaManifesto") || (isRtl ? "البيان" : "Manifesto")}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
