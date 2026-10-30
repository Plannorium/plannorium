"use client";

import { ReactLenis } from 'lenis/react';
import { usePathname } from 'next/navigation';
import { ReactNode } from 'react';

export default function SmoothScroll({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (['/', '/roadmap', '/team', '/industries', '/vision', '/brand'].includes(pathname)) return <>{children}</>;
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        duration: 1.2,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
        infinite: false,
      }}
    >
      {children}
    </ReactLenis>
  );
}
