'use client';

import Link from 'next/link';
import Image from 'next/image';
import { HeartPulse, MessagesSquare, Files, FileSignature, Fingerprint, BookOpen, CalendarDays, ShoppingBag, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import BrandLink from '@/components/brand/BrandLink';
import HomeProductMark, { homeProductLinks } from '@/components/premium/HomeProductMark';
import SiteShell from '@/components/premium/SiteShell';
import MeshBand from '@/components/premium/MeshBand';
import InquiryContact from '@/components/premium/InquiryContact';

export type LatestPost = { slug: string; date: string; title: string; image: string };
const flowIcons = [HeartPulse, MessagesSquare, Files, FileSignature, Fingerprint, BookOpen, CalendarDays, ShoppingBag];
export default function Home({ posts }: { posts: LatestPost[] }) {
  const { t, language } = useLanguage();
  const products = t('about.ecosystem.products');
  const titles = t('refresh.blogTitles');
  const showcase = products.map((product, index) => ({ product, index, meta: homeProductLinks[index] })).filter(({ meta }) => meta.key !== 'id');
  return (
    <SiteShell>
      {/* Merged Split Hero: Left (Positioning & Action) + Right (Portfolio Family) */}
      <section className="hero-split-section" aria-labelledby="home-title">
        {/* Left Column: Positioning & Mission */}
        <div className="hero-split-copy">
          <h1 id="home-title">{t('homeDraft.hero')}</h1>
          <p className="quiet-support">{t('homeDraft.support')}</p>

          <div className="quiet-actions">
            <BrandLink href="#how-it-works" compact>
              {t('homeDraft.productsAction')}
            </BrandLink>
            <a
              className="quiet-text-link"
              href={homeProductLinks[0].href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t('hero.launchCta')}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        {/* Right Column: Family Portfolio */}
        <div id="products" className="hero-split-portfolio">
          <div className="hero-portfolio-header">
            <span className="section-eyebrow">PORTFOLIO</span>
            <h2>{t('homeDraft.productsTitle')}</h2>
            <p>{t('homeDraft.productsIntro')}</p>
          </div>

          <div className="hero-catalog-grid">
            {showcase.map(({ product: p, index: i }) => (
              <article
                key={homeProductLinks[i].key}
                id={`product-${homeProductLinks[i].key}`}
                className="hero-catalog-card"
              >
                <div className="catalog-card-header">
                  <HomeProductMark index={i} />
                  <div className="catalog-item-status-pill">
                    <span className="status-indicator-dot" aria-hidden="true" />
                    <span className="quiet-status">
                      {t(`homeDraft.statuses.${homeProductLinks[i].status}`)}
                    </span>
                  </div>
                </div>

                <div className="catalog-card-body">
                  <h3>{p.name}</h3>
                  <p className="catalog-card-desc">{p.desc}</p>
                  <a
                    className="quiet-text-link"
                    href={homeProductLinks[i].href}
                    aria-label={`${t('homeDraft.learnMore')} · ${p.name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t('homeDraft.learnMore')}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="workflow-section" aria-labelledby="flow-title">
      <ul className="workflow-flow">{flowIcons.map((Icon, i) => <li key={i}><span className="workflow-orb"><Icon size={28} strokeWidth={1.4} aria-hidden="true" /></span><span>{t('refresh.flowLabels')[i]}</span></li>)}</ul>
      <div className="workflow-copy"><h2 id="flow-title">{t('refresh.flowTitle')}</h2><p>{t('refresh.flowBody')}</p></div>
      <div className="account-note"><Fingerprint size={30} strokeWidth={1.4} aria-hidden="true" /><div><h3>{t('homeDraft.connectsTitle')}</h3><p>{t('homeDraft.connectsLine1')} {t('homeDraft.connectsLine2')}</p></div></div>
    </section>
    <MeshBand className="home-vision"><h2>{t('homeDraft.whyTitle')}</h2><p>{t('homeDraft.whyCopy')}</p><Link className="quiet-text-link" href="/vision">{t('homeDraft.visionAction')}<span aria-hidden="true">→</span></Link></MeshBand>
    <section className="home-explore"><div><h2>{t('refresh.journey')}</h2><p>{t('refresh.journeyBody')}</p></div><div className="explore-links">{([
      { route: 'roadmap' as const,    title: t('refresh.roadmap'),    body: t('refresh.roadmapBody') },
      { route: 'team' as const,       title: t('refresh.team'),       body: t('refresh.teamTitle') },
      { route: 'industries' as const, title: t('refresh.industries'), body: t('refresh.industriesBody') },
      { route: 'brand' as const,      title: t('refresh.brand'),      body: t('refresh.brandBody') },
    ]).map(({ route, title, body }) => <Link href={`/${route}`} key={route}><div className="explore-link-text"><span className="explore-link-title">{title}</span><span className="explore-link-body">{body}</span></div><ArrowUpRight size={20} aria-hidden="true" /></Link>)}</div></section>
    <section className="latest-section" aria-labelledby="latest-title"><div className="latest-heading"><h2 id="latest-title">{t('refresh.latest')}</h2><Link href="/blog" className="quiet-text-link">{t('refresh.viewBlog')}<span aria-hidden="true">→</span></Link></div><p className="article-language">{t('refresh.articleLanguage')}</p><div className="latest-grid">{posts.map(post => <article key={post.slug}><Link href={`/blog/${post.slug}`} className="article-art" tabIndex={-1} aria-hidden="true"><Image src={post.image} alt="" fill sizes="(max-width: 600px) calc(100vw - 48px), (max-width: 1280px) 30vw, 379px" /></Link><time dateTime={new Date(post.date).toISOString().slice(0,10)}>{new Intl.DateTimeFormat(language, {dateStyle:'medium',timeZone:'Africa/Lagos'}).format(new Date(post.date))}</time><h3><Link href={`/blog/${post.slug}`}>{(titles[post.slug as keyof typeof titles] ?? post.title)}</Link></h3><Link href={`/blog/${post.slug}`} className="quiet-text-link" aria-label={`${t('refresh.readBlog')}: ${(titles[post.slug as keyof typeof titles] ?? post.title)}`}>{t('refresh.readBlog')}<span aria-hidden="true">→</span></Link></article>)}</div></section>
      <InquiryContact />
    </SiteShell>
  );
}
