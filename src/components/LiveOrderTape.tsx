import React, { useState, useEffect } from 'react';
import { OrderTapeItem } from '../types';
import { ALL_STOCKS } from '../data/marketData';
import { Activity, Play, Pause, Filter, ShieldAlert } from 'lucide-react';

interface LiveOrderTapeProps {
  darkMode?: boolean;
}

export const LiveOrderTape: React.FC<LiveOrderTapeProps> = ({ darkMode = false }) => {
  const [tapeItems, setTapeItems] = useState<OrderTapeItem[]>([]);
  const [isLive, setIsLive] = useState<boolean>(true);
  const [selectedSymbol, setSelectedSymbol] = useState<string>('ALL');

  useEffect(() => {
    // Generate initial tape batch
    const initial: OrderTapeItem[] = Array.from({ length: 15 }).map((_, idx) => {
      const stock = ALL_STOCKS[idx % ALL_STOCKS.length];
      const side: 'BUY' | 'SELL' = Math.random() > 0.48 ? 'BUY' : 'SELL';
      const now = new Date(Date.now() - (15 - idx) * 1200);
      return {
        id: `t-${idx}-${Date.now()}`,
        time: now.toTimeString().split(' ')[0],
        symbol: stock.symbol,
        price: Number((stock.price * (1 + (Math.random() - 0.5) * 0.005)).toFixed(2)),
        size: Math.floor(Math.random() * 250 + 1) * 100,
        side,
        venue: ['NASDAQ', 'NYSE', 'ARCA', 'EDGX', 'IEX'][Math.floor(Math.random() * 5)],
      };
    });
    setTapeItems(initial.reverse());
  }, []);

  // Streaming real-time ticks
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      const stock = ALL_STOCKS[Math.floor(Math.random() * ALL_STOCKS.length)];
      const side: 'BUY' | 'SELL' = Math.random() > 0.48 ? 'BUY' : 'SELL';
      const newItem: OrderTapeItem = {
        id: `t-${Date.now()}-${Math.random()}`,
        time: new Date().toTimeString().split(' ')[0],
        symbol: stock.symbol,
        price: Number((stock.price * (1 + (Math.random() - 0.5) * 0.004)).toFixed(2)),
        size: Math.floor(Math.random() * 300 + 1) * 100,
        side,
        venue: ['NASDAQ', 'NYSE', 'ARCA', 'EDGX', 'IEX'][Math.floor(Math.random() * 5)],
      };

      setTapeItems((prev) => [newItem, ...prev.slice(0, 24)]);
    }, 1200);

    return () => clearInterval(interval);
  }, [isLive]);

  const filteredItems =
    selectedSymbol === 'ALL'
      ? tapeItems
      : tapeItems.filter((i) => i.symbol === selectedSymbol);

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
            <Activity className="w-5 h-5 text-emerald-400 animate-pulse" />
            <h3 className="text-lg font-bold uppercase tracking-wider">
              INSTITUTIONAL TIME & SALES (LIVE TAPE)
            </h3>
          </div>
          <p className="text-xs text-[#A1A1AA] mt-1 uppercase">
            DIRECT DIRECTED ORDER EXECUTION FEED // NASDAQ & NYSE MATCHING ENGINES
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Symbol Filter */}
          <select
            value={selectedSymbol}
            onChange={(e) => setSelectedSymbol(e.target.value)}
            className="bg-[#18181B] text-white text-xs font-bold uppercase border border-[#3F3F46] px-3 py-1.5 outline-none cursor-pointer"
          >
            <option value="ALL">ALL SYMBOLS</option>
            {ALL_STOCKS.map((s) => (
              <option key={s.symbol} value={s.symbol}>
                {s.symbol}
              </option>
            ))}
          </select>

          {/* Pause / Resume Button */}
          <button
            onClick={() => setIsLive(!isLive)}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase border transition-colors ${
              isLive
                ? 'bg-emerald-950 text-emerald-300 border-emerald-600'
                : 'bg-rose-950 text-rose-300 border-rose-600'
            }`}
          >
            {isLive ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isLive ? 'STREAMING' : 'PAUSED'}</span>
          </button>
        </div>
      </div>

      {/* Tape Table */}
      <div className="overflow-x-auto border border-[#27272A] bg-[#000000]">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[#27272A] bg-[#18181B] text-[#A1A1AA] uppercase tracking-wider text-[10px]">
              <th className="py-2.5 px-4 font-bold">TIME</th>
              <th className="py-2.5 px-4 font-bold">SYMBOL</th>
              <th className="py-2.5 px-4 font-bold">EXECUTION PRICE</th>
              <th className="py-2.5 px-4 font-bold">VOLUME (SHARES)</th>
              <th className="py-2.5 px-4 font-bold">SIDE</th>
              <th className="py-2.5 px-4 font-bold text-right">MATCH VENUE</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#18181B] text-white font-mono">
            {filteredItems.map((item) => {
              const isBuy = item.side === 'BUY';
              return (
                <tr
                  key={item.id}
                  className="hover:bg-[#18181B] transition-colors animate-in fade-in duration-150"
                >
                  <td className="py-2 px-4 text-[#A1A1AA] text-[11px]">{item.time}</td>
                  <td className="py-2 px-4 font-bold text-white uppercase">{item.symbol}</td>
                  <td className={`py-2 px-4 font-bold ${isBuy ? 'text-emerald-400' : 'text-rose-400'}`}>
                    ${item.price.toFixed(2)}
                  </td>
                  <td className="py-2 px-4 text-white font-bold">{item.size.toLocaleString()}</td>
                  <td className="py-2 px-4">
                    <span
                      className={`px-2 py-0.5 text-[10px] font-bold border uppercase ${
                        isBuy
                          ? 'bg-emerald-950 text-emerald-300 border-emerald-600'
                          : 'bg-rose-950 text-rose-300 border-rose-600'
                      }`}
                    >
                      {item.side}
                    </span>
                  </td>
                  <td className="py-2 px-4 text-right text-[#71717A] text-[10px] font-bold">
                    {item.venue}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
