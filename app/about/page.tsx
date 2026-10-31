"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import SiteShell from "@/components/premium/SiteShell";
import BrandLink from "@/components/brand/BrandLink";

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

  const problemPoints = (t("about.problem.points") as Point[]) || [];
  const commitments = (t("about.commitments.items") as Commitment[]) || [];
  const threeActs = (t("about.threeActs.acts") as Act[]) || [];
  const closingPillars = (t("about.closing.pillars") as string[]) || [];

  return (
    <SiteShell>
      <div className="about-shell" dir={isRtl ? "rtl" : "ltr"}>
        {/* Hero Band */}
        <header className="about-hero-band">
          <div className="about-back-nav">
            <Link href="/" className="quiet-text-link">
              <ArrowLeft
                size={15}
                className={`transition-transform ${isRtl ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
              <span>{t("about.backToHome") || (isRtl ? "العودة للرئيسية" : "Return Home")}</span>
            </Link>
          </div>

          <div>
            <span className="section-eyebrow">
              {isRtl ? "عن بلانوريوم" : "ABOUT PLANNORIUM"}
            </span>
          </div>

          <h1>
            {t("about.hero.title")}{" "}
            <span style={{ color: "#10B981" }}>{t("about.hero.titleAccent")}</span>
          </h1>

          <p className="about-hero-subtext">
            {t("about.hero.subtext")}
          </p>

          <div className="about-hero-actions">
            <BrandLink href="/vision" compact>
              {t("homeDraft.visionAction") || (isRtl ? "اقرأ رؤيتنا" : "Read our vision")}
            </BrandLink>
            <Link href="/team" className="quiet-text-link">
              <span>{t("refresh.teamLink") || (isRtl ? "تعرّف على الفريق" : "Meet the team")}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
            <Link href="/roadmap" className="quiet-text-link">
              <span>{t("refresh.roadmap") || (isRtl ? "خارطة الطريق" : "Roadmap")}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </header>

        {/* Section: The Observation */}
        <section className="about-section-band" aria-labelledby="observation-heading">
          <div className="about-section-heading">
            <span className="section-eyebrow">
              {isRtl ? "الملاحظة" : "THE OBSERVATION"}
            </span>
            <h2 id="observation-heading">
              {t("about.problem.headline") || t("about.problem.title")}
            </h2>
          </div>

          <div className="about-split-editorial">
            <div className="about-editorial-lead">
              <p>{t("about.problem.desc1")}</p>
              <p>{t("about.problem.desc2")}</p>
            </div>

            <div className="about-observation-list">
              {problemPoints.map((point, i) => (
                <div key={i} className="about-observation-item">
                  <h4>{point.title}</h4>
                  <p>{point.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section: Where It Begins (Healthcare & Curenium) */}
        <section className="about-section-band" aria-labelledby="healthcare-heading">
          <div className="about-section-heading">
            <span className="section-eyebrow">
              {isRtl ? "من أين نبدأ" : "WHERE IT BEGINS"}
            </span>
            <h2 id="healthcare-heading">
              {t("about.healthcare.headline")}
            </h2>
            <p>{t("about.healthcare.desc1")}</p>
            <p style={{ marginTop: "12px" }}>{t("about.healthcare.desc2")}</p>
          </div>

          <div className="about-narrative-card">
            <blockquote>
              &ldquo;{t("about.curenium.callout") || (isRtl ? "الهدف ليس إجبار ممارسي الرعاية الصحية على تعلم نظام معقد آخر، بل جعل العمل نفسه يبدو أبسط وأوضح." : "The goal isn't to make healthcare workers learn another complicated system. The goal is to make the work itself feel simpler.")}&rdquo;
            </blockquote>
            <p>
              {t("about.curenium.subtext")}
            </p>
            <div style={{ marginTop: "24px" }}>
              <a href="https://curenium.com" target="_blank" rel="noopener noreferrer" className="quiet-text-link">
                {isRtl ? "زيارة كورينيوم" : "Visit Curenium"}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* Section: Operating Principles (The Plannorium Way) */}
        <section className="about-section-band" aria-labelledby="principles-heading">
          <div className="about-section-heading">
            <span className="section-eyebrow">
              {isRtl ? "المبادئ التشغيلية" : "OPERATING PRINCIPLES"}
            </span>
            <h2 id="principles-heading">{t("about.commitments.title")}</h2>
            <p>
              {isRtl
                ? "المعايير التي توجه كل سطر برمجي وكل قرار نتخذه في تصميم منتجاتنا."
                : "The standards that guide every line of code, interaction, and product decision we make."}
            </p>
          </div>

          <div className="about-principles-grid">
            {commitments.map((c, i) => (
              <article key={i} className="about-principle-item">
                <span className="about-principle-num">0{i + 1}</span>
                <h3>{c.rule}</h3>
                <p>{c.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Section: The Story in Three Acts */}
        <section className="about-section-band" aria-labelledby="acts-heading">
          <div className="about-section-heading">
            <span className="section-eyebrow">
              {t("about.threeActs.title") || (isRtl ? "القصة في ثلاثة فصول" : "THE STORY IN THREE ACTS")}
            </span>
            <h2 id="acts-heading">
              {isRtl ? "قصة التطور في ثلاثة فصول" : "The Story in Three Acts"}
            </h2>
            <p>
              {isRtl
                ? "كيف نتنقل من التحديات التشغيلية المعقدة إلى منظومة برمجية مترابطة وهادئة."
                : "How we move from solving targeted high-stakes operational friction to establishing a cohesive, connected software family."}
            </p>
          </div>

          <div className="about-acts-grid">
            {threeActs.map((act, i) => (
              <article key={i} className="about-act-item">
                <span className="about-act-eyebrow">
                  {isRtl ? `الفصل 0${i + 1}` : `ACT 0${i + 1}`}
                </span>
                <h3>
                  {act.titleLine1 || act.title}
                  {act.titleLine2 && <div>{act.titleLine2}</div>}
                </h3>
                <p>{act.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Closing Ambient Band */}
        <section className="about-section-band">
          <div className="about-closing-band">
            <span className="section-eyebrow">
              {t("about.closing.tagline") || (isRtl ? "الطموح" : "THE AMBITION")}
            </span>
            <h2>
              {t("about.closing.headline")}
            </h2>
            <p>
              {t("about.closing.subtext")}
            </p>

            {closingPillars.length > 0 && (
              <div className="about-triad-pills">
                {closingPillars.map((pillar, i) => (
                  <span key={i} className="about-triad-pill">
                    {pillar}
                  </span>
                ))}
              </div>
            )}

            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: "20px" }}>
              <BrandLink href="/ecosystem" compact>
                {t("about.closing.ctaEcosystem") || (isRtl ? "استكشف المنظومة" : "Explore Ecosystem")}
              </BrandLink>
              <Link href="/roadmap" className="quiet-text-link">
                {t("refresh.roadmap") || (isRtl ? "خارطة الطريق" : "Roadmap")}
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
              <Link href="/manifesto" className="quiet-text-link">
                {t("about.closing.ctaManifesto") || (isRtl ? "البيان" : "Manifesto")}
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </SiteShell>
  );
}