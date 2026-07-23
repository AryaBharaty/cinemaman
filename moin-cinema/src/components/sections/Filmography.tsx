'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';

interface Film {
  id: string;
  title: string;
  year: string;
  role: string;
  genre: string;
  status: string;
  logline: string;
  image: string;
  awards?: string[];
  festivals?: string[];
}

const films: Film[] = [
  { 
    id: '1', 
    title: 'Disha Encounter', 
    year: '2020', 
    role: 'Actor', 
    genre: 'Crime / Drama', 
    status: 'Completed', 
    logline: 'A dramatized retelling of the infamous Disha encounter case — a story of justice, outrage, and the raw edge of truth that gripped an entire nation.',
    image: '/images/gallery/MRV_7359.JPG'
  }
];

export default function Filmography() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center']
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section 
      id="filmography" 
      ref={sectionRef}
      className="relative w-full py-32 lg:py-48 bg-[#050505]"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div 
          className="flex flex-col items-center mb-24 lg:mb-40 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-inter text-[#c9a96e] text-sm tracking-[0.4em] uppercase mb-6">Filmography</h2>
          <div className="h-16 w-px bg-gradient-to-b from-[#c9a96e] to-transparent"></div>
        </motion.div>

        {/* Timeline Container */}
        <div ref={containerRef} className="relative w-full max-w-5xl mx-auto">
          {/* Center Line (Desktop) */}
          <div className="absolute left-[24px] md:left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2"></div>
          
          {/* Animated Center Line */}
          <motion.div 
            className="absolute left-[24px] md:left-1/2 top-0 w-px bg-gradient-to-b from-[#c9a96e] via-[#c9a96e] to-[#050505] -translate-x-1/2 origin-top"
            style={{ height: lineHeight }}
          />

          <div className="space-y-24 md:space-y-32">
            {films.map((film, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={film.id} className="relative flex flex-col md:flex-row items-center">
                  
                  {/* Timeline Dot */}
                  <motion.div 
                    className="absolute left-[24px] md:left-1/2 w-4 h-4 rounded-full bg-[#050505] border-2 border-[#c9a96e] -translate-x-1/2 z-10"
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, margin: "-20%" }}
                    transition={{ delay: 0.2, duration: 0.5, type: "spring" }}
                  />

                  {/* Content - Alternating sides on desktop */}
                  <motion.div 
                    className={`w-full md:w-1/2 pl-16 md:pl-0 flex ${isEven ? 'md:justify-end md:pr-16' : 'md:justify-start md:pl-16 md:ml-auto'}`}
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-20%" }}
                    transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1] as const }}
                  >
                    <div className={`relative group w-full ${isEven ? 'md:text-right' : 'md:text-left'}`}>
                      {/* Year */}
                      <div className="font-playfair text-[#c9a96e]/40 text-6xl md:text-8xl absolute -top-10 md:-top-16 -z-10 select-none">
                        {film.year}
                      </div>

                      <div className="pt-4 md:pt-0">
                        <div className={`flex items-center gap-3 mb-3 flex-wrap ${isEven ? 'md:justify-end' : 'md:justify-start'}`}>
                          <span className="font-inter text-[#c9a96e] text-xs uppercase tracking-widest border border-[#c9a96e]/30 px-2 py-1 rounded-sm">
                            {film.role}
                          </span>
                          <span className={`font-inter text-xs uppercase tracking-wider px-2 py-1 rounded-sm border ${film.status === 'Completed' ? 'border-white/20 text-white/80' : 'border-white/10 text-white/40'}`}>
                            {film.status}
                          </span>
                        </div>

                        <h3 className="font-playfair text-3xl md:text-4xl lg:text-5xl text-white mb-4 leading-tight">
                          {film.title}
                        </h3>

                        <p className="font-inter text-white/60 text-sm md:text-base font-light leading-relaxed mb-6 max-w-md">
                          {film.logline}
                        </p>

                        {/* Awards & Festivals */}
                        {(film.awards || film.festivals) && (
                          <div className={`flex flex-col gap-2 mt-6 ${isEven ? 'md:items-end' : 'md:items-start'}`}>
                            {film.awards?.map((award, i) => (
                              <div key={i} className="flex items-center gap-2 text-[#c9a96e] text-xs md:text-sm font-inter">
                                <span>✦</span>
                                <span>{award}</span>
                              </div>
                            ))}
                            {film.festivals?.map((festival, i) => (
                              <div key={i} className="flex items-center gap-2 text-white/50 text-xs md:text-sm font-inter">
                                <span>○</span>
                                <span>{festival}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Hover Image Reveal (Desktop) */}
                      <div className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-48 aspect-video pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-500 z-20 ${isEven ? 'right-full mr-8 group-hover:mr-12' : 'left-full ml-8 group-hover:ml-12'}`}>
                        <div className="relative w-full h-full border border-white/10 shadow-2xl">
                          <Image
                            src={film.image}
                            alt={film.title}
                            fill
                            className="object-cover"
                            style={{ filter: 'grayscale(50%)' }}
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
