
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-black/40 z-10"></div>
      
      {/* Background Image */}
      <img 
        src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop" 
        alt="China Airlines Fleet"
        className="absolute inset-0 w-full h-full object-cover object-center scale-105 animate-[pulse_10s_infinite]"
      />

      <div className="relative z-20 text-center px-6">
        <h1 className="text-5xl md:text-8xl font-light tracking-[0.2em] text-white uppercase mb-4 drop-shadow-2xl">
          The Heart of Asia
        </h1>
        <p className="text-lg md:text-2xl font-medium tracking-[0.4em] text-[#c6a87c] uppercase">
          Flying Towards a Sustainable Future
        </p>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce text-white/70">
        <i className="fa-solid fa-chevron-down text-2xl"></i>
      </div>
    </div>
  );
};

export default Hero;
