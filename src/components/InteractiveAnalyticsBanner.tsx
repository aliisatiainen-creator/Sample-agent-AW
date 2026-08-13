import React, { useState } from 'react';
import { Activity, BarChart2, Zap, ChevronDown, ChevronUp } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, Tooltip, XAxis } from 'recharts';

interface AnalyticsBannerProps {
  onExploreClick?: () => void;
}

const ANALYTICS_TREND_DATA = [
  { time: '09:30', index: 5410, volume: 120 },
  { time: '10:30', index: 5418, volume: 210 },
  { time: '11:30', index: 5425, volume: 180 },
  { time: '12:30', index: 5420, volume: 140 },
  { time: '13:30', index: 5428, volume: 290 },
  { time: '14:30', index: 5435, volume: 340 },
  { time: '15:30', index: 5442, volume: 420 },
  { time: '16:00', index: 5448, volume: 510 },
];

export const InteractiveAnalyticsBanner: React.FC<AnalyticsBannerProps> = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="w-full flex flex-col gap-4 font-mono">
      {/* Primary dark geometric banner */}
      <div
        onClick={() => setExpanded(!expanded)}
        className="w-full h-32 relative bg-[#18181B] text-white border border-[#18181B] cursor-pointer group transition-all p-8 flex items-center justify-between"
      >
        {/* Geometric Corner Accent Markers */}
        <div className="absolute -top-1 -left-1 w-2 h-2 bg-[#18181B] border border-white" />
        <div className="absolute -top-1 -right-1 w-2 h-2 bg-[#18181B] border border-white" />
        <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-[#18181B] border border-white" />
        <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-[#18181B] border border-white" />

        <div className="flex items-center gap-4 z-10">
          <div className="w-10 h-10 border border-white/40 bg-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-[#18181B] transition-colors">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-bold tracking-tight uppercase">REAL_TIME_MARKET_ANALYTICS</h3>
            <p className="text-xs text-[#A1A1AA] uppercase tracking-wider hidden sm:block mt-1">
              INSTANT STREAM METRICS // LIQUIDITY DEPTH // TECHNICAL INDICATORS
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 border border-white/30 px-4 py-2 text-xs font-mono tracking-widest uppercase hover:bg-white hover:text-[#18181B] transition-colors z-10">
          <span>{expanded ? 'COLLAPSE_VIEW' : 'OPEN_ANALYTICS'}</span>
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </div>
      </div>

      {/* Expanded Interactive Analytics Engine */}
      {expanded && (
        <div className="w-full p-6 bg-white border border-[#D4D4D8] space-y-6 animate-in slide-in-from-top-4 duration-300">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[#D4D4D8] pb-4">
            <div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#18181B]" />
                <h4 className="text-sm font-bold uppercase tracking-wider text-[#18181B]">
                  S&P 500 INTRA_DAY_ANALYTICS_FEED
                </h4>
              </div>
              <p className="text-xs text-[#71717A] mt-0.5">REF_COORD: 60.1699° N // AGGREGATED MARKET PRESSURE</p>
            </div>

            <div className="flex gap-2 text-xs font-mono">
              <span className="px-3 py-1.5 bg-[#18181B] text-white border border-[#18181B]">
                BUYERS: 58.4%
              </span>
              <span className="px-3 py-1.5 bg-[#F4F4F5] text-[#18181B] border border-[#D4D4D8]">
                SELLERS: 41.6%
              </span>
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 bg-[#F4F4F5] border border-[#D4D4D8]">
              <div className="text-xs text-[#71717A] flex items-center justify-between uppercase">
                <span>VOLATILITY</span>
                <BarChart2 className="w-3.5 h-3.5 text-[#18181B]" />
              </div>
              <div className="text-xl font-light text-[#18181B] mt-1">12.84 VIX</div>
              <div className="text-[10px] text-[#71717A] mt-0.5 uppercase">-0.42% STABILITY</div>
            </div>

            <div className="p-4 bg-[#F4F4F5] border border-[#D4D4D8]">
              <div className="text-xs text-[#71717A] uppercase">ADVANCERS</div>
              <div className="text-xl font-light text-[#18181B] mt-1">342 STOCKS</div>
              <div className="text-[10px] text-[#71717A] mt-0.5 uppercase">68% POSITIVE</div>
            </div>

            <div className="p-4 bg-[#F4F4F5] border border-[#D4D4D8]">
              <div className="text-xs text-[#71717A] uppercase">DECLINERS</div>
              <div className="text-xl font-light text-[#18181B] mt-1">158 STOCKS</div>
              <div className="text-[10px] text-[#71717A] mt-0.5 uppercase">32% NEGATIVE</div>
            </div>

            <div className="p-4 bg-[#18181B] text-white border border-[#18181B]">
              <div className="text-xs text-[#A1A1AA] uppercase">TOTAL_VOLUME</div>
              <div className="text-xl font-light mt-1">11.4B SHRS</div>
              <div className="text-[10px] text-[#A1A1AA] mt-0.5 uppercase">+14% VS AVG</div>
            </div>
          </div>

          {/* Mini Real-time chart */}
          <div className="h-48 w-full bg-[#F4F4F5] p-3 border border-[#D4D4D8]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ANALYTICS_TREND_DATA}>
                <XAxis dataKey="time" stroke="#71717A" fontSize={10} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#18181B',
                    borderColor: '#18181B',
                    borderRadius: '0px',
                    color: '#ffffff',
                    fontSize: '11px',
                    fontFamily: 'monospace',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="index"
                  stroke="#18181B"
                  strokeWidth={2}
                  fill="#18181B"
                  fillOpacity={0.15}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </section>
  );
};
