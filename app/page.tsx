'use client';

import StickyMenu from './components/StickyMenu';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SliderSection from './components/SliderSection';
import ContactSection from './components/ContactSection';



export default function Home() {
  return (
    <main className="min-h-screen">
      <StickyMenu />
      <HeroSection />
      <AboutSection />
      <SliderSection />
      <ContactSection />
    </main>
  );
}