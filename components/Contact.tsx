
import React, { useState } from 'react';
import { PHONE_NUMBER, CONTACT_EMAIL, WHATSAPP_LINK_BASE } from '../constants';

const Contact: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    setIsSubmitting(true);
    // Note: This is where Web3Forms integration happens. 
    // In a real environment, you'd provide your actual access key.
    // We simulate the delay here as standard HTML form with Web3Forms is usually direct action.
    setTimeout(() => {
        setIsSubmitting(false);
        setSubmitted(true);
    }, 1500);
  };

  return (
    <section id="contact" className="relative py-24 bg-[#0a0a0a]">
      <div className="max-width mx-auto px-6 lg:px-12 relative z-10">
        <div className="text-center mb-16">
          <span className="text-[#00ff88] font-bold uppercase tracking-widest text-sm mb-4 block">Get in touch</span>
          <h2 className="text-4xl lg:text-6xl font-black text-white uppercase">Ready to join the complex?</h2>
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg">
            Whether you want to book a court, enroll in coaching, or just say hello, we're here to help.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* Contact Form */}
          <div className="bg-[#1a1a1a] p-8 sm:p-12 rounded-[40px] border border-white/5 shadow-2xl">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-20 h-20 bg-[#00ff88]/20 text-[#00ff88] rounded-full flex items-center justify-center text-4xl mb-6">
                  <i className="fas fa-check"></i>
                </div>
                <h3 className="text-3xl font-bold text-white mb-4">Message Sent!</h3>
                <p className="text-gray-400">Thank you for reaching out. Our team will contact you within 24 hours.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="mt-8 text-[#00ff88] font-bold uppercase tracking-widest hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form 
                action="https://api.web3forms.com/submit" 
                method="POST"
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                {/* Access Key Placeholder - Should be replaced by user */}
                <input type="hidden" name="access_key" value="00000000-0000-0000-0000-000000000000" />
                <input type="hidden" name="subject" value="New Inquiry from Global Sports Website" />
                <input type="hidden" name="from_name" value="Global Sports Complex Web" />
                
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Your Name</label>
                    <input 
                      type="text" 
                      name="name" 
                      required 
                      placeholder="John Doe"
                      className="w-full bg-[#242424] border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-[#00d4ff] outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Email Address</label>
                    <input 
                      type="email" 
                      name="email" 
                      required 
                      placeholder="john@example.com"
                      className="w-full bg-[#242424] border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-[#00d4ff] outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Phone Number</label>
                    <input 
                      type="tel" 
                      name="phone" 
                      required 
                      placeholder="98xxxxxx33"
                      className="w-full bg-[#242424] border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-[#00d4ff] outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Preferred Sport</label>
                    <select 
                      name="sport"
                      className="w-full bg-[#242424] border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-[#00d4ff] outline-none transition-all appearance-none"
                    >
                      <option>Lawn Tennis</option>
                      <option>Basketball</option>
                      <option>Pickleball</option>
                      <option>Cricket</option>
                      <option>Football</option>
                      <option>Coaching Inquiry</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Your Message</label>
                  <textarea 
                    name="message" 
                    rows={4} 
                    required 
                    placeholder="How can we help you?"
                    className="w-full bg-[#242424] border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-[#00d4ff] outline-none transition-all resize-none"
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full py-5 bg-gradient-to-r from-[#00d4ff] to-[#00ff88] text-black font-black rounded-2xl hover:scale-[1.02] active:scale-95 transition-all shadow-xl disabled:opacity-50"
                >
                  {isSubmitting ? 'SENDING...' : 'SEND MESSAGE'}
                </button>
              </form>
            )}
          </div>

          {/* Info & Map */}
          <div className="space-y-8">
            <div className="bg-[#1a1a1a] p-10 rounded-[40px] border border-white/5 space-y-8">
              <h3 className="text-2xl font-bold text-white">Contact Information</h3>
              
              <div className="space-y-6">
                <a href={`tel:+91${PHONE_NUMBER}`} className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-[#242424] rounded-2xl flex items-center justify-center text-[#00ff88] text-xl group-hover:scale-110 transition-transform">
                    <i className="fas fa-phone-alt"></i>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Phone Number</p>
                    <p className="text-xl font-bold text-white">+91 {PHONE_NUMBER}</p>
                  </div>
                </a>

                <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-[#242424] rounded-2xl flex items-center justify-center text-[#00d4ff] text-xl group-hover:scale-110 transition-transform">
                    <i className="fas fa-envelope"></i>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Email Address</p>
                    <p className="text-xl font-bold text-white">{CONTACT_EMAIL}</p>
                  </div>
                </a>

                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-[#242424] rounded-2xl flex items-center justify-center text-[#ff6b35] text-xl group-hover:scale-110 transition-transform">
                    <i className="fas fa-map-marker-alt"></i>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Location</p>
                    <p className="text-lg font-bold text-white">Global Sports Complex, Sector 75, Noida</p>
                  </div>
                </div>
              </div>

              {/* Social Icons */}
              <div className="flex gap-4 pt-4">
                {['instagram', 'whatsapp', 'facebook', 'youtube'].map((platform) => (
                    <a 
                        key={platform}
                        href="#"
                        className="w-12 h-12 bg-[#242424] rounded-xl flex items-center justify-center text-white hover:bg-white hover:text-black transition-all"
                    >
                        <i className={`fab fa-${platform}`}></i>
                    </a>
                ))}
              </div>
            </div>

            {/* Simple Map Embed */}
            <div className="h-64 rounded-[40px] overflow-hidden border border-white/5 relative group">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.5664526013396!2d77.39!3d28.57!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM0JzEyLjAiTiA3N8KwMjMnMjQuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(0.7)' }} 
                allowFullScreen={true}
                loading="lazy" 
              ></iframe>
              <div className="absolute inset-0 pointer-events-none border-4 border-white/5 rounded-[40px]"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
