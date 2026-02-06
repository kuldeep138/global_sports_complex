
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="relative py-24 overflow-hidden bg-[#121212]">
      {/* Background Parallax Decoration */}
      <div 
        className="absolute inset-0 opacity-10 parallax-bg pointer-events-none"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1461896836934-ad5a2444582-1ba00456b5e3?w=1920&q=90")' }}
      ></div>

      <div className="max-width mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block px-4 py-1.5 bg-[#00d4ff]/10 text-[#00d4ff] rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              Who We Are
            </span>
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-8 leading-tight">
              WORLD-CLASS SPORTS <br /> 
              <span className="text-gray-500">FACILITIES AT NOIDA</span>
            </h2>
            <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
              <p>
                Welcome to our premier sports complex – your ultimate destination for fitness, fun, and competitive excellence! 
                Nestled in the heart of Noida Sector 75, we offer world-class facilities for multiple sports, catering to athletes of all ages and skill levels.
              </p>
              <p>
                Our complex is home to five exciting sports: Lawn Tennis, Basketball, Pickleball, Cricket, and Football. 
                Whether you're a beginner taking your first steps, or an advanced athlete preparing for competitions, 
                we have the facilities, coaching, and community to support your journey.
              </p>
              <p>
                With state-of-the-art synthetic courts, certified professional coaches, and a vibrant sporting community, 
                we're committed to nurturing talent and promoting fitness. Join us where passion meets performance!
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="p-8 bg-[#1e1e1e] rounded-3xl border border-white/5 shadow-2xl hover:border-[#00ff88] transition-colors group">
              <div className="text-4xl font-black text-white mb-2 group-hover:text-[#00ff88] transition-colors">15+</div>
              <p className="text-gray-500 uppercase font-bold text-xs tracking-widest">Coaching Staff</p>
            </div>
            <div className="p-8 bg-[#1e1e1e] rounded-3xl border border-white/5 shadow-2xl hover:border-[#ff6b35] transition-colors group">
              <div className="text-4xl font-black text-white mb-2 group-hover:text-[#ff6b35] transition-colors">5</div>
              <p className="text-gray-500 uppercase font-bold text-xs tracking-widest">Major Sports</p>
            </div>
            <div className="p-8 bg-[#1e1e1e] rounded-3xl border border-white/5 shadow-2xl hover:border-[#00d4ff] transition-colors group">
              <div className="text-4xl font-black text-white mb-2 group-hover:text-[#00d4ff] transition-colors">10k+</div>
              <p className="text-gray-500 uppercase font-bold text-xs tracking-widest">Happy Players</p>
            </div>
            <div className="p-8 bg-[#1e1e1e] rounded-3xl border border-white/5 shadow-2xl hover:border-white transition-colors group">
              <div className="text-4xl font-black text-white mb-2 group-hover:text-white transition-colors">3</div>
              <p className="text-gray-500 uppercase font-bold text-xs tracking-widest">Synthetic Courts</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
