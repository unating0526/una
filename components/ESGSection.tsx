
import React from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, ZAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { MATERIALITY_DATA, COLORS } from '../constants';

const ESGSection: React.FC = () => {
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-[#1a1c29] border border-white/10 p-3 rounded-lg shadow-2xl">
          <p className="text-white font-bold mb-1">{data.name}</p>
          <p className="text-slate-400 text-xs">衝擊度: {data.impact}</p>
          <p className="text-slate-400 text-xs">關注度: {data.stakeholder}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-24 md:py-32">
      <div className="text-center mb-16">
        <span className="text-red-400 font-bold uppercase tracking-widest text-xs mb-2 block">Sustainability Strategy</span>
        <h2 className="text-3xl md:text-5xl font-bold text-white">重大性分析與氣候行動</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-lg font-semibold text-slate-300">2024 重大議題分析 (Materiality Matrix)</h4>
            <div className="flex gap-4 text-[10px] uppercase tracking-widest">
              <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-red-400"></span> Social</div>
              <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-cyan-400"></span> Env</div>
              <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-indigo-400"></span> Gov</div>
            </div>
          </div>
          
          <div className="h-[450px] w-full glass-panel rounded-2xl p-6 relative">
            {/* Axis Labels */}
            <div className="absolute left-4 top-1/2 -translate-y-1/2 -rotate-90 text-[10px] uppercase tracking-[0.3em] text-slate-500 origin-left">
              Stakeholder Interest
            </div>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] text-slate-500">
              Impact on Business
            </div>

            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis 
                  type="number" 
                  dataKey="impact" 
                  name="Impact" 
                  unit="%" 
                  domain={[0, 100]} 
                  hide
                />
                <YAxis 
                  type="number" 
                  dataKey="stakeholder" 
                  name="Stakeholder" 
                  unit="%" 
                  domain={[0, 100]}
                  hide
                />
                <ZAxis type="number" range={[100, 500]} />
                <Tooltip content={<CustomTooltip />} />
                <Scatter name="Topics" data={MATERIALITY_DATA}>
                  {MATERIALITY_DATA.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.category === 'Social' ? COLORS.red : entry.category === 'Environment' ? '#22d3ee' : COLORS.purple}
                      className="cursor-pointer drop-shadow-[0_0_10px_rgba(255,255,255,0.3)] hover:scale-125 transition-transform duration-300"
                    />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-2xl border-l-4 border-cyan-500 group hover:bg-white/5 transition-all">
            <div className="flex items-center gap-3 mb-4">
              <i className="fa-solid fa-leaf text-cyan-400 text-xl"></i>
              <h4 className="font-semibold text-white">碳排放管理</h4>
            </div>
            <div className="text-4xl font-mono font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">6,228,363</div>
            <p className="text-xs text-slate-500 uppercase tracking-widest mt-2">範疇一碳排放量 (噸CO2e)</p>
          </div>

          <div className="glass-panel p-6 rounded-2xl border-l-4 border-[#c6a87c] group hover:bg-white/5 transition-all">
            <div className="flex items-center gap-3 mb-4">
              <i className="fa-solid fa-droplet text-[#c6a87c] text-xl"></i>
              <h4 className="font-semibold text-white">永續燃油 (SAF)</h4>
            </div>
            <div className="text-4xl font-mono font-bold text-slate-100 group-hover:text-[#c6a87c] transition-colors">0.0011%</div>
            <p className="text-xs text-slate-500 uppercase tracking-widest mt-2">2024 添加率 (目標逐年提升)</p>
          </div>

          <div className="glass-panel p-6 rounded-2xl border-l-4 border-[#e06377] group hover:bg-white/5 transition-all">
            <div className="flex items-center gap-3 mb-4">
              <i className="fa-solid fa-users text-[#e06377] text-xl"></i>
              <h4 className="font-semibold text-white">員工照護</h4>
            </div>
            <div className="text-4xl font-mono font-bold text-slate-100 group-hover:text-[#e06377] transition-colors">99.14%</div>
            <p className="text-xs text-slate-500 uppercase tracking-widest mt-2">團體協約涵蓋率</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ESGSection;
