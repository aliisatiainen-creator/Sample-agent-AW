import React from 'react';
import { Gauge, ShieldAlert, TrendingUp, BarChart2, Scale } from 'lucide-react';

interface ProMacroPulseProps {
  darkMode?: boolean;
}

export const ProMacroPulse: React.FC<ProMacroPulseProps> = ({ darkMode = false }) => {
  return (
    <div
      className={`w-full p-6 border font-mono ${
        darkMode ? 'bg-[#09090B] border-[#27272A] text-white' : 'bg-white border-[#D4D4D8] text-[#18181B]'
      }`}
    >
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#27272A]">
        <div className="flex items-center gap-2">
          <Gauge className="w-5 h-5 text-emerald-400" />
          <h3 className="text-sm font-bold uppercase tracking-wider">
            MACRO MARKET PULSE & SENTIMENT
          </h3>
        </div>
        <span className="text-[10px] text-[#A1A1AA] uppercase tracking-widest border border-[#3F3F46] px-2 py-0.5 bg-[#18181B]">
          REGIME: BULLISH_EXPANSION
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Fear & Greed Gauge */}
        <div className="p-4 border border-[#27272A] bg-[#18181B] flex flex-col justify-between">
          <div className="text-[10px] text-[#A1A1AA] uppercase flex justify-between items-center">
            <span>FEAR & GREED INDEX</span>
            <span className="text-emerald-400 font-bold">68 / 100</span>
          </div>
          <div className="text-xl font-bold uppercase text-white mt-2">
            GREED
          </div>
          <div className="w-full bg-[#27272A] h-2 mt-3 overflow-hidden border border-[#3F3F46]">
            <div className="bg-emerald-400 h-full w-[68%]" />
          </div>
        </div>

        {/* Market Breadth Ratio */}
        <div className="p-4 border border-[#27272A] bg-[#18181B] flex flex-col justify-between">
          <div className="text-[10px] text-[#A1A1AA] uppercase flex justify-between items-center">
            <span>MARKET BREADTH</span>
            <BarChart2 className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="text-xs font-bold text-white mt-2 flex justify-between">
            <span className="text-emerald-400">342 ADVANCERS (68%)</span>
            <span className="text-rose-400">158 DECLINERS (32%)</span>
          </div>
          <div className="w-full bg-rose-600 h-2 mt-3 overflow-hidden border border-[#3F3F46] flex">
            <div className="bg-emerald-500 h-full w-[68%]" />
          </div>
        </div>

        {/* Put / Call Ratio */}
        <div className="p-4 border border-[#27272A] bg-[#18181B] flex flex-col justify-between">
          <div className="text-[10px] text-[#A1A1AA] uppercase flex justify-between items-center">
            <span>PUT / CALL RATIO</span>
            <Scale className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="text-xl font-bold uppercase text-white mt-2">
            0.82 <span className="text-xs text-emerald-400 font-normal">(BULLISH)</span>
          </div>
          <div className="text-[10px] text-[#A1A1AA] mt-1 uppercase">
            OPTIONS FLOW LEANING CALL HEAVY
          </div>
        </div>

        {/* 10Y/2Y Yield Spread */}
        <div className="p-4 border border-[#27272A] bg-[#18181B] flex flex-col justify-between">
          <div className="text-[10px] text-[#A1A1AA] uppercase flex justify-between items-center">
            <span>10Y - 2Y TREASURY SPREAD</span>
            <TrendingUp className="w-3.5 h-3.5 text-[#A1A1AA]" />
          </div>
          <div className="text-xl font-bold uppercase text-white mt-2">
            -0.14% <span className="text-xs text-amber-400 font-normal">(UN-INVERTING)</span>
          </div>
          <div className="text-[10px] text-[#A1A1AA] mt-1 uppercase">
            FED RATE CUT CYCLE PRICED IN
          </div>
        </div>
      </div>
    </div>
  );
};
