import React, { useState } from 'react';
import { Stock } from '../types';
import { ALL_STOCKS } from '../data/marketData';
import { LayoutGrid, Layers, Filter } from 'lucide-react';

interface MarketHeatmapProps {
  onSelectStock: (stock: Stock) => void;
  darkMode?: boolean;
}

export const MarketHeatmap: React.FC<MarketHeatmapProps> = ({
  onSelectStock,
  darkMode = false,
}) => {
  const [selectedSector, setSelectedSector] = useState<string>('ALL');

  // Group stocks by sector
  const sectors = Array.from(new Set(ALL_STOCKS.map((s) => s.sector)));

  const filteredStocks =
    selectedSector === 'ALL'
      ? ALL_STOCKS
      : ALL_STOCKS.filter((s) => s.sector === selectedSector);

  const getBgColor = (changePct: number) => {
    if (changePct >= 3.0) return 'bg-emerald-700 hover:bg-emerald-600 text-white';
    if (changePct > 0) return 'bg-emerald-950/80 hover:bg-emerald-900 border-emerald-600/40 text-emerald-200';
    if (changePct === 0) return 'bg-[#27272A] hover:bg-[#3F3F46] text-white';
    if (changePct > -3.0) return 'bg-rose-950/80 hover:bg-rose-900 border-rose-600/40 text-rose-200';
    return 'bg-rose-700 hover:bg-rose-600 text-white';
  };

  return (
    <div
      className={`w-full p-6 border font-mono ${
        darkMode ? 'bg-[#09090B] border-[#27272A] text-white' : 'bg-white border-[#D4D4D8] text-[#18181B]'
      }`}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-4 border-b border-[#27272A]">
        <div>
          <div className="flex items-center gap-2">
            <LayoutGrid className="w-5 h-5 text-emerald-400" />
            <h3 className="text-lg font-bold uppercase tracking-wider">S&P 500 MARKET SECTOR HEATMAP</h3>
          </div>
          <p className="text-xs text-[#A1A1AA] mt-1 uppercase">
            RELATIVE MARKET CAP WEIGHTING & INTRA-DAY GAIN/LOSS MATRIX
          </p>
        </div>

        {/* Sector Filter Chips */}
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setSelectedSector('ALL')}
            className={`px-3 py-1 text-xs font-bold uppercase transition-colors border ${
              selectedSector === 'ALL'
                ? 'bg-white text-[#18181B] border-white'
                : 'bg-[#18181B] text-[#A1A1AA] border-[#27272A] hover:text-white'
            }`}
          >
            ALL SECTORS
          </button>
          {sectors.map((sec) => (
            <button
              key={sec}
              onClick={() => setSelectedSector(sec)}
              className={`px-3 py-1 text-xs font-bold uppercase transition-colors border ${
                selectedSector === sec
                  ? 'bg-white text-[#18181B] border-white'
                  : 'bg-[#18181B] text-[#A1A1AA] border-[#27272A] hover:text-white'
              }`}
            >
              {sec}
            </button>
          ))}
        </div>
      </div>

      {/* Heatmap Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {filteredStocks.map((stock) => {
          const isPos = stock.changePercent >= 0;
          const bgClass = getBgColor(stock.changePercent);

          return (
            <div
              key={stock.symbol}
              onClick={() => onSelectStock(stock)}
              className={`p-4 border border-transparent transition-all cursor-pointer flex flex-col justify-between h-32 relative group ${bgClass}`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-base font-bold tracking-tight uppercase block">
                    {stock.symbol}
                  </span>
                  <span className="text-[10px] opacity-80 truncate block max-w-[120px]">
                    {stock.name}
                  </span>
                </div>
                <span className="text-[9px] uppercase px-1.5 py-0.5 border border-white/20 bg-black/30 font-bold">
                  {stock.sector}
                </span>
              </div>

              <div>
                <div className="text-lg font-light tracking-tight">
                  ${stock.price.toFixed(2)}
                </div>
                <div className="text-xs font-bold mt-0.5">
                  {isPos ? '+' : ''}
                  {stock.changePercent}%
                </div>
              </div>

              {/* Hover Tooltip Overlay */}
              <div className="absolute inset-0 bg-[#18181B] text-white p-3 border border-white opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between pointer-events-none z-20">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span>{stock.symbol}</span>
                  <span>{stock.marketCap}</span>
                </div>
                <div className="text-[10px] text-[#A1A1AA] line-clamp-2">
                  {stock.description}
                </div>
                <div className="text-[10px] text-emerald-400 font-bold uppercase">
                  CLICK TO INSPECT REAL-TIME OHLC CHART →
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
