'use client';

import { useEffect } from 'react';
import PremiumNavbar from '@/components/premium/PremiumNavbar';
import PremiumHero from '@/components/premium/PremiumHero';
import ProductCanvases from '@/components/premium/ProductCanvases';
import PremiumPhilosophy from '@/components/premium/PremiumPhilosophy';
import EcosystemProtocol from '@/components/premium/EcosystemProtocol';
import PremiumFooter from '@/components/premium/PremiumFooter';
import Roadmap from '@/components/Roadmap';
import Team from '@/components/Team';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-obsidian selection:bg-brand selection:text-obsidian overflow-x-hidden">
      {/* Global Noise Overlay */}
      <div className="noise-overlay" />
      
      <PremiumNavbar />
      
      <main>
        <PremiumHero />
        <PremiumPhilosophy />
        <ProductCanvases />
        <EcosystemProtocol />
        
        {/* Keeping some existing content if needed, but styled for premium vibe */}
        <div className="bg-obsidian py-20">
           <Roadmap />
        </div>
        
        <Team />
      </main>
      
      <PremiumFooter />
    </div>
  );
}