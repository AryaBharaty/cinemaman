'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: custom * 0.2,
        duration: 0.8,
        ease: [0.215, 0.61, 0.355, 1] as const
      }
    })
  };

  return (
    <section 
      id="about" 
      ref={sectionRef}
      className="relative w-full py-32 lg:py-48 bg-[#050505] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div 
          className="flex items-center gap-6 mb-20 lg:mb-32"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-inter text-[#c9a96e] text-sm tracking-[0.4em] uppercase">About</h2>
          <div className="h-px w-24 bg-[#c9a96e]/50"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Mobile Image (shows first on mobile) */}
          <motion.div 
            className="col-span-1 lg:hidden relative aspect-[3/4] w-full"
            initial={{ opacity: 0, clipPath: 'inset(100% 0 0 0)' }}
            whileInView={{ opacity: 1, clipPath: 'inset(0 0 0 0)' }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.215, 0.61, 0.355, 1] as const }}
          >
            <div className="absolute inset-0 border border-[#c9a96e]/20 translate-x-4 translate-y-4"></div>
            <div className="relative w-full h-full z-10">
              <Image
                src="/images/about/profile-picture.png"
                alt="Dr. Moinuddin Mohammed"
                fill
                className="object-cover"
                style={{ filter: 'contrast(1.1) brightness(0.9) sepia(10%)' }}
              />
            </div>
          </motion.div>

          {/* Text Content (Left on desktop) */}
          <div className="col-span-1 lg:col-span-7 flex flex-col justify-center">
            <motion.blockquote 
              className="font-playfair italic text-3xl md:text-4xl lg:text-5xl text-white/90 leading-tight mb-12 border-l-2 border-[#c9a96e] pl-8 py-2"
              custom={0}
              variants={textVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              "I learned precision in the operating room. I found truth in the editing suite."
            </motion.blockquote>

            <div className="space-y-8 font-inter text-white/60 text-base md:text-lg font-light leading-relaxed">
              <motion.p
                custom={1}
                variants={textVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
              >
                Some are born into cinema. Others find their way to it through the winding corridors of another life entirely.
              </motion.p>
              
              <motion.p
                custom={2}
                variants={textVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
              >
                By day, Dr. Moinuddin Mohammed navigates the intricate architecture of the human body as an ENT surgeon. But when the hospital lights dim, another world awakens—one built of light, shadow, and the infinite complexity of the human heart.
              </motion.p>
              
              <motion.p
                custom={3}
                variants={textVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
              >
                His films are not merely watched. They are experienced. Each frame is a carefully constructed window into the stories that haunt us, heal us, and ultimately remind us what it means to be alive.
              </motion.p>
            </div>
          </div>

          {/* Desktop Image (Right on desktop) */}
          <div className="hidden lg:block col-span-5 relative h-full min-h-[600px]">
            <motion.div 
              className="relative w-full h-full"
              style={{ y }}
            >
              <motion.div
                className="absolute inset-0 border border-[#c9a96e]/30 translate-x-6 translate-y-6"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8, duration: 1 }}
              />
              <motion.div 
                className="relative w-full aspect-[3/4] z-10"
                initial={{ opacity: 0, clipPath: 'inset(100% 0 0 0)' }}
                whileInView={{ opacity: 1, clipPath: 'inset(0% 0 0 0)' }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.2, ease: [0.215, 0.61, 0.355, 1] as const }}
              >
                <Image
                  src="/images/about/profile-picture.png"
                  alt="Dr. Moinuddin Mohammed"
                  fill
                  className="object-cover"
                  style={{ filter: 'contrast(1.1) brightness(0.9) sepia(10%)' }}
                />
                
                {/* Subtle overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/40 to-transparent"></div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
