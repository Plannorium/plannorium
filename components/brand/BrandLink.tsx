import Link from 'next/link';
import type { ComponentProps } from 'react';

/** Direction built from the same three rounded strokes as the company mark. */
export function BrandDirection({ down = false }: { down?: boolean }) {
  return <svg viewBox="0 0 28 24" fill="none" aria-hidden="true" className={`brand-direction ${down ? 'brand-direction-down' : ''}`}>
    <rect x="2" y="9" width="3" height="6" rx="1.5" fill="currentColor" />
    <rect x="8" y="6" width="3" height="12" rx="1.5" fill="currentColor" />
    <path d="m16 5 7 7-7 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
}

type Props = ComponentProps<typeof Link> & { variant?: 'primary' | 'secondary'; compact?: boolean; direction?: 'forward' | 'down' };
export default function BrandLink({ children, className = '', variant = 'primary', compact = false, direction = 'forward', ...props }: Props) {
  return <Link {...props} className={`brand-link brand-link-${variant} ${compact ? 'brand-link-compact' : ''} ${className}`}>
    <span>{children}</span><span className="brand-link-end"><BrandDirection down={direction === 'down'} /></span>
  </Link>;
}
