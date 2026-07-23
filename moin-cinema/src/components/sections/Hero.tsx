'use client';

import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });

  // Parallax effect for the image
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Framer motion variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.215, 0.61, 0.355, 1] as const }
    }
  };

  return (
    <section 
      ref={containerRef}
      id="hero" 
      className="relative w-full min-h-screen bg-[#050505] overflow-hidden flex items-center pt-20 lg:pt-0"
    >
      {/* Film Grain Overlay */}
      <div className="absolute inset-0 z-20 pointer-events-none opacity-[0.03] mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }}></div>

      {/* Background/Right Image */}
      <motion.div 
        className="absolute inset-0 lg:inset-y-0 lg:right-0 lg:left-[40%] z-0"
        style={{ y, opacity }}
      >
        <div className="relative w-full h-full">
          <Image
            src="/images/hero/profile-picture.png"
            alt="Dr. Moinuddin Mohammed"
            fill
            priority
            className="object-cover object-[70%_30%] lg:object-center"
            style={{ 
              filter: 'grayscale(30%) contrast(1.1) brightness(0.9) sepia(15%)' 
            }}
          />
          {/* Gradients to blend image into background */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent lg:hidden" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/80 to-transparent hidden lg:block" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent h-40 top-auto bottom-0" />
        </div>
      </motion.div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 h-full flex flex-col justify-end pb-32 lg:pb-0 lg:justify-center">
        <motion.div 
          className="max-w-3xl lg:w-2/3"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 
            variants={itemVariants}
            className="font-playfair text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl leading-[1.1] mb-6 drop-shadow-2xl"
          >
            Where <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c9a96e] to-[#f5e3ba]">Imagination</span> <br />
            Becomes Cinema
          </motion.h1>

          <motion.div 
            variants={itemVariants}
            className="mb-8"
          >
            <h2 className="font-inter text-[#c9a96e] text-xs sm:text-sm md:text-base tracking-[0.3em] uppercase font-light">
              Film Director <span className="mx-2 opacity-50">·</span> Screenwriter <span className="mx-2 opacity-50">·</span> Storyteller
            </h2>
          </motion.div>

          <motion.div variants={itemVariants}>
            <p className="font-inter text-white/70 text-lg md:text-xl font-light leading-relaxed max-w-xl">
              Crafting narratives that linger in the soul long after the credits fade to black.
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        style={{ opacity: useTransform(scrollYProgress, [0, 0.1], [1, 0]) }}
      >
        <span className="font-inter text-white/50 text-[10px] tracking-[0.2em] uppercase mb-3">Scroll</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-4 h-4 border-b-2 border-r-2 border-[#c9a96e] rotate-45"
        />
      </motion.div>
    </section>
  );
}
