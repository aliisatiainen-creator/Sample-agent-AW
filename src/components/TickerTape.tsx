import React from 'react';
import { MACRO_TICKERS } from '../data/marketData';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface TickerTapeProps {
  darkMode?: boolean;
}

export const TickerTape: React.FC<TickerTapeProps> = ({ darkMode = false }) => {
  return (
    <div
      className={`w-full overflow-hidden border-b font-mono text-[11px] select-none ${
        darkMode
          ? 'bg-[#09090B] border-[#27272A] text-[#A1A1AA]'
          : 'bg-[#18181B] border-[#27272A] text-[#D4D4D8]'
      }`}
    >
      <div className="flex items-center h-8 py-1">
        {/* Fixed Label */}
        <div className="px-3 bg-white text-[#18181B] font-bold text-[10px] tracking-widest uppercase flex items-center h-full z-10 shrink-0">
          GLOBAL_TAPE
        </div>

        {/* Marquee Ticker Track */}
        <div className="flex items-center gap-6 overflow-x-auto scrollbar-none whitespace-nowrap px-4 w-full">
          {MACRO_TICKERS.map((ticker) => {
            const isPos = ticker.change >= 0;
            return (
              <div
                key={ticker.symbol}
                className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer shrink-0"
              >
                <span className="font-bold uppercase tracking-wider text-white">
                  {ticker.symbol}
                </span>
                <span className="font-medium">{ticker.price}</span>
                <span
                  className={`flex items-center text-[10px] font-bold ${
                    isPos ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {isPos ? <TrendingUp className="w-3 h-3 mr-0.5" /> : <TrendingDown className="w-3 h-3 mr-0.5" />}
                  {isPos ? '+' : ''}
                  {ticker.change}%
                </span>
                <span className="text-[#52525B] mx-1">|</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
