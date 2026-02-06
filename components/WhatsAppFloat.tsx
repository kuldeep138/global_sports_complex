
import React from 'react';
import { PHONE_NUMBER } from '../constants';

const WhatsAppFloat: React.FC = () => {
  return (
    <a
      href={`https://wa.me/91${PHONE_NUMBER}?text=Hi, I want to know more about Global Sports Complex, Noida Sector 75.`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-[999] w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center text-white text-3xl shadow-2xl hover:scale-110 active:scale-95 transition-all group"
      aria-label="Chat on WhatsApp"
    >
      <i className="fab fa-whatsapp"></i>
      {/* Tooltip */}
      <span className="absolute right-20 bg-[#1e1e1e] text-white px-4 py-2 rounded-xl text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10 pointer-events-none">
        Chat with us!
      </span>
      {/* Pulsing Aura */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25"></span>
    </a>
  );
};

export default WhatsAppFloat;
