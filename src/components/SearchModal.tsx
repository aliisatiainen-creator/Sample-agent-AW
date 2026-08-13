import React, { useState, useEffect } from 'react';
import { Search, X, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Stock, IndexItem } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  stocks: Stock[];
  indices: IndexItem[];
  onSelectStock: (stock: Stock) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  stocks,
  indices,
  onSelectStock,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          const button = document.querySelector('header button');
          if (button) (button as HTMLElement).click();
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredStocks = stocks.filter(
    (s) =>
      s.symbol.toLowerCase().includes(query.toLowerCase()) ||
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.sector.toLowerCase().includes(query.toLowerCase())
  );

  const filteredIndices = indices.filter(
    (i) =>
      i.symbol.toLowerCase().includes(query.toLowerCase()) ||
      i.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-black/70 backdrop-blur-xs transition-opacity animate-in fade-in duration-200 font-mono">
      <div className="bg-[#09090B] text-white w-full max-w-2xl border border-[#27272A] shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        {/* Search Input Bar */}
        <div className="p-4 border-b border-[#27272A] flex items-center gap-3 bg-[#18181B]">
          <Search className="w-5 h-5 text-emerald-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="SEARCH SYMBOL, NAME, OR SECTOR (e.g. NVDA, TECH)..."
            className="flex-1 bg-transparent border-none text-xs tracking-wider outline-none text-white placeholder-[#71717A] uppercase font-bold"
            autoFocus
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-[#A1A1AA] hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="text-[10px] font-bold px-2 py-1 bg-white text-[#18181B] hover:bg-[#E4E4E7] uppercase"
          >
            ESC
          </button>
        </div>

        {/* Results Body */}
        <div className="p-4 overflow-y-auto flex-1 space-y-6">
          {/* Popular Chips */}
          {!query && (
            <div>
              <div className="text-[10px] font-bold text-[#A1A1AA] uppercase tracking-widest mb-2.5">
                POPULAR_QUERIES
              </div>
              <div className="flex flex-wrap gap-2">
                {['NVDA', 'AAPL', 'S&P 500', 'TSLA', 'AMZN', 'MU', 'SMCI'].map((chip) => (
                  <button
                    key={chip}
                    onClick={() => setQuery(chip)}
                    className="px-3 py-1.5 bg-[#18181B] border border-[#27272A] text-white text-xs font-bold hover:bg-white hover:text-[#18181B] transition-colors flex items-center gap-1.5 uppercase"
                  >
                    <TrendingUp className="w-3 h-3 text-emerald-400" />
                    {chip}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Indices Section */}
          {filteredIndices.length > 0 && (
            <div>
              <div className="text-[10px] font-bold text-[#A1A1AA] uppercase tracking-widest mb-2">
                INDICES ({filteredIndices.length})
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {filteredIndices.map((idx) => (
                  <div
                    key={idx.symbol}
                    className="p-3 border border-[#27272A] bg-[#18181B] hover:border-white transition-all flex items-center justify-between cursor-pointer"
                  >
                    <div>
                      <div className="font-bold text-xs uppercase text-white">{idx.name}</div>
                      <div className="text-[10px] text-[#A1A1AA]">{idx.symbol}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-bold">{idx.price.toLocaleString()}</div>
                      <div
                        className={`text-[10px] font-bold ${
                          idx.changePercent >= 0 ? 'text-emerald-400' : 'text-rose-400'
                        }`}
                      >
                        {idx.changePercent >= 0 ? '+' : ''}
                        {idx.changePercent}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Stocks Section */}
          <div>
            <div className="text-[10px] font-bold text-[#A1A1AA] uppercase tracking-widest mb-2">
              EQUITIES ({filteredStocks.length})
            </div>
            {filteredStocks.length === 0 ? (
              <div className="py-8 text-center text-xs text-[#A1A1AA] uppercase">
                NO_MATCHING_SYMBOLS_FOUND
              </div>
            ) : (
              <div className="divide-y divide-[#27272A]">
                {filteredStocks.map((stock) => (
                  <div
                    key={stock.symbol}
                    onClick={() => {
                      onSelectStock(stock);
                      onClose();
                    }}
                    className="py-3 px-2 hover:bg-[#18181B] transition-colors flex items-center justify-between cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-[#18181B] border border-[#27272A] text-white font-bold text-xs flex items-center justify-center group-hover:border-white transition-colors">
                        {stock.symbol.slice(0, 3)}
                      </div>
                      <div>
                        <div className="font-bold text-xs text-white flex items-center gap-2">
                          <span className="group-hover:underline">{stock.symbol}</span>
                          <span className="text-[9px] text-[#A1A1AA] px-1.5 py-0.5 bg-[#18181B] border border-[#27272A] uppercase">
                            {stock.sector}
                          </span>
                        </div>
                        <div className="text-[10px] text-[#A1A1AA] truncate max-w-xs">{stock.name}</div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-xs font-bold text-white">
                        ${stock.price.toFixed(2)}
                      </div>
                      <div
                        className={`text-[10px] font-bold flex items-center justify-end gap-0.5 ${
                          stock.changePercent >= 0 ? 'text-emerald-400' : 'text-rose-400'
                        }`}
                      >
                        {stock.changePercent >= 0 ? (
                          <ArrowUpRight className="w-3 h-3" />
                        ) : (
                          <ArrowDownRight className="w-3 h-3" />
                        )}
                        {stock.changePercent >= 0 ? '+' : ''}
                        {stock.changePercent}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-3 bg-[#18181B] border-t border-[#27272A] text-[10px] text-[#A1A1AA] flex justify-between items-center uppercase tracking-widest">
          <span>SELECT_EQUITY_TO_INSPECT</span>
          <span>GEO_MARKETS_ENGINE</span>
        </div>
      </div>
    </div>
  );
};
