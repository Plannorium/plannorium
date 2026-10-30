'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import PlannoriumWordmark from '@/components/brand/PlannoriumWordmark';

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
        <button onClick={toggleTheme} aria-label={t(light ? 'homeDraft.dark' : 'homeDraft.light')}>{light ? <Moon size={18} /> : <Sun size={18} />}</button>
        <button lang={language === 'en' ? 'ar' : 'en'} onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}>{t('homeDraft.language')}</button>
        <button className="quiet-menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="quiet-menu" aria-label={t(open ? 'homeDraft.closeMenu' : 'homeDraft.openMenu')}>{open ? <X size={22} /> : <Menu size={22} />}</button>
      </div>
    </nav>
    {open && <nav id="quiet-menu" className="quiet-menu" aria-label={t('homeDraft.navigation')} onKeyDown={e => { if (e.key === 'Escape') { setOpen(false); e.currentTarget.querySelector('details')?.removeAttribute('open'); } }}>{[...links,...companyLinks].map(l => <Link onClick={() => setOpen(false)} key={l.href} href={l.href}>{l.label}</Link>)}</nav>}
  </header>;
}

export function QuietFooter() {
  const { t } = useLanguage();
  const groups = [
    { title: t('footer.sections.company'), links: ['about', 'vision', 'manifesto', 'careers', 'blog', 'ecosystem'].map(key => ({ href: `/${key}`, label: t(`footer.companyLinks.${key}`) })) },
    { title: t('footer.sections.legal'), links: ['privacy', 'terms', 'compliance', 'security'].map(key => ({ href: `/${key}`, label: t(`footer.legalLinks.${key}`) })) },
  ];
  groups[0].links.push(...(['roadmap','team','industries','brand'] as const).map(key => ({href:`/${key}`,label:t(`refresh.${key}`)})));
  return <footer className="quiet-footer"><div className="quiet-footer-top">
    <div><Link href="/" className="quiet-wordmark"><PlannoriumWordmark /></Link><p>{t('footer.tagline')}</p><Link href="/#contact">{t('homeDraft.contact')}</Link></div>
    {groups.map(g => <div key={g.title}><h2>{g.title}</h2><ul>{g.links.map(l => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul></div>)}
  </div><div className="quiet-footer-bottom"><span>{t('footer.copyright')}</span><div><p>{t('footer.legalName')}</p>{(t('footer.addressLines') as string[]).map(line => <p key={line}>{line}</p>)}</div></div></footer>;
}
