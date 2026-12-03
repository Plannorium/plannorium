'use client';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Check, Circle, HeartPulse, FileSignature, BookOpen, ShoppingBag, Linkedin, Instagram } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import SiteShell from './SiteShell';
import MeshBand from './MeshBand';
import PlannoriumWordmark from '@/components/brand/PlannoriumWordmark';
import { productByKey } from './infographics/products';

type Route = 'roadmap' | 'team' | 'industries' | 'vision' | 'brand';
type Member = { name: string; role: string; image?: string; social?: {linkedin?:string; instagram?:string} };
const portraits = [
  ['/team-mustapha.png', '/asif.png', '/usman.png'],
  ['/bello.png'],
  ['/martyna-kostrowicka.png', '/wisdom-odeh.png', '/humayl.png'],
  ['/Ahmed-guettaf-upscaled.png', '/gavin-duffy.png']
];
export default function CompanyPage({ page }: { page: Route }) {
  const { t } = useLanguage();
  const headings = { roadmap:t('refresh.roadmapTitle'), team:t('refresh.teamTitle'), industries:t('refresh.industriesTitle'), vision:t('refresh.visionTitle'), brand:t('refresh.brandTitle') };
  const descriptions = { roadmap:t('refresh.roadmapBody'), team:t('team.supporting'), industries:t('refresh.industriesBody'), vision:t('about.belief.desc'), brand:t('refresh.brandBody') };
  const groupNames = [t('team.leadershipHeading'),t('team.engineeringHeading'),t('team.productHeading'),t('team.qaHeading')];
  const members: Member[][] = [t('team.leadership'),t('team.engineering'),t('team.product'),t('team.qa')];
  const roadmap = t('roadmap.items').map(item => {
    const status = item.product ? productByKey(item.product).status : null;
    return { text: item.text, when: status ? t(`productStatus.${status}`) : item.when, launched: status === 'available' };
  });
  const industryKeys = ['curenium','sign','aenex','fabrin'] as const;
  const icons = [HeartPulse,FileSignature,BookOpen,ShoppingBag];
  return <SiteShell><div className={`company-page company-page-${page}`}>
    <header className="company-intro"><Link href="/" className="quiet-text-link">{t('refresh.back')}<span aria-hidden="true">↗</span></Link><p className="company-eyebrow">{page === 'vision' ? t('footer.companyLinks.vision') : t(`refresh.${page}`)}</p><h1>{headings[page]}</h1><p>{descriptions[page]}</p></header>
    {page === 'roadmap' && <div className="roadmap-groups">{[
      { label:t('refresh.built'), items:roadmap.filter((item,i) => i === 0 || item.launched) },
      { label:t('refresh.progress'), items:roadmap.slice(1,-1).filter(item => !item.launched) },
      { label:t('refresh.next'), items:roadmap.slice(-1) },
    ].map((group, i) => <section key={group.label}><h2>{i === 0 ? <Check size={22} aria-hidden="true" /> : <Circle size={18} aria-hidden="true" />}{group.label}</h2><ol>{group.items.map(item => <li key={item.text}><p>{item.when}: {item.text}</p></li>)}</ol></section>)}</div>}
    {page === 'team' && <div className="people-groups">{members.map((group,i) => <section key={groupNames[i]}><h2>{groupNames[i]}</h2><div className="people-grid">{group.map((person,j) => <article key={person.name}><div className="portrait"><Image src={person.image || portraits[i]?.[j]} alt={person.name} width={480} height={560} sizes="(max-width:600px) 90vw, 400px" /></div><h3>{person.name}</h3><p>{person.role}</p><div className="people-socials">{person.social?.linkedin && <a href={person.social.linkedin} aria-label={`${person.name} · LinkedIn`}><Linkedin size={20} aria-hidden="true" /></a>}{person.social?.instagram && <a href={person.social.instagram} aria-label={`${person.name} · Instagram`}><Instagram size={20} aria-hidden="true" /></a>}</div></article>)}</div></section>)}</div>}
    {page === 'industries' && <div className="industry-stories">{industryKeys.map((key,i) => { const copy=t(`story.products.${key}`);const Icon=icons[i];const meta=productByKey(key);return <section key={key}><div className="industry-story-heading"><Icon size={36} strokeWidth={1.3} aria-hidden="true" /><p>{copy.label}</p><h2>{copy.headline}</h2><p>{copy.audience}</p><span className="quiet-status">{t(`productStatus.${meta.status}`)}</span></div><div className="industry-story-copy"><h3>{t('ecosystem.today')}</h3><p>{copy.problem}</p><h3>{t('ecosystem.withPlannorium')}</h3><p>{copy.solution}</p><ul>{copy.items.map(item=><li key={item}>{item}</li>)}</ul><a className="quiet-text-link" href={meta.link}>{t('homeDraft.learnMore')} · {copy.product}<ArrowUpRight size={16} aria-hidden="true" /></a></div></section>;})}</div>}
    {page === 'vision' && <><section className="vision-problem"><h2>{t('about.problem.title')}</h2><p>{t('about.problem.desc1')}</p><div className="principle-grid">{t('about.problem.points').map(point=><article key={point.title}><h3>{point.title}</h3><p>{point.desc}</p></article>)}</div></section><MeshBand className="vision-belief"><h2>{t('about.belief.title')}</h2><p>{t('homeDraft.whyCopy')}</p></MeshBand><section className="vision-pillars"><h2>{t('story.pillars.tagline')}</h2><div className="principle-grid">{t('story.pillars.items').map((item,i)=><article key={item.title}><span className="principle-number" aria-hidden="true">{String(i+1).padStart(2,'0')}</span><h3>{item.title}</h3><p>{item.desc}</p></article>)}</div></section></>}
    {page === 'brand' && <><div className="brand-specimen" aria-label={t('footer.brand')}><PlannoriumWordmark /><div className="brand-palette" aria-hidden="true"><span /><span /><span /></div></div><div className="brand-principles">{t('refresh.brandPrinciples').map(item=><section key={item.title}><h2>{item.title}</h2><p>{item.body}</p></section>)}</div></>}
    <div className="company-end"><Link href="/#contact" className="quiet-text-link">{t('homeDraft.contact')}<ArrowUpRight size={18} aria-hidden="true" /></Link><Link href={page==='team'?'/about':page==='vision'?'/brand':'/vision'} className="quiet-text-link">{page==='team'?t('footer.companyLinks.about'):page==='vision'?t('refresh.brand'):t('homeDraft.visionAction')}<ArrowUpRight size={18} aria-hidden="true" /></Link></div>
  </div></SiteShell>;
}
