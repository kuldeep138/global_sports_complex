
import React from 'react';
import { NAV_LINKS, PHONE_NUMBER } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#050505] pt-20 pb-10 border-t border-white/5">
      <div className="max-width mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-8">
            <a href="#hero" className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-[#00d4ff] to-[#00ff88] rounded-xl flex items-center justify-center text-black font-bold text-2xl">
                G
              </div>
              <span className="text-2xl font-black text-white uppercase tracking-tighter">
                Global Sports
              </span>
            </a>
            <p className="text-gray-500 leading-relaxed">
              Your premier destination for multi-sport excellence in Noida Sector 75. 
              Join our community of athletes and enthusiasts today.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest mb-8">Navigation</h4>
            <ul className="space-y-4">
              {NAV_LINKS.map(link => (
                <li key={link.name}>
                  <a href={link.href} className="text-gray-500 hover:text-[#00d4ff] transition-colors">{link.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest mb-8">Quick Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-gray-500">
                <i className="fas fa-phone-alt text-[#00ff88]"></i>
                <a href={`tel:+91${PHONE_NUMBER}`} className="hover:text-white transition-colors">+91 {PHONE_NUMBER}</a>
              </li>
              <li className="flex items-center gap-3 text-gray-500">
                <i className="fab fa-whatsapp text-[#25D366]"></i>
                <a href={`https://wa.me/91${PHONE_NUMBER}`} className="hover:text-white transition-colors">WhatsApp Booking</a>
              </li>
              <li className="flex items-center gap-3 text-gray-500">
                <i className="fas fa-map-marker-alt text-[#ff6b35]"></i>
                <span>Sector 75, Noida</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest mb-8">Newsletter</h4>
            <p className="text-gray-500 mb-6 text-sm">Stay updated with latest tournament news and session slots.</p>
            <div className="flex bg-[#1a1a1a] rounded-xl p-1 border border-white/5">
              <input 
                type="email" 
                placeholder="Your Email"
                className="bg-transparent border-none outline-none px-4 py-2 text-white text-sm flex-1"
              />
              <button className="bg-white text-black px-4 py-2 rounded-lg font-bold text-xs uppercase hover:bg-[#00d4ff] transition-colors">
                JOIN
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-10 border-t border-white/5">
          <p className="text-gray-600 text-sm">
            &copy; {new Date().getFullYear()} Global Sports Complex, Noida Sector 75. All Rights Reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-600 hover:text-white transition-colors text-xs uppercase tracking-widest font-bold">Privacy Policy</a>
            <a href="#" className="text-gray-600 hover:text-white transition-colors text-xs uppercase tracking-widest font-bold">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
