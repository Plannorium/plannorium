'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/contexts/LanguageContext';
import PremiumNavbar from '@/components/premium/PremiumNavbar';
import PremiumFooter from '@/components/premium/PremiumFooter';
import BrandLink from '@/components/brand/BrandLink';
import HomeProductMark, { homeProductLinks } from '@/components/premium/HomeProductMark';
import './home.css';

type Product = { name: string; desc: string; tag: string };

export default function Home() {
  const { t } = useLanguage();
  const [light, setLight] = useState(false);
  const products = t('about.ecosystem.products') as Product[];
  return <div className="quiet-home" data-theme={light ? 'light' : 'dark'}>
    <PremiumNavbar quiet light={light} toggleTheme={() => setLight(!light)} />
    <main id="main">
      <section className="quiet-hero" aria-labelledby="home-title">
        <a className="quiet-launch" href={homeProductLinks[0].href}>{t('hero.launch')}<span aria-hidden="true">↗</span></a>
        <h1 id="home-title">{t('homeDraft.hero')}</h1>
        <p className="quiet-support">{t('homeDraft.support')}</p>
        <div className="quiet-actions"><BrandLink href="#products" compact>{t('homeDraft.productsAction')}</BrandLink><a className="quiet-text-link" href={homeProductLinks[0].href}>{t('hero.launchCta')}<span aria-hidden="true">↗</span></a></div>
        <ul className="quiet-family" aria-label={t('homeDraft.family')}>{products.map((p, i) => <li key={homeProductLinks[i].key}><a href={`#product-${homeProductLinks[i].key}`}><HomeProductMark index={i} /><span>{p.name}</span></a></li>)}</ul>
      </section>

      <section id="products" className="quiet-products" aria-labelledby="products-title">
        <div className="quiet-section-heading"><h2 id="products-title">{t('homeDraft.productsTitle')}</h2><p>{t('homeDraft.productsIntro')}</p></div>
        <div className="quiet-product-grid">{products.map((p, i) => <article key={homeProductLinks[i].key} id={`product-${homeProductLinks[i].key}`} className={`quiet-product ${i === 0 ? 'quiet-product-lead' : ''}`}>
          <div className="quiet-product-copy"><HomeProductMark index={i} /><p className="quiet-status">{t(`homeDraft.statuses.${homeProductLinks[i].status}`)}</p><h3>{p.name}</h3><p className="quiet-description">{p.desc}</p><a className="quiet-text-link" href={homeProductLinks[i].href} aria-label={`${t('homeDraft.learnMore')} · ${p.name}`}>{t('homeDraft.learnMore')}<span aria-hidden="true">↗</span></a></div>
          {i === 0 && <figure className="quiet-preview"><div className="quiet-preview-crop"><Image src="https://curenium.plannorium.com/curenium-og-v2.jpg" alt={t('homeDraft.previewAlt')} width={1200} height={630} unoptimized loading="lazy" /></div><figcaption>{t('homeDraft.previewCaption')}</figcaption></figure>}
        </article>)}</div>
      </section>

      <section id="how-it-works" className="quiet-connects quiet-band" aria-labelledby="connects-title">
        <div className="quiet-section-heading"><h2 id="connects-title">{t('homeDraft.connectsTitle')}</h2><p>{t('homeDraft.connectsLine1')}<br />{t('homeDraft.connectsLine2')}</p></div>
        <div className="quiet-connection" role="img" aria-label={t('homeDraft.connectsDiagram')}><div className="quiet-identity"><HomeProductMark index={2} /><span>{products[2].name}</span></div><div className="quiet-branches">{[0, 1, 3, 4].map(i => <div key={i}><HomeProductMark index={i} /><span>{products[i].name}</span></div>)}</div></div>
      </section>
      <section className="quiet-why quiet-band" aria-labelledby="why-title"><h2 id="why-title">{t('homeDraft.whyTitle')}</h2><p>{t('homeDraft.whyCopy')}</p><Link className="quiet-text-link" href="/vision">{t('homeDraft.visionAction')}<span aria-hidden="true">→</span></Link></section>
      <section className="quiet-closing quiet-band" aria-labelledby="closing-title"><h2 id="closing-title">{t('homeDraft.closingTitle')}</h2><p>{t('homeDraft.closingCopy')}</p><div className="quiet-actions"><BrandLink href={homeProductLinks[0].href} compact>{t('hero.launchCta')}</BrandLink><a className="quiet-text-link" href="mailto:info@plannorium.com">{t('homeDraft.contact')}<span aria-hidden="true">↗</span></a></div></section>
    </main>
    <PremiumFooter quiet />
  </div>;
}
