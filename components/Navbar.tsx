
import React from 'react';
import { COLORS } from '../constants';

interface NavbarProps {
  scrolled: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ scrolled }) => {
  return (
    <nav className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 px-6 md:px-12 py-4 flex items-center justify-between ${
      scrolled ? 'bg-[#0a0b10]/90 backdrop-blur-lg border-b border-white/10 shadow-xl' : 'bg-transparent'
    }`}>
      <div className="flex items-center gap-3">
        <i className="fa-solid fa-plane-up text-2xl" style={{ color: COLORS.red }}></i>
        <span className="text-xl font-bold tracking-widest text-white uppercase">China Airlines</span>
      </div>

      <div className="hidden md:flex items-center gap-8">
        {['About', 'Fleet', 'ESG', 'Market'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-sm font-medium tracking-wider text-slate-300 hover:text-red-400 transition-colors uppercase"
          >
            {item}
          </a>
        ))}
        <button className="px-6 py-2 rounded-full border border-[#c6a87c] text-[#c6a87c] text-sm font-semibold hover:bg-[#c6a87c] hover:text-black transition-all">
          <i className="fa-solid fa-file-arrow-down mr-2"></i>
          2024 Report
        </button>
      </div>

      <div className="md:hidden">
        <i className="fa-solid fa-bars text-xl text-white"></i>
      </div>
    </nav>
  );
};

export default Navbar;
