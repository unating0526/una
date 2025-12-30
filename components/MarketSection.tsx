
import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend } from 'recharts';
import { COMPETITOR_DATA, COLORS } from '../constants';

const MarketSection: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-24 md:py-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-red-400 font-bold uppercase tracking-widest text-xs mb-2 block">Market Position</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">產業競爭力分析</h2>
          <p className="text-slate-400 leading-relaxed text-lg mb-8">
            依據 S&P Global 永續年鑑與 QuickseeK 聲譽調查，華航在 ESG 治理與飛安表現上領先同業。透過現代化 A350 與 A321neo 機隊，我們在區域航線競爭力顯著提升。
          </p>
          
          <ul className="space-y-4">
            <li className="flex items-center gap-4 group">
              <span className="w-3 h-3 rounded-full bg-red-400 group-hover:scale-150 transition-transform"></span>
              <span className="text-slate-200"><strong>華航 (CAL)</strong>: ESG 領航者，飛安滿分表現</span>
            </li>
            <li className="flex items-center gap-4 group">
              <span className="w-3 h-3 rounded-full bg-emerald-400 group-hover:scale-150 transition-transform"></span>
              <span className="text-slate-400"><strong>競業 G (Eva)</strong>: 獲利能力強，營運績效高</span>
            </li>
            <li className="flex items-center gap-4 group">
              <span className="w-3 h-3 rounded-full bg-slate-500 group-hover:scale-150 transition-transform"></span>
              <span className="text-slate-400"><strong>競業 S (Starlux)</strong>: 品牌聲量大，機隊新穎</span>
            </li>
          </ul>
        </div>

        <div className="h-[450px] w-full bg-gradient-to-br from-white/5 to-transparent rounded-3xl p-8 border border-white/5">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={COMPETITOR_DATA}>
              <PolarGrid stroke="rgba(255,255,255,0.1)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} hide />
              <Radar
                name="China Airlines"
                dataKey="CAL"
                stroke={COLORS.red}
                fill={COLORS.red}
                fillOpacity={0.6}
              />
              <Radar
                name="Eva Air"
                dataKey="Eva"
                stroke="#10b981"
                fill="#10b981"
                fillOpacity={0.2}
              />
              <Radar
                name="Starlux"
                dataKey="Starlux"
                stroke="#64748b"
                fill="#64748b"
                fillOpacity={0.2}
              />
              <Legend wrapperStyle={{ paddingTop: '20px' }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default MarketSection;
