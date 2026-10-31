'use client';
import { type ReactNode } from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import PremiumNavbar from './PremiumNavbar';
import PremiumFooter from './PremiumFooter';
import '@/app/home.css';

export default function SiteShell({ children }: { children: ReactNode }) {
  const { isLight, toggleTheme } = useTheme();
  return (
    <div className="quiet-home" data-theme={isLight ? 'light' : 'dark'}>
      <PremiumNavbar quiet light={isLight} toggleTheme={toggleTheme} />
      <main id="main">{children}</main>
      <PremiumFooter quiet />
    </div>
  );
}
