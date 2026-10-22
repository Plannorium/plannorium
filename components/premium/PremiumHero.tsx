"use client";

import Image from 'next/image';
import BrandLink from '@/components/brand/BrandLink';
import { useLanguage } from '@/contexts/LanguageContext';

export default function PremiumHero() {
  const { t } = useLanguage();
  return (
    <section className="relative min-h-[720px] lg:min-h-screen max-h-[1200px] 2xl:max-h-[1400px] w-full flex items-center justify-center overflow-hidden bg-obsidian pt-28 pb-20">
      <div className="absolute inset-0 z-0">
        <Image src="/hero-global-landscape.png" alt="" fill priority sizes="100vw" className="object-cover object-center" />
        <div className="absolute inset-0 bg-linear-to-b from-obsidian/80 via-obsidian/65 to-obsidian" />
      </div>
      <div className="hero-content container relative z-10 px-5 lg:px-6 mx-auto text-center">
        <p className="brand-eyebrow mb-8 inline-flex items-center gap-3">
          <span className="hero-keystone" aria-hidden="true"><i /><i /><i /></span>
          {t('story.brand.heroEyebrow')}
        </p>
        <h1 className="text-[2.75rem] md:text-7xl lg:text-8xl xl:text-[7rem] font-display font-bold text-white mb-8 tracking-tighter leading-[0.98]">
          {t('hero.headline')}<br /><span className="text-brand">{t('hero.headlineAccent')}</span>
        </h1>
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-mercury/80 mb-10 leading-relaxed">{t('hero.subtext')}</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <BrandLink href="/#products">{t('hero.ctaExplore')}</BrandLink>
          <BrandLink href="/#how-it-works" variant="secondary" direction="down">{t('hero.ctaShowcase')}</BrandLink>
        </div>
      </div>
    </section>
  );
}
