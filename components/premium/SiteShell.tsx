'use client';
import { useState, type ReactNode } from 'react';
import PremiumNavbar from './PremiumNavbar';
import PremiumFooter from './PremiumFooter';
import '@/app/home.css';
export default function SiteShell({ children }: { children: ReactNode }) {
  const [light, setLight] = useState(false);
  return <div className="quiet-home" data-theme={light ? 'light' : 'dark'}>
    <PremiumNavbar quiet light={light} toggleTheme={() => setLight(!light)} />
    <main id="main">{children}</main><PremiumFooter quiet />
  </div>;
}
