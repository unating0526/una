
import React from 'react';
import { COLORS } from '../constants';

const Footer: React.FC = () => {
  const logs = [
    { v: 'v5.0.0', date: '2025-12-30', log: 'Official Corporate Site Launch. Integrated Materiality Matrix.', status: 'Stable', color: COLORS.blue },
    { v: 'v4.2.1', date: '2025-11-15', log: 'Updated Fleet Data and SAF usage metrics.', status: 'Patch', color: '#333' },
    { v: 'v3.0.0', date: '2025-10-01', log: 'System Architecture Re-design. Migrated to React SPA.', status: 'Major', color: '#333' },
  ];

  return (
    <footer className="bg-black border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 mb-16">
          <div className="space-y-2">
            <h4 className="text-white font-bold uppercase tracking-widest text-lg">System Digital Footprint</h4>
            <p className="text-slate-500 text-sm">官方網站版本更新與維護紀錄 (Corporate Portal Maintenance Log)</p>
          </div>
          <div className="opacity-60 hover:opacity-100 transition-opacity">
            <img src="https://www.china-airlines.com/nz/en/Images/CI_Logo_tcm313-25272.png" alt="CAL Logo" className="h-10" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-[10px] uppercase tracking-widest text-slate-500">
                <th className="pb-4 font-normal">Version</th>
                <th className="pb-4 font-normal">Date</th>
                <th className="pb-4 font-normal">Change Log</th>
                <th className="pb-4 font-normal text-right">Status</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {logs.map((log, i) => (
                <tr key={i} className="border-t border-white/5 group hover:bg-white/5 transition-colors">
                  <td className="py-4 text-slate-300 font-mono">{log.v}</td>
                  <td className="py-4 text-slate-500">{log.date}</td>
                  <td className="py-4 text-slate-400">{log.log}</td>
                  <td className="py-4 text-right">
                    <span className="px-3 py-1 rounded text-[10px] font-bold uppercase tracking-widest" style={{ background: log.color, color: '#fff' }}>
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-24 pt-8 border-t border-white/5 text-center space-y-2">
          <div className="text-slate-600 text-[10px] uppercase tracking-widest">
            Copyright © 2025 China Airlines. All Rights Reserved.
          </div>
          <div className="text-slate-700 text-[10px] uppercase tracking-widest">
            Designed by Gemini AI & World-Class Frontend Team. Data Source: 2024 Sustainability Report.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
