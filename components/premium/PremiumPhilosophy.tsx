"use client";

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { PlannoriumMark } from '@/components/brand/PlannoriumWordmark';
import { useLanguage } from '@/contexts/LanguageContext';

/** A single story beat: the company mark opens into its name as the visitor scrolls. */
export default function PremiumPhilosophy() {
  const { t } = useLanguage();
  const section = useRef<HTMLElement>(null);
  const letters = useRef<HTMLSpanElement>(null);
  const [letterWidth, setLetterWidth] = useState(0);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const markX = useTransform(scrollYProgress, [0.04, 0.5], [letterWidth / 2, 0]);
  const reveal = useTransform(scrollYProgress, [0.12, 0.52], ['inset(0 100% 0 0)', 'inset(0 0% 0 0)']);
  const letterX = useTransform(scrollYProgress, [0.12, 0.52], [-28, 0]);
  const lineScale = useTransform(scrollYProgress, [0, 0.65], [0, 1]);

  useEffect(() => {
    const element = letters.current;
    if (!element) return;
    const observer = new ResizeObserver(() => setLetterWidth(element.getBoundingClientRect().width));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const principles = t('story.brand.principles') as { title: string; body: string }[];
  return (
    <section id="philosophy" ref={section} className={`brand-story ${reducedMotion ? 'brand-story-static' : ''}`} aria-labelledby="brand-belief">
      <div className="brand-story-stage">
        <div className="brand-story-inner">
          <div className="brand-story-topline">
            <span className="brand-eyebrow">{t('story.brand.eyebrow')}</span>
            <span className="brand-story-note"><span />{t('story.brand.note')}</span>
          </div>

          <div className="brand-reveal" dir="ltr" role="img" aria-label="Plannorium">
            <motion.span className="brand-reveal-mark" style={reducedMotion ? undefined : { x: markX }}>
              <PlannoriumMark />
            </motion.span>
            <motion.span ref={letters} aria-hidden="true" className="brand-reveal-letters" style={reducedMotion ? undefined : { clipPath: reveal, x: letterX }}>lannorium</motion.span>
          </div>

          <div className="brand-story-rule"><motion.span style={reducedMotion ? undefined : { scaleX: lineScale }} /></div>
          <div className="brand-belief-row">
            <h2 id="brand-belief">{t('story.brand.title')} <span>{t('story.brand.titleAccent')}</span></h2>
            <p>{t('story.brand.body')}</p>
          </div>
          <div className="brand-principles">
            {principles.map((principle, i) => <div className="brand-principle" key={principle.title}>
              <span className={`brand-principle-bar brand-principle-bar-${i}`} aria-hidden="true" />
              <div><h3>{principle.title}</h3><p>{principle.body}</p></div>
            </div>)}
          </div>
        </div>
      </div>
    </section>
  );
}
