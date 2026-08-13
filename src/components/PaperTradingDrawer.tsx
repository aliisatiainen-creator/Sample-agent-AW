import React from 'react';
import { PaperTrade } from '../types';
import { X, Briefcase, Trash2, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

interface PaperTradingDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  trades: PaperTrade[];
  onCloseTrade: (id: string) => void;
  onClearAll: () => void;
  darkMode?: boolean;
}

export const PaperTradingDrawer: React.FC<PaperTradingDrawerProps> = ({
  isOpen,
  onClose,
  trades,
  onCloseTrade,
  onClearAll,
  darkMode = true,
}) => {
  if (!isOpen) return null;

  const totalPnl = trades.reduce((acc, t) => acc + t.pnl, 0);
  const totalValue = trades.reduce((acc, t) => acc + t.shares * t.currentPrice, 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs font-mono animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-[#09090B] border-l border-[#27272A] text-white h-full flex flex-col shadow-2xl">
        {/* Drawer Header */}
        <div className="p-5 border-b border-[#27272A] flex items-center justify-between bg-[#18181B]">
          <div className="flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-emerald-400" />
            <div>
              <h3 className="font-bold text-sm uppercase tracking-wider">
                PAPER TRADING LEDGER
              </h3>
              <p className="text-[10px] text-[#A1A1AA] uppercase">
                REAL-TIME SIMULATED PORTFOLIO POSITIONS
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 text-[#A1A1AA] hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Portfolio Summary Bar */}
        <div className="p-4 bg-[#18181B] border-b border-[#27272A] grid grid-cols-2 gap-4">
          <div>
            <div className="text-[10px] text-[#A1A1AA] uppercase">TOTAL PORTFOLIO VALUE</div>
            <div className="text-lg font-bold mt-0.5">${totalValue.toFixed(2)}</div>
          </div>
          <div>
            <div className="text-[10px] text-[#A1A1AA] uppercase">UNREALIZED P&L</div>
            <div
              className={`text-lg font-bold mt-0.5 flex items-center gap-1 ${
                totalPnl >= 0 ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              {totalPnl >= 0 ? '+' : ''}${totalPnl.toFixed(2)}
            </div>
          </div>
        </div>

        {/* Trades List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {trades.length === 0 ? (
            <div className="py-16 text-center text-xs text-[#71717A] uppercase space-y-2">
              <DollarSign className="w-8 h-8 mx-auto text-[#27272A]" />
              <p>NO ACTIVE SIMULATED POSITIONS</p>
              <p className="text-[10px] text-[#A1A1AA]">
                OPEN ANY STOCK MODAL AND EXECUTE A BUY/SELL ORDER TO TEST YOUR STRATEGY.
              </p>
            </div>
          ) : (
            trades.map((t) => {
              const isProfit = t.pnl >= 0;
              return (
                <div
                  key={t.id}
                  className="p-3 bg-[#18181B] border border-[#27272A] flex justify-between items-center group hover:border-white transition-colors"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm uppercase text-white">{t.symbol}</span>
                      <span
                        className={`text-[9px] font-bold px-1.5 py-0.2 border uppercase ${
                          t.side === 'BUY'
                            ? 'bg-emerald-950 text-emerald-300 border-emerald-600'
                            : 'bg-rose-950 text-rose-300 border-rose-600'
                        }`}
                      >
                        {t.side}
                      </span>
                    </div>
                    <div className="text-[10px] text-[#A1A1AA] mt-1">
                      {t.shares} SHARES @ ${t.entryPrice.toFixed(2)}
                    </div>
                  </div>

                  <div className="text-right flex items-center gap-3">
                    <div>
                      <div className="text-xs font-bold text-white">
                        ${(t.shares * t.currentPrice).toFixed(2)}
                      </div>
                      <div
                        className={`text-[10px] font-bold ${
                          isProfit ? 'text-emerald-400' : 'text-rose-400'
                        }`}
                      >
                        {isProfit ? '+' : ''}${t.pnl.toFixed(2)} ({t.pnlPercent.toFixed(2)}%)
                      </div>
                    </div>
                    <button
                      onClick={() => onCloseTrade(t.id)}
                      className="p-1.5 text-[#A1A1AA] hover:text-rose-400 hover:bg-rose-950/40 border border-transparent hover:border-rose-600 transition-colors"
                      title="Close Position"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {trades.length > 0 && (
          <div className="p-4 border-t border-[#27272A] bg-[#18181B]">
            <button
              onClick={onClearAll}
              className="w-full py-2 bg-rose-950 text-rose-300 border border-rose-600 text-xs font-bold uppercase hover:bg-rose-900 transition-colors flex items-center justify-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>CLEAR ALL POSITIONS</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
