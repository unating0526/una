
import React from 'react';
import { COLORS, FLEET_STATS } from '../constants';

const FleetSection: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-24 md:py-32">
      <div className="text-center mb-16">
        <span className="text-red-400 font-bold uppercase tracking-widest text-xs mb-2 block">Operational Excellence</span>
        <h2 className="text-3xl md:text-5xl font-bold text-white">現代化機隊與飛安承諾</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <h3 className="text-2xl md:text-3xl font-semibold text-[#c6a87c]">年輕、節能、高效</h3>
          <p className="text-slate-400 leading-relaxed text-lg">
            中華航空持續引進新世代節能客機 A350-900 與 A321neo，透過機隊汰舊換新，提升營運效率並降低碳排放。2024 年全機隊平均機齡僅 9.6 年，並連續 12 次通過 IOSA 國際飛安認證。
          </p>
          
          <div className="grid grid-cols-3 gap-8 pt-4">
            {FLEET_STATS.map((stat, idx) => (
              <div key={idx} className="space-y-1">
                <div className="text-3xl md:text-4xl font-bold" style={{ color: stat.color }}>
                  {stat.value} <span className="text-sm font-normal opacity-70">{stat.subLabel}</span>
                </div>
                <div className="text-xs uppercase tracking-widest text-slate-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-red-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
          <div className="relative bg-white/5 border border-white/10 rounded-2xl p-12 text-center overflow-hidden">
            <i className="fa-solid fa-plane-departure text-8xl mb-8 transition-transform duration-700 group-hover:scale-110" style={{ color: COLORS.blue }}></i>
            <h4 className="text-xl font-bold text-white mb-2">Airbus A350-900</h4>
            <p className="text-slate-500 text-sm">華航永續飛行主力機種 | 添加 SAF 燃油示範機</p>
            
            {/* Visual Flair */}
            <div className="absolute top-0 right-0 p-4">
              <span className="px-3 py-1 bg-red-500/10 text-red-400 text-[10px] font-bold uppercase tracking-tighter border border-red-500/20 rounded">Sustainable Wing</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FleetSection;
