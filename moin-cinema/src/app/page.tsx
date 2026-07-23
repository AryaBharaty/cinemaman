'use client';

import { useState } from 'react';

// Layout Components
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollProgress from '@/components/layout/ScrollProgress';

// Section Components
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import DirectorsVision from '@/components/sections/DirectorsVision';
import Screenwriting from '@/components/sections/Screenwriting';
import Filmography from '@/components/sections/Filmography';
import Gallery from '@/components/sections/Gallery';
import BehindTheScenes from '@/components/sections/BehindTheScenes';
import Philosophy from '@/components/sections/Philosophy';
import Testimonials from '@/components/sections/Testimonials';
import Contact from '@/components/sections/Contact';

// UI Components
import CinematicLoader from '@/components/ui/CinematicLoader';
import FilmGrain from '@/components/ui/FilmGrain';
import LightLeak from '@/components/ui/LightLeak';
import CustomCursor from '@/components/ui/CustomCursor';

// Effects
import NoiseTexture from '@/components/effects/NoiseTexture';
import MouseLight from '@/components/effects/MouseLight';

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <>
      {/* Cinematic Loading Screen */}
      <CinematicLoader onComplete={() => setIsLoaded(true)} />

      {/* Global Effects - always present */}
      <FilmGrain />
      <NoiseTexture />
      <CustomCursor />
      <ScrollProgress />
      <MouseLight />
      <LightLeak />

      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main>
        {/* 1. Hero Landing */}
        <Hero />

        {/* 2. About Section */}
        <About />

        {/* 3. Director's Vision */}
        <DirectorsVision />

        {/* 4. Screenwriting */}
        <Screenwriting />

        {/* 5. Filmography */}
        <Filmography />

        {/* 6. Gallery */}
        <Gallery />

        {/* 7. Behind the Scenes */}
        <BehindTheScenes />

        {/* 8. Philosophy */}
        <Philosophy />

        {/* 9. Testimonials */}
        <Testimonials />

        {/* 10. Contact */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
