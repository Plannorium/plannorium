"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Check,
  Layers,
  MousePointer,
  ShieldCheck,
  Sparkles,
  Type,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import SiteShell from "@/components/premium/SiteShell";
import PlannoriumWordmark, {
  PlannoriumMark,
} from "@/components/brand/PlannoriumWordmark";
import { SignMark } from "@/components/brand/SignMark";
import BrandLink, { BrandDirection } from "@/components/brand/BrandLink";
import HomeProductMark from "@/components/premium/HomeProductMark";
import { productByKey } from "@/components/premium/infographics/products";

interface BrandPrinciple {
  title: string;
  body: string;
}

export default function BrandClient() {
  const { t, language } = useLanguage();
  const isRtl = language === "ar";

  const brandPrinciples =
    (t("refresh.brandPrinciples") as BrandPrinciple[]) || [];
  const products =
    (t("about.ecosystem.products") as Array<{
      key: string;
      name: string;
      desc: string;
      tag: string;
    }>) || [];

  return (
    <SiteShell>
      <div className="brand-shell" dir={isRtl ? "rtl" : "ltr"}>
        {/* Header Intro */}
        <header className="brand-intro">
          <Link href="/" className="quiet-text-link">
            {t("refresh.back") || (isRtl ? "العودة للرئيسية" : "Back to home")}
            <span aria-hidden="true">↗</span>
          </Link>

          <p className="company-eyebrow">
            {isRtl ? "التصميم وقصة العلامة" : "DESIGN AND BRAND STORY"}
          </p>

          <h1>{t("refresh.brandTitle")}</h1>
          <p className="brand-intro-subtitle">{t("refresh.brandBody")}</p>

          {/* Jump Navigation Pills */}
          <nav className="brand-jump-nav" aria-label="Brand sections">
            <a href="#mark" className="brand-nav-pill">
              {isRtl ? "العلامة والرمز" : "The Mark"}
            </a>
<a href="#action-shape" className="brand-nav-pill">
              {isRtl ? "شكل الزر والإجراء" : "Action Shape"}
            </a>
            <a href="#ecosystem" className="brand-nav-pill">
              {isRtl ? "عائلة المنتجات" : "Product Suite"}
            </a>
            <a href="#principles" className="brand-nav-pill">
              {isRtl ? "المبادئ" : "Principles"}
            </a>
          </nav>
        </header>

        {/* Section 1: The Master Mark Specimen */}
        <section
          id="mark"
          className="brand-section-band"
          aria-labelledby="mark-heading"
        >
          <div className="brand-section-heading">
            <span className="section-eyebrow">
              {isRtl ? "العلامة والرمز" : "THE MASTER MARK"}
            </span>
            <h2 id="mark-heading">
              {isRtl
                ? "حرف P جزء من اسم بلانوريوم."
                : "The P is part of the name."}
            </h2>
            <p>
              {isRtl
                ? "العلامة مدمجة في الاسم وليست رمزاً منفصلاً يسبقه. تمنح أعمدتها الثلاثة المتكررة المنظومة إيقاعاً هندسياً مشتركاً."
                : "The master mark is the capital P inside the wordmark itself, not a separate standalone icon placed before another P. Its repeated vertical bars establish a shared rhythm across every product."}
            </p>
          </div>

          <div className="brand-specimen-stage">
            <div className="brand-specimen-display">
              <PlannoriumWordmark className="brand-large-wordmark" />
            </div>

            <div className="brand-blueprint-grid">
              <div className="brand-blueprint-card">
                <div className="blueprint-mark-wrap">
                  <PlannoriumMark className="blueprint-mark" />
                </div>
                <div className="blueprint-notes">
                  <h4>{isRtl ? "الهندسة والنسب" : "Geometry & Rhythm"}</h4>
                  <p>
                    {isRtl
                      ? "شبكة 70 × 100 بنسبة ارتفاع 100. عمودان خارجيان محايدان يحملان لون النص، وعمود أوسط زمردي (#10B981) بنهايات مستديرة (rx=4)."
                      : "70 × 100 coordinate box, cap height 100. Two neutral bars inherit text color (currentColor) with a signature emerald (#10B981) center bar."}
                  </p>
                </div>
              </div>

              <div className="brand-blueprint-card">
                <div className="blueprint-rule-list">
                  <div className="blueprint-rule">
                    <span className="rule-dot" aria-hidden="true" />
                    <div>
                      <strong>
                        {isRtl ? "بدون تكرار حرف P" : "No Redundant P"}
                      </strong>
                      <span>
                        {isRtl
                          ? "العلامة هي حرف P في الكلمة، ولا يوضع رمز P منفصل قبل كلمة Plannorium."
                          : "The mark stands in for the letter P. Never append a separate P before the word."}
                      </span>
                    </div>
                  </div>
                  <div className="blueprint-rule">
                    <span className="rule-dot" aria-hidden="true" />
                    <div>
                      <strong>
                        {isRtl ? "استجابة هادئة للسمة" : "Theme Responsive"}
                      </strong>
                      <span>
                        {isRtl
                          ? "تتغير الأعمدة المحايدة تلقائياً مع السمة الفاتحة والداكنة بينما يبقى العمود الزمردي ثابتاً."
                          : "Neutral bars adapt to dark or light canvas while the emerald bar stays steadfast."}
                      </span>
                    </div>
                  </div>
                  <div className="blueprint-rule">
                    <span className="rule-dot" aria-hidden="true" />
                    <div>
                      <strong>
                        {isRtl
                          ? "لاحقة المنتجات الهادئة"
                          : "Quiet Suffix Lockup"}
                      </strong>
                      <span>
                        {isRtl
                          ? "تضاف أسماء المنتجات مثل ID أو Sign بوزن أرق وبشفافية 60% للحفاظ على هدوء الهوية."
                          : "Product identifiers (e.g. ID, Sign) appear with lighter weight and 60% opacity."}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>


        {/* Section 3: The Signature Action Shape */}
        <section
          id="action-shape"
          className="brand-section-band"
          aria-labelledby="action-heading"
        >
          <div className="brand-section-heading">
            <span className="section-eyebrow">
              {isRtl ? "شكل الإجراء والزر" : "THE DISTINCTIVE EDGE"}
            </span>
            <h2 id="action-heading">
              {isRtl
                ? "بداية مستقيمة ونهاية مستديرة."
                : "Straight leading edge, rounded trailing end."}
            </h2>
            <p>
              {isRtl
                ? "يبدأ الزر الأساسي بزاوية مستقيمة منضبطة (6px) وينتهي بغطاء مستدير واسع. يحمل مؤشر الاتجاه الخاص DNA العلامة نفسه من ثلاثة خطوط مستديرة."
                : "The primary button starts with a restrained 6px corner and ends in a broad rounded cap. Its direction glyph consists of two rounded vertical strokes and a rounded open arrow, projecting momentum forward."}
            </p>
          </div>

          <div className="brand-action-stage">
            <div className="brand-action-demo-row">
              <div className="action-demo-item">
                <span className="action-demo-label">
                  {isRtl ? "الزر الأساسي (Primary)" : "Primary Action"}
                </span>
                <BrandLink href="#action-shape">
                  {isRtl ? "اكتشف المنتجات" : "Explore Products"}
                </BrandLink>
              </div>

              <div className="action-demo-item">
                <span className="action-demo-label">
                  {isRtl ? "الحجم المدمج (Compact)" : "Compact Size"}
                </span>
                <BrandLink href="#action-shape" compact>
                  {isRtl ? "متابعة" : "Get Started"}
                </BrandLink>
              </div>

              <div className="action-demo-item">
                <span className="action-demo-label">
                  {isRtl ? "الاتجاه للأسفل (Dropdown)" : "Menu Direction"}
                </span>
                <BrandLink href="#action-shape" compact direction="down">
                  {isRtl ? "خيارات القائمة" : "Company"}
                </BrandLink>
              </div>
            </div>

            <div className="brand-action-anatomy">
              <div className="anatomy-item">
                <h4>6px Leading Edge</h4>
                <p>
                  {isRtl
                    ? "زاوية رصينة تثبت الزر في مسار القراءة ولا تشتت العين."
                    : "Anchors the action to the reading grid without looking like a floating bubble."}
                </p>
              </div>
              <div className="anatomy-item">
                <h4>Rounded Trailing Cap</h4>
                <p>
                  {isRtl
                    ? "انحناء كامل في الطرف يعطي إحساساً بالحركة والانطلاق للأمام."
                    : "A full semi-circular end cap that projects momentum and intent."}
                </p>
              </div>
              <div className="anatomy-item">
                <h4>Brand Direction Glyph</h4>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    marginTop: "8px",
                  }}
                >
                  <BrandDirection />
                  <span style={{ fontSize: "13px", color: "var(--muted)" }}>
                    {isRtl
                      ? "خطان مستديران وسهم مفتوح"
                      : "Two rounded strokes + open arrow"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Product Family Architecture */}
        <section
          id="ecosystem"
          className="brand-section-band"
          aria-labelledby="family-heading"
        >
          <div className="brand-section-heading">
            <span className="section-eyebrow">
              {isRtl ? "عائلة المنتجات" : "FAMILY ARCHITECTURE"}
            </span>
            <h2 id="family-heading">
              {isRtl
                ? "علامة شركة واحدة. خمس أدوات متخصصة."
                : "One company mark. Five focused tools."}
            </h2>
            <p>
              {isRtl
                ? "تحتفظ كل أداة بهويتها وشعارها المستقل، مع الاشتراك في القواعد الهندسية للخطوط المستديرة والأسطح المحايدة وحساب الدخول الموحد."
                : "Each product solves a specific high-stakes operational workflow, unified by the shared stroke grammar and single sovereign identity."}
            </p>
          </div>

          <div className="brand-family-grid">
            {products.map((p) => {
              const meta = productByKey(p.key);
              return (
                <div key={meta.key} className="brand-family-card">
                  <div className="family-card-mark-wrap">
                    <HomeProductMark product={meta.key} />
                  </div>
                  <div className="family-card-body">
                    <div className="family-card-header">
                      <h3>{p.name}</h3>
                      <span className="family-card-tag">{p.tag}</span>
                    </div>
                    <p className="family-card-desc">{p.desc}</p>
                    <div className="family-card-footer">
                      <span
                        className="status-indicator-dot"
                        aria-hidden="true"
                      />
                      <span className="quiet-status">
                        {t(`productStatus.${meta.status}`)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section 5: The Brand Principles */}
        <section
          id="principles"
          className="brand-section-band"
          aria-labelledby="principles-heading"
        >
          <div className="brand-section-heading">
            <span className="section-eyebrow">
              {isRtl ? "المبادئ التصميمية" : "DESIGN PRINCIPLES"}
            </span>
            <h2 id="principles-heading">
              {isRtl ? "الركائز الثلاث للتصميم." : "The Three Anchors."}
            </h2>
            <p>
              {isRtl
                ? "معايير توجيهية نلتزم بها في كل شاشة، وكل تدفق عمل، وكل منتج نطلقه."
                : "Guiding standards that preserve clarity across every interface, interaction, and system we ship."}
            </p>
          </div>

          <div className="brand-principles-list">
            {brandPrinciples.map((item, idx) => (
              <div key={item.title} className="brand-principle-row">
                <div className="principle-num-col">
                  <span className="principle-index">0{idx + 1}</span>
                </div>
                <div className="principle-content-col">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 6: Editorial Voice & Craft */}
        <section className="brand-section-band">
          <div className="brand-voice-card">
            <span className="section-eyebrow">
              {isRtl ? "الصوت التحريري" : "EDITORIAL VOICE"}
            </span>
            <h2>
              {isRtl
                ? "نكتب كزميل عمل مفيد وموثوق."
                : "Write like a useful colleague."}
            </h2>
            <p>
              {isRtl
                ? "نسمّي المهمة بدقة، ونوضح ما يحدث، ونبيّن ما يحتاج المستخدم لفعله. نتجنب الادعاءات التقنية المبالغة، ومصطلحات الذكاء الاصطناعي الغامضة، والمبالغات غير المثبتة."
                : "Name the task, what happens, and what someone needs to do. We avoid invented technical prestige, generic AI language, and stock superlatives. Technology should prove its value through usefulness, not hollow claims."}
            </p>
            <div className="voice-principles-row">
              <div className="voice-item">
                <Check size={16} className="voice-check" aria-hidden="true" />
                <span>
                  {isRtl ? "لغة مباشرة وملموسة" : "Plain, concrete wording"}
                </span>
              </div>
              <div className="voice-item">
                <Check size={16} className="voice-check" aria-hidden="true" />
                <span>
                  {isRtl
                    ? "إجراءات تعافٍ واضحة عند الخطأ"
                    : "Actionable error recovery"}
                </span>
              </div>
              <div className="voice-item">
                <Check size={16} className="voice-check" aria-hidden="true" />
                <span>
                  {isRtl
                    ? "أدلة موثقة قبل أي تصريح أمني"
                    : "Verified claims only"}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Company End Links */}
        <div className="company-end">
          <Link href="/#contact" className="quiet-text-link">
            {t("homeDraft.contact")}
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
          <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
            <Link href="/vision" className="quiet-text-link">
              {t("homeDraft.visionAction")}
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <Link href="/about" className="quiet-text-link">
              {t("footer.companyLinks.about") ||
                (isRtl ? "عن بلانوريوم" : "About Plannorium")}
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <Link href="/roadmap" className="quiet-text-link">
              {t("refresh.roadmap")}
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
