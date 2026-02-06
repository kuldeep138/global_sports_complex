
import React, { useState, useEffect } from 'react';
import { NAV_LINKS, PHONE_NUMBER } from '../constants';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 w-full z-[1000] transition-all duration-300 ${isScrolled ? 'py-2 glass shadow-2xl' : 'py-4 bg-transparent'}`}>
      <div className="max-width mx-auto px-6 lg:px-12 flex justify-between items-center">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-[#00d4ff] to-[#00ff88] rounded-lg flex items-center justify-center text-black font-bold text-xl">
            G
          </div>
          <span className="text-xl font-extrabold tracking-tighter text-white uppercase hidden sm:block">
            Global Sports <span className="text-[#00d4ff]">Complex</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-semibold text-gray-300 hover:text-[#00d4ff] transition-colors uppercase tracking-wider"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Header CTA */}
        <div className="hidden lg:flex items-center gap-6">
          {/* <a href={`tel:+91${PHONE_NUMBER}`} className="flex items-center gap-2 text-white font-bold hover:text-[#00ff88] transition-colors">
            <i className="fas fa-phone-alt"></i>
            <span>{PHONE_NUMBER}</span>
          </a> */}
          <a
            href={`https://wa.me/91${PHONE_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-[#25D366] text-white rounded-full font-bold text-sm flex items-center gap-2 hover:scale-105 transition-transform"
          >
            <i className="fab fa-whatsapp text-lg"></i>
            <span>BOOK NOW</span>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-white text-2xl"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-full left-0 w-full bg-[#0a0a0a] border-b border-gray-800 transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col p-6 gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-lg font-bold text-white hover:text-[#00d4ff]"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 border-t border-gray-800 flex flex-col gap-4">
            <a href={`tel:+91${PHONE_NUMBER}`} className="text-white font-bold flex items-center gap-3">
              <i className="fas fa-phone-alt text-[#00ff88]"></i>
              {PHONE_NUMBER}
            </a>
            <a
              href={`https://wa.me/91${PHONE_NUMBER}`}
              className="w-full py-3 bg-[#25D366] text-white rounded-xl font-bold flex items-center justify-center gap-2"
            >
              <i className="fab fa-whatsapp"></i>
              WhatsApp Booking
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
