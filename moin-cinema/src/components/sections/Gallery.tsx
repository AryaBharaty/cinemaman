'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

const galleryItems = [
  { id: 1, src: '/images/hero/profile-picture.png', alt: 'Dr. Moinuddin Mohammed — Profile', category: 'Portraits' },
  { id: 2, src: '/images/gallery/MRV_7359.JPG', alt: 'Disha Encounter — Scene 1', category: 'Stills' },
  { id: 3, src: '/images/gallery/MRV_7481.JPG', alt: 'Disha Encounter — Behind the Scenes', category: 'On Set' },
  { id: 4, src: '/images/gallery/MRV_7491.JPG', alt: 'Disha Encounter — Scene 2', category: 'Stills' },
  { id: 5, src: '/images/gallery/MRV_7514.JPG', alt: 'Disha Encounter — Production', category: 'On Set' },
  { id: 6, src: '/images/gallery/MRV_7519.JPG', alt: 'Disha Encounter — Cast', category: 'Portraits' },
  { id: 7, src: '/images/gallery/MRV_7637.JPG', alt: 'Disha Encounter — Location', category: 'Locations' },
];

const categories = ['All', 'Portraits', 'On Set', 'Stills', 'Process', 'Locations'];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = galleryItems.filter(
    (item) => activeCategory === 'All' || item.category === activeCategory
  );

  return (
    <section id="gallery" className="relative py-32 bg-[#050505] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-3xl md:text-4xl text-white tracking-[0.2em] uppercase mb-4">
            GALLERY
          </h2>
          <div className="h-[1px] w-24 bg-[#c9a96e] mx-auto mb-6"></div>
          <p className="font-inter text-gray-400 text-sm md:text-base tracking-widest uppercase">
            Frames from the journey
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full text-xs tracking-widest uppercase transition-all duration-300 border ${
                activeCategory === category
                  ? 'bg-[#c9a96e] text-[#050505] border-[#c9a96e]'
                  : 'bg-transparent text-gray-400 border-gray-800 hover:border-[#c9a96e] hover:text-[#c9a96e]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <motion.div 
          layout
          className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                key={item.id}
                className="relative group break-inside-avoid overflow-hidden rounded-sm cursor-pointer"
              >
                <div className="relative w-full aspect-[4/5] md:aspect-auto h-auto">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={800}
                    height={1000}
                    className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-[1.03] grayscale-[20%] sepia-[10%] group-hover:grayscale-0 group-hover:sepia-0"
                  />
                </div>
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 border border-transparent group-hover:border-[#c9a96e]/50 p-6 flex flex-col justify-end">
                  <span className="text-[#c9a96e] text-xs font-inter tracking-widest uppercase mb-2">
                    {item.category}
                  </span>
                  <p className="text-white font-cormorant text-xl md:text-2xl italic">
                    {item.alt}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
