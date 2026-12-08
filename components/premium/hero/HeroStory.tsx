'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/contexts/LanguageContext';
import BrandLink from '@/components/brand/BrandLink';
import { productByKey } from '../infographics/products';
import { CARDS, DEVICE_SLOTS, HeroCard, type CardCopy, type CardId } from './cards';
import { DEVICE, FAN_DROP, FAN_ORDER, fanPose, industryStops, posesAt, ramp, transformOf } from './formations';

/**
 * The home page hero. On a wide screen with motion allowed, the section is tall
 * and its stage stays in view while the cards move from a fan, to a stack, to
 * one grid per industry, and into a device. Everywhere else (phones, small or
 * short windows, reduced motion) nothing is pinned: a still fan, a stack you
 * swipe through by industry, then Curenium on a phone. CSS picks the layout;
 * this query must match the one in app/home.css (the hero section).
 */
const STORY = '(min-width: 900px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)';

/** The CSS variables that place a card in the fan before any script runs. */
function fanVars(id: CardId, i: number) {
  const f = fanPose(id);
  return { '--fx': f.x, '--fy': f.y + FAN_DROP, '--fy0': f.y, '--fz': f.z, '--frx': f.rx, '--fry': f.ry, '--frz': f.rz, '--fs': f.s, '--i': i, '--zi': 100 - Math.abs(FAN_ORDER.indexOf(id) - (FAN_ORDER.length - 1) / 2) * 4 } as CSSProperties;
}

export default function HeroStory() {
  const { t, language } = useLanguage();
  const copy = (id: CardId) => t(`homeDraft.heroStory.cards.${id}`) as unknown as CardCopy;
  const days = t('homeDraft.heroStory.days');
  const industries = t('homeDraft.heroStory.industries');
  const curenium = productByKey('curenium').link;
  const [active, setActive] = useState(0);
  const [slide, setSlide] = useState(0);
  const section = useRef<HTMLElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const indexNav = useRef<HTMLElement>(null);
  const device = useRef<HTMLDivElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const cards = useRef<Partial<Record<CardId, HTMLDivElement | null>>>({});
  const slides = useRef<HTMLDivElement>(null);
  const storyLength = useRef(0);
  const phone = useRef<HTMLDivElement>(null);
  // Cards nobody can see yet are not drawn, which keeps the first page light: the stack shows its first
  // industry until someone swipes or picks another, and the phone fills in as it comes into view.
  const [swiped, setSwiped] = useState(false);
  const [phoneShown, setPhoneShown] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setPhoneShown(true); observer.disconnect(); } }, { rootMargin: '200px 0px' });
    if (phone.current) observer.observe(phone.current);
    return () => observer.disconnect();
  }, []);

  // The scroll story: one passive scroll listener, one write per frame, no React render per frame.
  useEffect(() => {
    const query = matchMedia(STORY);
    let frame = 0;
    let lastActive = -1;
    let geometry = { u: 0, h: 0, top: 0, length: 1, header: 0, introBottom: 0 };

    const measure = () => {
      const el = section.current!;
      const header = parseFloat(getComputedStyle(el).getPropertyValue('--hh')) || 77;
      const stageHeight = innerHeight - header;
      const top = el.getBoundingClientRect().top + scrollY;
      const length = Math.max(1, el.offsetHeight - stageHeight);
      storyLength.current = length;
      geometry = { u: Math.min(innerWidth, 1440) / 100, h: stageHeight / 100, top, length, header, introBottom: intro.current!.offsetTop + intro.current!.offsetHeight };
    };

    const paint = () => {
      frame = 0;
      const { u, h, top, length, header, introBottom } = geometry;
      const scrolled = Math.min(length, Math.max(0, scrollY + header - top));
      const p = scrolled / length;
      const mirror = document.documentElement.dir === 'rtl';
      const poses = posesAt(p, u, h, mirror);
      for (const { id } of CARDS) {
        const el = cards.current[id];
        if (!el) continue;
        el.style.transform = transformOf(poses[id]);
        el.style.opacity = poses[id].o.toFixed(3);
      }
      section.current!.dataset.moving = String(p > 0.004);
      // The words leave at the speed of the page, as if they were not pinned.
      const introEl = intro.current!;
      introEl.style.transform = `translateY(${-scrolled}px)`;
      introEl.style.visibility = scrolled > introBottom ? 'hidden' : '';
      fade(indexNav.current!, Math.min(ramp(p, 0.17, 0.225), 1 - ramp(p, 0.84, 0.875)));
      const devIn = ramp(p, 0.84, 0.91);
      const m = mirror ? -1 : 1;
      device.current!.style.transform = `translate3d(${m * DEVICE.x * u}px,${DEVICE.y * h + (1 - devIn) * 6 * u}px,0) rotateX(${DEVICE.rx}deg) rotateY(${m * DEVICE.ry}deg) rotateZ(${m * DEVICE.rz}deg) scale(${0.92 + devIn * 0.08})`;
      device.current!.style.setProperty('--o', devIn.toFixed(3));
      fade(end.current!, ramp(p, 0.915, 0.965));
      const nearest = industryStops.reduce((best, stop, k) => (Math.abs(p - stop) < Math.abs(p - industryStops[best]) ? k : best), 0);
      if (nearest !== lastActive) { lastActive = nearest; setActive(nearest); }
    };
    const fade = (el: HTMLElement, o: number) => { el.style.opacity = o.toFixed(3); el.style.visibility = o < 0.02 ? 'hidden' : 'visible'; };
    const request = () => { if (!frame) frame = requestAnimationFrame(paint); };
    const resize = () => { measure(); request(); };

    const clear = () => {
      for (const el of Object.values(cards.current)) if (el) { el.style.transform = ''; el.style.opacity = ''; }
      for (const el of [intro.current, indexNav.current, end.current, device.current]) if (el) el.removeAttribute('style');
      section.current?.removeAttribute('data-moving');
    };
    const start = () => {
      measure(); paint();
      addEventListener('scroll', request, { passive: true });
      addEventListener('resize', resize);
    };
    const stop = () => {
      removeEventListener('scroll', request);
      removeEventListener('resize', resize);
      cancelAnimationFrame(frame); frame = 0;
      clear();
    };
    const onChange = () => (query.matches ? start() : stop());
    // Fonts can change the headline's height once they load.
    document.fonts?.ready.then(() => query.matches && resize());
    // Language and direction change the layout too.
    const dirWatch = new MutationObserver(() => query.matches && resize());
    dirWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['dir'] });
    onChange();
    query.addEventListener('change', onChange);
    return () => { query.removeEventListener('change', onChange); dirWatch.disconnect(); stop(); };
  }, []);

  function goTo(k: number) {
    const el = section.current!;
    const header = parseFloat(getComputedStyle(el).getPropertyValue('--hh')) || 77;
    const top = el.getBoundingClientRect().top + scrollY - header;
    scrollTo({ top: top + industryStops[k] * storyLength.current, behavior: 'smooth' });
  }

  // The swipeable stack on phones: the tabs follow the swipe, and a tab moves the stack.
  function onSlides() {
    const el = slides.current!;
    const k = Math.round(Math.abs(el.scrollLeft) / el.clientWidth);
    if (k !== slide) setSlide(k);
    if (!swiped) setSwiped(true);
  }
  function showSlide(k: number) {
    const el = slides.current!;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left: k * el.clientWidth * (language === 'ar' ? -1 : 1), behavior: reduce ? 'auto' : 'smooth' });
    setSlide(k);
    setSwiped(true);
  }

  return (
    <section ref={section} className="hs" aria-labelledby="home-title">
      <div className="hs-stage">
        <div ref={intro} className="hs-intro">
          <h1 id="home-title">{t('homeDraft.hero')}</h1>
          <div className="hs-intro-side">
            <p>{t('homeDraft.support')}</p>
            <div className="quiet-actions">
              <BrandLink href={curenium} target="_blank" rel="noopener noreferrer" compact>{t('homeDraft.stage.curenium.action')}</BrandLink>
              <BrandLink href="/ecosystem" variant="secondary" compact>{t('homeDraft.productsAction')}</BrandLink>
            </div>
          </div>
        </div>

        <p className="sr-only">{t('homeDraft.heroStory.cardsNote')}</p>
        <div className="hs-space" aria-hidden="true">
          {CARDS.map(({ id }, i) => (
            <div key={id} ref={(el) => { cards.current[id] = el; }} className="hc" style={fanVars(id, i)}>
              <div className="hc-card"><HeroCard id={id} copy={copy(id)} days={days} /></div>
            </div>
          ))}
          <div ref={device} className="hs-device">
            <div className="hs-screen">
              <span className="hs-rail"><Image src="/curenium-mark.svg" alt="" width={22} height={22} unoptimized /><i /><i /><i /><i /></span>
              <span className="hs-topbar"><b>Curenium</b><i /><i /></span>
            </div>
            <div className="hs-base"><span /></div>
          </div>
        </div>

        <nav ref={indexNav} className="hs-index" aria-label={t('homeDraft.heroStory.index')}>
          <p>{t('homeDraft.heroStory.index')}</p>
          <ol>
            {industries.map((name, k) => (
              <li key={name}>
                <button type="button" aria-current={k === active || undefined} onClick={() => goTo(k)}>
                  <span className="hs-arrow" aria-hidden="true">→</span>{name}
                </button>
              </li>
            ))}
          </ol>
        </nav>

        <div ref={end} className="hs-end">
          <p>{t('homeDraft.heroStory.live')}</p>
          <BrandLink href={curenium} target="_blank" rel="noopener noreferrer" compact>{t('homeDraft.stage.curenium.action')}</BrandLink>
        </div>
      </div>

      <div className="hs-flow">
        <div className="hs-deck">
          <p className="hs-deck-label">{t('homeDraft.heroStory.index')}</p>
          <div className="hs-tabs">
            {industries.map((name, k) => (
              <button key={name} type="button" aria-pressed={k === slide} onClick={() => showSlide(k)}>{name}</button>
            ))}
          </div>
          <div ref={slides} className="hs-slides" onScroll={onSlides} aria-hidden="true">
            {industries.map((name, k) => (
              <div key={name} className="hs-slide">
                <div className="hs-pile">
                  {(k === 0 || swiped) && CARDS.filter((c) => c.industry === k).slice(0, 4).map(({ id }, j) => (
                    <div key={id} className="hs-pile-card" style={{ '--j': j } as CSSProperties}><HeroCard id={id} copy={copy(id)} days={days} /></div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="hs-closing">
          <div ref={phone} className="hs-phone" aria-hidden="true">
            <span className="hs-phone-top"><Image src="/curenium-mark.svg" alt="" width={20} height={20} unoptimized /><b>Curenium</b></span>
            {phoneShown && DEVICE_SLOTS.slice(0, 3).map((id) => <div key={id} className="hs-phone-card"><HeroCard id={id} copy={copy(id)} days={days} /></div>)}
          </div>
          <div>
            <p>{t('homeDraft.heroStory.live')}</p>
            <BrandLink href={curenium} target="_blank" rel="noopener noreferrer" compact>{t('homeDraft.stage.curenium.action')}</BrandLink>
          </div>
        </div>
      </div>
    </section>
  );
}
