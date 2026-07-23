'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';

const testimonials = [
  { name: 'Arya Bharaty', role: 'Pianist', quote: 'Working with Moinuddin is like entering a dream where every detail has been considered twice. His vision is precise, yet it leaves room for the camera to discover something new.' },
  { name: 'Ashutosh Bharaty', role: 'Singer', quote: 'He directs with the patience of a surgeon and the passion of a poet. Every take felt like a conversation, not a command.' },
  { name: 'Ananya Bharaty', role: 'Poet', quote: 'In twenty years of producing films, I have rarely encountered a storyteller who understands both the art and the architecture of cinema the way Moinuddin does.' }
];

export default function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section id="testimonials" className="relative py-32 bg-[#0a0a0a] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center"
        >
          <h2 className="font-playfair text-3xl md:text-4xl text-white tracking-[0.2em] uppercase mb-4">
            COLLABORATORS SPEAK
          </h2>
          <div className="h-[1px] w-24 bg-[#c9a96e] mx-auto"></div>
        </motion.div>
      </div>

      <div className="w-full relative">
        <div 
          ref={containerRef}
          className="flex flex-col lg:flex-row gap-6 px-6 lg:px-12 overflow-x-auto snap-y lg:snap-x snap-mandatory hide-scrollbar pb-12"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              key={index}
              className="flex-shrink-0 w-full lg:w-[400px] snap-center snap-always"
            >
              <div className="bg-[#111] border border-gray-800 hover:border-[#c9a96e]/30 p-10 h-full flex flex-col justify-between group transition-colors duration-500 rounded-sm">
                <div>
                  <div className="text-[#c9a96e] font-playfair text-4xl mb-6">"</div>
                  <p className="font-cormorant text-gray-300 text-xl md:text-2xl italic leading-relaxed mb-8">
                    {testimonial.quote}
                  </p>
                </div>
                <div>
                  <h4 className="font-inter font-semibold text-white tracking-wide">
                    {testimonial.name}
                  </h4>
                  <p className="font-inter text-[#c9a96e] text-xs uppercase tracking-widest mt-1">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
