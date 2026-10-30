'use client';
import { useRef, type ReactNode } from 'react';
/** CSS-only paint; pointer position updates without React renders or a perpetual loop. */
export default function MeshBand({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  return <section ref={ref} className={`mesh-band ${className}`} onPointerMove={event => {
    if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    ref.current?.style.setProperty('--mesh-x', `${event.clientX - bounds.left}px`);
    ref.current?.style.setProperty('--mesh-y', `${event.clientY - bounds.top}px`);
  }}><div className="mesh-field" aria-hidden="true"><svg viewBox="0 0 1200 650" preserveAspectRatio="none" fill="none">{Array.from({length:18},(_,i)=><path key={`h${i}`} d={`M-100 ${i*48-80} C300 ${i*36+100},650 ${i*54-100},1300 ${i*42+60}`} />)}{Array.from({length:26},(_,i)=><path key={`v${i}`} d={`M${i*52-80} -100 C${i*44+100} 140,${i*58-140} 450,${i*50+40} 750`} />)}</svg></div><div className="mesh-content">{children}</div></section>;
}
