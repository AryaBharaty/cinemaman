'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <section id="contact" className="relative bg-[#050505] text-white min-h-screen flex flex-col md:flex-row">
      {/* Left side Image */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
        className="w-full md:w-2/5 h-[50vh] md:h-screen relative"
      >
        <Image 
          src="/images/hero/profile-picture.png"
          alt="Dr. Moinuddin Mohammed"
          fill
          className="object-cover grayscale-[40%] contrast-[1.1]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/30 md:bg-gradient-to-r md:from-transparent md:to-[#050505]"></div>
      </motion.div>

      {/* Right side Content */}
      <div className="w-full md:w-3/5 flex flex-col justify-center px-8 py-20 md:px-20 lg:px-32 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-xl"
        >
          <div className="w-12 h-[1px] bg-[#c9a96e] mb-8"></div>
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight">
            Let's tell a story together.
          </h2>
          <p className="font-cormorant text-xl md:text-2xl text-gray-400 italic mb-12">
            For collaborations, screenwriting inquiries, or to discuss a vision—
          </p>

          <div className="space-y-8 mb-16">
            <div>
              <p className="font-inter text-xs text-gray-500 uppercase tracking-widest mb-2">Email</p>
              <a href="mailto:moinuddin@cinema.com" className="font-inter text-lg md:text-xl text-white hover:text-[#c9a96e] transition-colors duration-300">
                moinuddin@cinema.com
              </a>
            </div>
            <div>
              <p className="font-inter text-xs text-gray-500 uppercase tracking-widest mb-2">Phone</p>
              <a href="tel:+910000000000" className="font-inter text-lg md:text-xl text-white hover:text-[#c9a96e] transition-colors duration-300">
                +91 XXXX XXXX XX
              </a>
            </div>
          </div>

          <div className="flex gap-6 mb-16">
            {['Instagram', 'Twitter / X', 'IMDb', 'LinkedIn'].map((platform) => (
              <a 
                key={platform} 
                href="#" 
                className="font-inter text-sm text-gray-400 hover:text-[#c9a96e] transition-colors duration-300 relative group"
              >
                {platform}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#c9a96e] transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          <p className="font-inter text-xs text-gray-600 uppercase tracking-widest">
            Based in Hyderabad, India. Available worldwide.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
