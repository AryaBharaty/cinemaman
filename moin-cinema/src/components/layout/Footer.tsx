'use client';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#020202] text-white border-t border-[#c9a96e]/20 py-12 md:py-16">
      {/* Noise Texture */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          {/* Left: Name */}
          <div className="font-playfair text-xl md:text-2xl tracking-[0.1em] text-center md:text-left text-[#c9a96e]">
            DR. MOINUDDIN MOHAMMED
          </div>
          
          {/* Center: Nav */}
          <nav className="flex flex-wrap justify-center gap-6 font-inter text-xs tracking-widest uppercase text-gray-400">
            <a href="#about" className="hover:text-white transition-colors duration-300">About</a>
            <a href="#vision" className="hover:text-white transition-colors duration-300">Vision</a>
            <a href="#films" className="hover:text-white transition-colors duration-300">Films</a>
            <a href="#gallery" className="hover:text-white transition-colors duration-300">Gallery</a>
            <a href="#contact" className="hover:text-white transition-colors duration-300">Contact</a>
          </nav>

          {/* Right: Socials (Compact) */}
          <div className="flex gap-4 font-inter text-xs tracking-widest text-gray-400">
            <a href="#" className="hover:text-white transition-colors duration-300">IG</a>
            <a href="#" className="hover:text-white transition-colors duration-300">X</a>
            <a href="#" className="hover:text-white transition-colors duration-300">IMDB</a>
            <a href="#" className="hover:text-white transition-colors duration-300">LI</a>
          </div>
        </div>

        <div className="h-[1px] w-full bg-gray-800/50 mb-8"></div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 font-inter text-[10px] md:text-xs text-gray-600 tracking-wider">
          <p>© {currentYear} Dr. Moinuddin Mohammed. All rights reserved.</p>
          <p className="uppercase tracking-[0.2em] text-[#c9a96e]/70">Crafted with cinema in mind.</p>
        </div>
      </div>
    </footer>
  );
}
