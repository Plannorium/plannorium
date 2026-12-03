'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Sun, Moon, Linkedin, Instagram } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import PlannoriumWordmark from '@/components/brand/PlannoriumWordmark';
import BrandLink from '@/components/brand/BrandLink';
import { productByKey, showcaseKeys } from './infographics/products';
import '@/app/home.css';

export function QuietNavbar({ light, toggleTheme }: { light: boolean; toggleTheme: () => void }) {
  const { t, language, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const companyLinks = [
    { label: t('navigation.links.about'), href: '/about' },
    { label: t('footer.companyLinks.vision'), href: '/vision' },
    { label: t('refresh.team'), href: '/team' },
    { label: t('refresh.brand'), href: '/brand' },
  ];
  const links = [
    { label: t('navigation.links.products'), href: '/#products' },
    { label: t('refresh.roadmap'), href: '/roadmap' },
    { label: t('refresh.industries'), href: '/industries' },
    { label: t('navigation.links.blog'), href: '/blog' },
  ];
  return <header className="quiet-header" onKeyDown={e => { if (e.key === 'Escape') { setOpen(false); e.currentTarget.querySelector('details')?.removeAttribute('open'); } }}>
    <a className="quiet-skip" href="#main">{t('homeDraft.skip')}</a>
    <nav className="quiet-nav" aria-label={t('homeDraft.navigation')}>
      <Link href="/" className="quiet-wordmark"><PlannoriumWordmark /></Link>
      <div className="quiet-desktop-links">{links.map(l => <Link key={l.href} href={l.href}>{l.label}</Link>)}<details className="company-dropdown"><summary>{t('refresh.company')}</summary><div>{companyLinks.map(l => <Link key={l.href} href={l.href}>{l.label}</Link>)}</div></details></div>
      <div className="quiet-controls">
        <BrandLink href="/#contact" compact className="quiet-header-cta">
          {language === 'ar' ? 'تواصل معنا' : 'Contact us'}
        </BrandLink>
        <button onClick={toggleTheme} aria-label={t(light ? 'homeDraft.dark' : 'homeDraft.light')}>{light ? <Moon size={18} /> : <Sun size={18} />}</button>
        <button lang={language === 'en' ? 'ar' : 'en'} onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}>{t('homeDraft.language')}</button>
        <button className="quiet-menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="quiet-menu" aria-label={t(open ? 'homeDraft.closeMenu' : 'homeDraft.openMenu')}>{open ? <X size={22} /> : <Menu size={22} />}</button>
      </div>
    </nav>
    {open && <nav id="quiet-menu" className="quiet-menu" aria-label={t('homeDraft.navigation')} onKeyDown={e => { if (e.key === 'Escape') { setOpen(false); e.currentTarget.querySelector('details')?.removeAttribute('open'); } }}>
      {[...links,...companyLinks].map(l => <Link onClick={() => setOpen(false)} key={l.href} href={l.href}>{l.label}</Link>)}
      <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--line)' }}>
        <BrandLink href="/#contact" compact onClick={() => setOpen(false)}>
          {language === 'ar' ? 'تواصل معنا' : 'Contact us'}
        </BrandLink>
      </div>
    </nav>}
  </header>;
}

/** X's own mark: lucide still ships the old bird. */
function XMark() {
  return <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>;
}

const socialLinks = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/plannorium/', icon: <Linkedin size={20} aria-hidden="true" /> },
  { name: 'X', href: 'https://x.com/plannorium', icon: <XMark /> },
  { name: 'Instagram', href: 'https://www.instagram.com/plannorium/', icon: <Instagram size={20} aria-hidden="true" /> },
];

export function QuietFooter() {
  const { t } = useLanguage();
  const groups = [
    {
      title: t('footer.sections.company'),
      links: [
        { href: '/about', label: t('footer.companyLinks.about') },
        { href: '/team', label: t('refresh.team') },
        { href: '/careers', label: t('footer.companyLinks.careers') },
        { href: '/vision', label: t('footer.companyLinks.vision') },
        { href: '/roadmap', label: t('refresh.roadmap') },
        { href: '/blog', label: t('footer.companyLinks.blog') },
      ],
    },
    {
      title: t('footer.sections.more'),
      links: [
        { href: '/ecosystem', label: t('footer.companyLinks.ecosystem') },
        { href: '/industries', label: t('refresh.industries') },
        { href: '/brand', label: t('refresh.brand') },
        { href: '/manifesto', label: t('footer.companyLinks.manifesto') },
      ],
    },
    {
      title: t('footer.sections.legal'),
      links: ['privacy', 'terms', 'compliance', 'security'].map(key => ({
        href: `/${key}`,
        label: t(`footer.legalLinks.${key}`),
      })),
    },
  ];
  return (
    <footer className="quiet-footer">
      <div className="quiet-footer-top">
        <div className="quiet-footer-company">
          <Link href="/" className="quiet-wordmark"><PlannoriumWordmark /></Link>
          <p>{t('footer.tagline')}</p>
          <ul>
            <li><a href={`mailto:${t('footer.infoEmail')}`} dir="ltr">{t('footer.infoEmail')}</a></li>
            <li><a href={`mailto:${t('footer.supportEmail')}`} dir="ltr">{t('footer.supportEmail')}</a></li>
            <li><a href="tel:+447463244507" dir="ltr" aria-label={`${t('footer.phone')}: +44 7463 244507`}>+44 7463 244507</a></li>
          </ul>
        </div>
        <nav className="quiet-footer-products" aria-labelledby="footer-products">
          <h2 id="footer-products">{t('footer.sections.products')}</h2>
          <ul>{showcaseKeys.map(key => {
            const product = productByKey(key);
            return <li key={key}><a href={product.link} target="_blank" rel="noopener noreferrer"><span>{t(`homeDraft.stage.${key}.name`)}</span> <small>{t(`productStatus.${product.status}`)}</small></a></li>;
          })}</ul>
        </nav>
        {groups.map(group => (
          <nav key={group.title} aria-label={group.title}>
            <h2>{group.title}</h2>
            <ul>{group.links.map(link => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}</ul>
          </nav>
        ))}
      </div>
      <div className="quiet-footer-bottom">
        <p>{t('footer.copyright')}</p>
        <p>{t('footer.address')}</p>
        <ul>{socialLinks.map(link => <li key={link.name}><a href={link.href} target="_blank" rel="noopener noreferrer" aria-label={`Plannorium · ${link.name} (${t('footer.newTab')})`}>{link.icon}</a></li>)}</ul>
      </div>
    </footer>
  );
}

/** The same footer for the two pages (ecosystem, manifesto) that only have a dark design. */
export function DarkPageFooter() {
  return <div className="quiet-home" data-theme="dark"><QuietFooter /></div>;
}
