'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';

const themes = [
  {
    title: 'Human Nature',
    description: 'The most powerful stories live in the spaces between words.'
  },
  {
    title: 'Visual Poetry',
    description: 'Cinema is the language that needs no translation.'
  },
  {
    title: 'Emotional Truth',
    description: 'A single honest frame is worth more than a thousand beautiful ones.'
  },
  {
    title: 'The Unseen',
    description: 'What the camera cannot capture, the story must reveal.'
  }
];

export default function DirectorsVision() {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);

  return (
    <section 
      id="vision" 
      ref={sectionRef}
      className="relative w-full py-32 lg:py-48 min-h-screen flex items-center bg-gradient-to-b from-[#050505] to-[#0a0a0a] overflow-hidden"
    >
      {/* Background Image with Parallax */}
      <motion.div 
        className="absolute inset-0 z-0 opacity-15 mix-blend-screen"
        style={{ y: backgroundY }}
      >
        <Image
          src="/images/hero/director-on-set.jpg"
          alt="Director on Set"
          fill
          className="object-cover object-center"
          style={{ filter: 'grayscale(100%) contrast(1.2)' }}
        />
        {/* Gradients to fade edges */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#0a0a0a]"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-[#050505]"></div>
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        {/* Header */}
        <div className="mb-24 lg:mb-40 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="overflow-hidden mb-8"
          >
            <h2 className="font-playfair text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 text-5xl md:text-6xl lg:text-8xl tracking-tight uppercase">
              The Director's
              <br className="hidden md:block" />
              <span className="md:ml-20">Vision</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.5, duration: 1 }}
            className="font-playfair italic text-[#c9a96e] text-2xl md:text-3xl lg:text-4xl"
          >
            "Every frame is a question. Every cut, an answer."
          </motion.p>
        </div>

        {/* Thematic Blocks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24 lg:gap-x-24 lg:gap-y-32">
          {themes.map((theme, index) => (
            <motion.div 
              key={theme.title}
              className={`flex flex-col ${index % 2 !== 0 ? 'md:mt-32' : ''}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.2, duration: 0.8, ease: [0.215, 0.61, 0.355, 1] as const }}
            >
              <div className="overflow-hidden mb-4">
                <motion.h3 
                  className="font-playfair text-[#c9a96e] text-3xl md:text-4xl"
                  initial={{ y: '100%' }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: (index * 0.2) + 0.3, duration: 0.7, ease: "easeOut" }}
                >
                  {theme.title}
                </motion.h3>
              </div>
              <div className="h-px w-12 bg-[#c9a96e]/30 mb-6"></div>
              <p className="font-inter text-white/70 text-lg md:text-xl font-light leading-relaxed max-w-sm">
                {theme.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
