import { useId } from 'react';

export function SignMark({ size = 32, className }: { size?: number; className?: string }) {
  const mask = useId();
  return <svg viewBox="0 0 100 100" width={size} height={size} className={className} aria-hidden="true">
    <defs><mask id={mask}><rect width="100" height="100" fill="white" /><circle cx="50" cy="58" r="3.2" fill="black" />{size >= 24 && <path d="M50 84 V63" stroke="black" strokeWidth="2.6" strokeLinecap="round" />}</mask></defs>
    <rect x="20" y="26" width="16" height="52" rx="6" fill="currentColor" />
    <rect x="64" y="26" width="16" height="52" rx="6" fill="currentColor" />
    <path d="M41.5 14 H58.5 V60 L50 86 L41.5 60 Z" fill="#10B981" mask={`url(#${mask})`} />
  </svg>;
}
export function SignWordmark() {
  return <span dir="ltr" className="inline-flex items-center gap-[0.18em]" aria-label="Plannorium Sign"><SignMark /><span aria-hidden="true">Plannorium <span className="font-medium opacity-60">Sign</span></span></span>;
}
