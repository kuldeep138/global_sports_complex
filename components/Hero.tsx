
import React from 'react';
import { WHATSAPP_LINK_BASE } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover scale-110"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-people-playing-tennis-at-sunset-4822-large.mp4" type="video/mp4" />
        </video>
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/70 bg-gradient-to-b from-black/60 via-transparent to-[#0a0a0a]"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl">
        <h2 className="text-[#00d4ff] font-bold tracking-[0.3em] uppercase mb-4 text-sm sm:text-base neon-text-cyan animate-pulse">
          Noida Sector 75
        </h2>
        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black text-white leading-tight tracking-tighter mb-6 uppercase">
          Global Sports <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00d4ff] to-[#00ff88]">Complex</span>
        </h1>
        <p className="text-lg sm:text-2xl text-gray-300 font-medium mb-10 max-w-3xl mx-auto leading-relaxed">
          Your Ultimate Destination for Sports Excellence. Where Passion Meets Performance.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a
            href="#lawn-tennis"
            className="px-10 py-5 bg-white text-black font-black rounded-full hover:bg-[#00d4ff] hover:text-white transition-all duration-300 shadow-xl"
          >
            EXPLORE COURTS
          </a>
          <a
            href={`${WHATSAPP_LINK_BASE}?text=Hi, I want to book a session at Global Sports Complex.`}
            target="_blank"
            className="px-10 py-5 bg-[#25D366] text-white font-black rounded-full flex items-center gap-3 hover:scale-105 transition-all shadow-xl"
          >
            <i className="fab fa-whatsapp text-2xl"></i>
            BOOK ON WHATSAPP
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs uppercase tracking-widest text-gray-500 font-bold">Scroll</span>
        <div className="w-1 h-12 rounded-full bg-gradient-to-b from-[#00d4ff] to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;
