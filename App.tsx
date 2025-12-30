
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FleetSection from './components/FleetSection';
import ESGSection from './components/ESGSection';
import MarketSection from './components/MarketSection';
import Footer from './components/Footer';
import AIAssistant from './components/AIAssistant';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative">
      <Navbar scrolled={scrolled} />
      <main className="flex-grow">
        <Hero />
        <section id="fleet">
          <FleetSection />
        </section>
        <section id="esg" className="bg-[#12141d]">
          <ESGSection />
        </section>
        <section id="market">
          <MarketSection />
        </section>
      </main>
      <Footer />
      <AIAssistant />
    </div>
  );
};

export default App;
