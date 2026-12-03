'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent } from 'react';
import { Pause, Play } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTheme } from '@/contexts/ThemeContext';
import BrandLink from '@/components/brand/BrandLink';
import HomeProductMark from './HomeProductMark';
import { productByKey, showcaseKeys, type ShowcaseKey } from './infographics/products';

const views = ['film', 'till', 'record', 'chat', 'phones'] as const;
type View = (typeof views)[number];

/** Seven seconds a turn. The film is two turns long, so it is seen whole. */
const TURN = 7000;
const PHONE = '(max-width: 600px)';

/** What the stage shows, in order, when nobody has touched it. */
const turns: { product: ShowcaseKey; view: View }[] = [
  ...views.map((view) => ({ product: 'curenium' as const, view })),
  ...showcaseKeys.slice(1).map((product) => ({ product, view: 'film' as const })),
];

function useMedia(query: string, onServer: boolean) {
  return useSyncExternalStore(
    (onChange) => {
      const media = matchMedia(query);
      media.addEventListener('change', onChange);
      return () => media.removeEventListener('change', onChange);
    },
    () => matchMedia(query).matches,
    () => onServer,
  );
}

function savesData() {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
  return connection?.saveData === true;
}

/** A still with its own crop for phones. The frame sets the size, so nothing jumps. */
function Still({ name, alt, active, first = false }: { name: string; alt: string; active: boolean; first?: boolean }) {
  return (
    <picture className="stage-still" data-active={active}>
      <source media={PHONE} srcSet={`/showcase/${name}-phone.webp`} width={960} height={720} />
      {/* Already sized and compressed for both layouts, so it skips the image optimiser. */}
      <img src={`/showcase/${name}.webp`} alt={active ? alt : ''} width={1600} height={900} decoding="async" fetchPriority={first ? 'high' : 'auto'} />
    </picture>
  );
}

function Film({ playing, shown, onBlocked }: { playing: boolean; shown: boolean; onBlocked: () => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const [mounted, setMounted] = useState(false);
  const [started, setStarted] = useState(false);
  const phone = useMedia(PHONE, false);
  const name = phone ? 'curenium-loop-phone' : 'curenium-loop';
  if (playing && !mounted) setMounted(true);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    if (playing) element.play().catch((error: DOMException) => { if (error.name === 'NotAllowedError') onBlocked(); });
    else element.pause();
  }, [playing, mounted, name, onBlocked]);

  if (!mounted) return null;
  return (
    <video
      key={name}
      ref={video}
      className="stage-film"
      data-active={shown && started}
      width={phone ? 960 : 1280}
      height={720}
      poster={`/showcase/curenium-poster${phone ? '-phone' : ''}.webp`}
      preload="none"
      muted
      loop
      playsInline
      aria-hidden="true"
      tabIndex={-1}
      onPlaying={() => setStarted(true)}
    >
      <source src={`/showcase/${name}.webm`} type="video/webm" />
      <source src={`/showcase/${name}.mp4`} type="video/mp4" />
    </video>
  );
}

export default function ProductStage() {
  const { t, language } = useLanguage();
  const { isLight } = useTheme();
  const [turn, setTurn] = useState(0);
  const [auto, setAuto] = useState(true);
  const [onScreen, setOnScreen] = useState(false);
  const [warm, setWarm] = useState(false);
  const [filmChoice, setFilmChoice] = useState<'play' | 'pause' | null>(null);
  const [filmAllowed, setFilmAllowed] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const reducedMotion = useMedia('(prefers-reduced-motion: reduce)', true);
  const { product: current, view } = turns[turn];
  const filmWanted = filmChoice ? filmChoice === 'play' : filmAllowed && !reducedMotion;
  const filmShown = current === 'curenium' && view === 'film';
  const filmBlocked = useCallback(() => setFilmChoice('pause'), []);
  const stop = () => setAuto(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.3 });
    if (frame.current) observer.observe(frame.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || !onScreen || reducedMotion) return;
    const timer = setTimeout(() => setTurn((turn + 1) % turns.length), turn === 0 ? TURN * 2 : TURN);
    return () => clearTimeout(timer);
  }, [auto, onScreen, reducedMotion, turn]);

  // The poster and the rest of the page come first. The film waits for them, and never loads by itself on a data saver connection.
  useEffect(() => {
    if (savesData()) return;
    const allow = () => setFilmAllowed(true);
    if (document.readyState === 'complete') {
      const timer = setTimeout(allow, 0);
      return () => clearTimeout(timer);
    }
    window.addEventListener('load', allow, { once: true });
    return () => window.removeEventListener('load', allow);
  }, []);

  // The other pictures load once the page is done, so they never hold up the first one.
  useEffect(() => {
    if (!onScreen || savesData()) return;
    const timer = setTimeout(() => setWarm(true), 2500);
    return () => clearTimeout(timer);
  }, [onScreen]);

  function choose(product: ShowcaseKey, nextView: View = 'film') {
    stop();
    setTurn(turns.findIndex((item) => item.product === product && item.view === nextView));
  }

  function onTabKey(event: KeyboardEvent, index: number) {
    const forward = language === 'ar' ? 'ArrowLeft' : 'ArrowRight';
    const back = language === 'ar' ? 'ArrowRight' : 'ArrowLeft';
    const last = showcaseKeys.length - 1;
    const next = { [forward]: index === last ? 0 : index + 1, [back]: index === 0 ? last : index - 1, Home: 0, End: last }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    choose(showcaseKeys[next]);
    tabs.current[next]?.focus();
  }

  return (
    <section
      id="products"
      className="stage"
      aria-labelledby="stage-title"
      onPointerEnter={(event) => event.pointerType === 'mouse' && stop()}
      onFocus={stop}
    >
      <h2 id="stage-title" className="sr-only">{t('homeDraft.stage.title')}</h2>

      <div className="stage-frame" ref={frame}>
        {showcaseKeys.map((key) => {
          const { link, status } = productByKey(key);
          const shown = key === current;
          const hasScreens = key === 'curenium' || key === 'sign';
          const details = (
            <div className="stage-details">
              <div>
                <h3>{t(`homeDraft.stage.${key}.name`)}</h3>
                <p>{t(`homeDraft.stage.${key}.line`)}</p>
              </div>
              <div className="stage-next">
                <span>{t(`productStatus.${status}`)}</span>
                <BrandLink href={link} target="_blank" rel="noopener noreferrer" compact variant={key === 'curenium' ? 'primary' : 'secondary'}>
                  {t(`homeDraft.stage.${key}.action`)}
                </BrandLink>
              </div>
            </div>
          );
          return (
            <div key={key} id={`stage-${key}`} role="tabpanel" aria-labelledby={`stage-tab-${key}`} className="stage-panel" data-active={shown}>
              {key === 'curenium' && (
                <>
                  <div className="stage-media">
                    {views.map((item) => {
                      const active = shown && view === item;
                      if (item !== 'film' && !active && !warm) return null;
                      const name = item === 'film' ? 'curenium-poster' : item === 'record' && language === 'ar' ? 'curenium-record-ar' : `curenium-${item}`;
                      return <Still key={item} name={name} alt={t(`homeDraft.stage.views.${item}.alt`)} active={view === item} first={item === 'film'} />;
                    })}
                    <Film playing={filmWanted && filmShown && onScreen} shown={filmShown} onBlocked={filmBlocked} />
                  </div>
                  <div className="stage-views" role="group" aria-label={t('homeDraft.stage.screens')}>
                    {views.map((item) => (
                      <button key={item} type="button" aria-pressed={view === item} onClick={() => choose('curenium', item)}>
                        {t(`homeDraft.stage.views.${item}.label`)}
                      </button>
                    ))}
                    {filmShown && (
                      <button type="button" className="stage-film-control" onClick={() => setFilmChoice(filmWanted ? 'pause' : 'play')} aria-label={t(filmWanted ? 'homeDraft.stage.pause' : 'homeDraft.stage.play')}>
                        {filmWanted ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
                      </button>
                    )}
                  </div>
                </>
              )}
              {key === 'sign' && (
                <div className="stage-media">
                  {(shown || warm) && <Still name={`sign-overview-${isLight ? 'light' : 'dark'}`} alt={t('homeDraft.stage.sign.alt')} active />}
                </div>
              )}
              {!hasScreens && <div className="stage-mark">{(shown || warm) && <HomeProductMark product={key} size={256} />}</div>}
              {details}
            </div>
          );
        })}
      </div>

      <div className="stage-tabs" role="tablist" aria-label={t('homeDraft.stage.choose')}>
        {showcaseKeys.map((key, index) => (
          <button
            key={key}
            ref={(element) => { tabs.current[index] = element; }}
            type="button"
            role="tab"
            id={`stage-tab-${key}`}
            aria-controls={`stage-${key}`}
            aria-selected={key === current}
            tabIndex={key === current ? 0 : -1}
            onClick={() => choose(key)}
            onKeyDown={(event) => onTabKey(event, index)}
          >
            <HomeProductMark product={key} />
            <span><strong>{t(`homeDraft.stage.${key}.name`)}</strong><small>{t(`productStatus.${productByKey(key).status}`)}</small></span>
          </button>
        ))}
      </div>
    </section>
  );
}
