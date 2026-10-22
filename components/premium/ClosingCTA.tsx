"use client";

import BrandLink from '@/components/brand/BrandLink';
import PlannoriumWordmark from '@/components/brand/PlannoriumWordmark';
import { useLanguage } from '@/contexts/LanguageContext';

export default function ClosingCTA() {
  const { t } = useLanguage();
  return (
    <section className="brand-closing relative py-24 md:py-36 bg-obsidian border-t border-white/10">
      <div className="container px-6 mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-12">
          <div className="max-w-3xl">
            <PlannoriumWordmark className="text-xl font-display font-bold text-[#E9E5DC] mb-10" />
            <h2 className="text-5xl md:text-7xl font-display font-medium text-[#E9E5DC] tracking-tighter leading-[1.05] mb-6">{t('story.brand.closingTitle')}<br /><span className="text-brand">{t('story.brand.closingAccent')}</span></h2>
            <p className="max-w-xl text-base md:text-lg text-mercury/70 leading-relaxed">{t('story.closing.subtitle')}</p>
          </div>
          <div className="flex flex-col items-start gap-3 lg:pb-1 shrink-0">
            <BrandLink href="/#products">{t('story.closing.ctaPrimary')}</BrandLink>
            <BrandLink href="mailto:info@plannorium.com" variant="secondary">{t('story.closing.ctaSecondary')}</BrandLink>
          </div>
        </div>
      </div>
    </section>
  );
}
