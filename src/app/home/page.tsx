import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import MarqueeStrip from './components/MarqueeStrip';
import StatsSection from './components/StatsSection';
import FeaturesSection from './components/FeaturesSection';
import SocialProofSection from './components/SocialProofSection';
import FinalCtaSection from './components/FinalCtaSection';
import StickyDemoBar from './components/StickyScanBar';

export default function HomePage() {
  return (
    <main className="bg-midnight min-h-screen relative">
      {/* Subtle noise overlay */}
      <div className="noise-overlay" aria-hidden="true" />

      <Header />

      <HeroSection />

      <MarqueeStrip />

      <StatsSection />

      <FeaturesSection />

      <SocialProofSection />

      <FinalCtaSection />

      <Footer />

      <StickyDemoBar />
    </main>
  );
}