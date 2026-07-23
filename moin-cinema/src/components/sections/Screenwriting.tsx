'use client';

import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

const scripts = [
  { 
    id: '1', 
    title: 'Driver', 
    genre: 'Action / Thriller', 
    logline: 'An IT genius framed for an international heist must outmaneuver a fugitive tycoon, a retired spy, and a woman who holds the key to everything — including his own fate.', 
    synopsis: 'John, a brilliant IT professional, is recruited to build a system connecting banks across the world to track black money. When the operation goes wrong, he is framed, imprisoned, and left with nothing. Escaping with a dangerous inmate named Reddy, John finds himself embroiled in a global conspiracy involving nuclear weapons, Swiss banks, and Caribbean hideaways — only to discover that the professor and the mysterious woman he loves are something far greater than he imagined. A story of betrayal, redemption, and one man\'s extraordinary journey from prisoner to hero.', 
    status: 'In Development', 
    pages: 130, 
    image: '/images/films/film-poster-dark.jpg' 
  }
];

export default function Screenwriting() {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  return (
    <section 
      id="scripts" 
      ref={sectionRef}
      className="relative w-full py-32 lg:py-48 bg-[#050505] overflow-hidden"
    >
      {/* Background Image */}
      <motion.div 
        className="absolute inset-0 z-0 opacity-5 mix-blend-overlay"
        style={{ y: backgroundY }}
      >
        <Image
          src="/images/bts/screenplay-desk.jpg"
          alt="Screenplay Background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#050505]/80 backdrop-blur-sm"></div>
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div 
          className="mb-20 lg:mb-32"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-6 mb-6">
            <h2 className="font-inter text-[#c9a96e] text-sm tracking-[0.4em] uppercase">Screenwriting</h2>
            <div className="h-px w-24 bg-[#c9a96e]/50"></div>
          </div>
          <p className="font-playfair text-3xl md:text-4xl text-white/90">Stories waiting to be told</p>
        </motion.div>

        {/* Scripts Grid — single card, centered */}
        <div className="max-w-2xl mx-auto">
          {scripts.map((script, index) => (
            <ScriptCard key={script.id} script={script} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ScriptCard({ script, index }: { script: any, index: number }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ delay: index * 0.15, duration: 0.8, ease: [0.215, 0.61, 0.355, 1] as const }}
      className="group cursor-pointer rounded-sm overflow-hidden border border-white/5 hover:border-[#c9a96e]/30 transition-colors duration-500"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Top Image */}
      <div className="relative w-full aspect-[16/9] overflow-hidden">
        <motion.div
          className="absolute inset-0"
          animate={{ scale: isHovered ? 1.06 : 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <Image
            src={script.image}
            alt={script.title}
            fill
            className="object-cover"
            style={{ filter: 'grayscale(40%) contrast(1.1) brightness(0.75)' }}
          />
        </motion.div>
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent" />

        {/* Top badges */}
        <div className="absolute top-5 left-5 right-5 flex justify-between items-start">
          <span className="font-inter text-xs tracking-widest text-[#c9a96e] border border-[#c9a96e]/40 px-3 py-1 rounded-full bg-black/40 backdrop-blur-sm uppercase">
            {script.genre}
          </span>
          <span className="font-inter text-xs tracking-wider px-3 py-1 rounded-full bg-black/40 backdrop-blur-sm uppercase border border-gray-400/40 text-gray-300">
            {script.status}
          </span>
        </div>
      </div>

      {/* Text Content — always visible, synopsis expands below */}
      <div className="bg-[#0d0d0d] px-8 py-7">
        {/* Title */}
        <h3 className="font-playfair text-3xl md:text-4xl lg:text-5xl text-white mb-3 leading-tight">
          {script.title}
        </h3>

        {/* Pages meta */}
        <div className="flex items-center gap-4 mb-4">
          <span className="font-inter text-white/40 text-xs uppercase tracking-widest">
            {script.pages} Pages
          </span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        {/* Logline — always visible */}
        <p className="font-inter italic text-white/75 text-sm md:text-base leading-relaxed">
          {script.logline}
        </p>

        {/* Synopsis — slides down on hover */}
        <motion.div
          initial={false}
          animate={{ height: isHovered ? 'auto' : 0, opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
          className="overflow-hidden"
        >
          <div className="pt-5 mt-5 border-t border-[#c9a96e]/20">
            <p className="font-inter text-white/60 text-sm font-light leading-relaxed">
              {script.synopsis}
            </p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
