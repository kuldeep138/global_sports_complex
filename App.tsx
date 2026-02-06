
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import SportSection from './components/SportSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import { SPORTS_DATA } from './constants';

const App: React.FC = () => {
  return (
    <div className="bg-[#0a0a0a] min-h-screen text-white overflow-x-hidden selection:bg-[#00d4ff] selection:text-black">
      <Header />
      
      <main>
        <Hero />
        
        <About />

        {/* Sports Sections with Alternating Layouts */}
        {SPORTS_DATA.map((sport, index) => (
          <SportSection 
            key={sport.id} 
            sport={sport} 
            reverse={index % 2 !== 0} 
          />
        ))}

        <Contact />
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default App;
