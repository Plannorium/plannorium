'use client';

import PremiumNavbar from '@/components/premium/PremiumNavbar';
import PremiumHero from '@/components/premium/PremiumHero';
import ProblemStatement from '@/components/premium/ProblemStatement';
import FourPillars from '@/components/premium/FourPillars';
import IndustryTabs from '@/components/premium/IndustryTabs';
import ConnectedIdentity from '@/components/premium/ConnectedIdentity';
import PremiumPhilosophy from '@/components/premium/PremiumPhilosophy';
import ClosingCTA from '@/components/premium/ClosingCTA';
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
        {/* Story: problem → how we help → industries → one account → mission */}
        <PremiumHero />
        <ProblemStatement />
        <FourPillars />
        <IndustryTabs />
        <ConnectedIdentity />
        <PremiumPhilosophy />
        <Roadmap />
        <Team />
        <ClosingCTA />
      </main>
      
      <PremiumFooter />
    </div>
  );
}
