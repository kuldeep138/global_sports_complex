
import React from 'react';
import { Sport } from '../types';
import { WHATSAPP_LINK_BASE } from '../constants';

interface SportSectionProps {
  sport: Sport;
  reverse?: boolean;
}

const SportSection: React.FC<SportSectionProps> = ({ sport, reverse = false }) => {
  return (
    <section id={sport.id} className="relative py-24 overflow-hidden">
      {/* Background Image Parallax */}
      <div 
        className="absolute inset-0 parallax-bg opacity-[0.05]"
        style={{ backgroundImage: `url(${sport.mainImage})` }}
      ></div>

      <div className="max-width mx-auto px-6 lg:px-12 relative z-10">
        <div className={`flex flex-col lg:flex-row items-center gap-16 ${reverse ? 'lg:flex-row-reverse' : ''}`}>
          
          {/* Text Content */}
          <div className="flex-1">
            <div className="flex items-center gap-4 mb-6">
              <span className="text-5xl">{sport.icon}</span>
              <h3 className="text-xl font-bold tracking-widest uppercase text-white/50">{sport.name}</h3>
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-white mb-8 leading-tight uppercase">
              {sport.headline}
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-10 whitespace-pre-line">
              {sport.description}
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {sport.highlights.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#00ff88]/20 flex items-center justify-center text-[#00ff88] text-xs">
                    <i className="fas fa-check"></i>
                  </div>
                  <span className="text-gray-300 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <a
              href={`${WHATSAPP_LINK_BASE}?text=${encodeURIComponent(sport.whatsappMessage)}`}
              target="_blank"
              style={{ backgroundColor: sport.accentColor, color: sport.accentColor === '#ffffff' ? '#000' : '#fff' }}
              className="inline-flex items-center gap-4 px-8 py-4 rounded-full font-black text-lg hover:scale-105 transition-all shadow-xl group"
            >
              <i className="fab fa-whatsapp text-2xl group-hover:rotate-12 transition-transform"></i>
              BOOK {sport.name.toUpperCase()} NOW
            </a>
          </div>

          {/* Visual Content */}
          <div className="flex-1 w-full">
            <div className="relative group">
              {/* Main Image */}
              <div className="rounded-[40px] overflow-hidden border-4 border-white/5 shadow-2xl relative aspect-[4/3] sm:aspect-video lg:aspect-square">
                <img 
                  src={sport.mainImage} 
                  alt={sport.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60"></div>
              </div>

              {/* Float Badge */}
              <div className="absolute -bottom-6 -right-6 bg-[#0a0a0a] border border-white/10 p-6 rounded-3xl shadow-2xl hidden sm:block animate-bounce">
                <p className="text-[#00ff88] font-black text-2xl leading-none">99%</p>
                <p className="text-gray-500 text-[10px] font-bold uppercase tracking-tighter">Availability</p>
              </div>
            </div>

            {/* Sub Gallery */}
            <div className="grid grid-cols-3 gap-4 mt-6">
              {sport.galleryImages.map((img, idx) => (
                <div key={idx} className="rounded-2xl overflow-hidden border border-white/5 aspect-square">
                  <img src={img} alt={`${sport.name} ${idx}`} className="w-full h-full object-cover hover:opacity-75 transition-opacity" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SportSection;
