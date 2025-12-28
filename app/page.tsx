'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

import HeroSection from '../components/HeroSection';
import ProductSpotlight from '../components/ProductSpotlight';
import WhyPlannorium from '../components/WhyPlannorium';
import Vision from '../components/Vision';
import Testimonials from '../components/Testimonials';
import Roadmap from '../components/Roadmap';
import Team from '../components/Team';
import Footer from '../components/Footer';
import Navigation from '../components/Navigation';

export default function Home() {
  const { language } = useLanguage();
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const savedTheme = localStorage.getItem('plannorium-theme');
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('plannorium-theme', theme);
  }, [theme]);

  return (
    <div className="min-h-screen">
      <Navigation theme={theme} setTheme={setTheme} />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <HeroSection />
        <ProductSpotlight />
        <WhyPlannorium />
        <Vision />
        <Roadmap />
        <Team />
      </motion.main>
      <Footer />
    </div>
  );
}