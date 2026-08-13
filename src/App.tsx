import { useState, useEffect } from 'react';
import {
  ChevronDown,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  Bookmark,
  Sparkles,
  SlidersHorizontal,
} from 'lucide-react';
import { Header } from './components/Header';
import { SearchModal } from './components/SearchModal';
import { StockDetailModal } from './components/StockDetailModal';
import { InteractiveAnalyticsBanner } from './components/InteractiveAnalyticsBanner';
import { Footer } from './components/Footer';
import { TickerTape } from './components/TickerTape';
import { MarketHeatmap } from './components/MarketHeatmap';
import { LiveOrderTape } from './components/LiveOrderTape';
import { EconomicCalendar } from './components/EconomicCalendar';
import { ProMacroPulse } from './components/ProMacroPulse';
import { PaperTradingDrawer } from './components/PaperTradingDrawer';
import { DisqusForum } from './components/DisqusForum';
import {
  INDICES_DATA,
  SUB_INDICES_LINKS,
  HIGHEST_VOLUME_STOCKS,
  MOST_VOLATILE_STOCKS,
  POPULAR_US_STOCKS,
  ALL_STOCKS,
} from './data/marketData';
import { Stock, IndexItem, MarketRegion, ViewMode, PaperTrade } from './types';

export default function App() {
  const [stocks, setStocks] = useState<Stock[]>(ALL_STOCKS);
  const [indices, setIndices] = useState<IndexItem[]>(INDICES_DATA);
  const [selectedStockFilter, setSelectedStockFilter] = useState<string>('NVIDIA');
  const [selectedRegion, setSelectedRegion] = useState<MarketRegion>('US');
  const [isRegionDropdownOpen, setIsRegionDropdownOpen] = useState<boolean>(false);

  const [activeView, setActiveView] = useState<ViewMode>('Dashboard');
  const [darkMode, setDarkMode] = useState<boolean>(true);

  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [selectedStockModal, setSelectedStockModal] = useState<Stock | null>(null);
  const [isPaperDrawerOpen, setIsPaperDrawerOpen] = useState<boolean>(false);

  const [paperTrades, setPaperTrades] = useState<PaperTrade[]>(() => {
    try {
      const saved = localStorage.getItem('tv_paper_trades');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [watchlist, setWatchlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('tv_watchlist');
      return saved ? JSON.parse(saved) : ['NVDA', 'AAPL', 'MSFT'];
    } catch {
      return ['NVDA', 'AAPL', 'MSFT'];
    }
  });

  const [isLiveStream, setIsLiveStream] = useState<boolean>(true);
  const [showOnlyWatchlist, setShowOnlyWatchlist] = useState<boolean>(false);

  // Keyboard hotkeys (CTRL+K for search)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Real-time market tick simulator & paper trade P&L recalculator
  useEffect(() => {
    if (!isLiveStream) return;

    const interval = setInterval(() => {
      setStocks((prevStocks) =>
        prevStocks.map((stock) => {
          const deltaPct = (Math.random() - 0.49) * 0.8;
          const newPrice = Number(Math.max(0.5, stock.price * (1 + deltaPct / 100)).toFixed(2));
          const newChangePct = Number((stock.changePercent + deltaPct * 0.1).toFixed(1));
          const newChangeAmt = Number((stock.changeAmount + (newPrice - stock.price)).toFixed(2));

          const updatedChart = [...stock.chartData];
          if (updatedChart.length > 0) {
            updatedChart[updatedChart.length - 1] = {
              ...updatedChart[updatedChart.length - 1],
              price: newPrice,
              close: newPrice,
              high: Math.max(updatedChart[updatedChart.length - 1].high || newPrice, newPrice),
              low: Math.min(updatedChart[updatedChart.length - 1].low || newPrice, newPrice),
            };
          }

          return {
            ...stock,
            price: newPrice,
            changePercent: newChangePct,
            changeAmount: newChangeAmt,
            chartData: updatedChart,
          };
        })
      );

      setIndices((prevIndices) =>
        prevIndices.map((idx) => {
          const delta = (Math.random() - 0.49) * 0.2;
          return {
            ...idx,
            price: Number((idx.price * (1 + delta / 100)).toFixed(2)),
            changePercent: Number((idx.changePercent + delta * 0.05).toFixed(2)),
          };
        })
      );

      // Recalculate Paper Trades live P&L
      setPaperTrades((prevTrades) =>
        prevTrades.map((trade) => {
          const currentStock = ALL_STOCKS.find((s) => s.symbol === trade.symbol);
          const currentPrice = currentStock ? currentStock.price : trade.entryPrice;
          const pnl =
            trade.side === 'BUY'
              ? (currentPrice - trade.entryPrice) * trade.shares
              : (trade.entryPrice - currentPrice) * trade.shares;
          const pnlPercent = ((currentPrice - trade.entryPrice) / trade.entryPrice) * 100;

          return {
            ...trade,
            currentPrice,
            pnl: Number(pnl.toFixed(2)),
            pnlPercent: Number(pnlPercent.toFixed(2)),
          };
        })
      );
    }, 2500);

    return () => clearInterval(interval);
  }, [isLiveStream]);

  const handleToggleWatchlist = (symbol: string) => {
    setWatchlist((prev) => {
      const updated = prev.includes(symbol)
        ? prev.filter((s) => s !== symbol)
        : [...prev, symbol];
      try {
        localStorage.setItem('tv_watchlist', JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  const handleExecutePaperTrade = (tradeData: Omit<PaperTrade, 'id' | 'pnl' | 'pnlPercent'>) => {
    const newTrade: PaperTrade = {
      ...tradeData,
      id: `pt-${Date.now()}`,
      pnl: 0,
      pnlPercent: 0,
    };
    setPaperTrades((prev) => {
      const updated = [newTrade, ...prev];
      try {
        localStorage.setItem('tv_paper_trades', JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  const handleClosePaperTrade = (id: string) => {
    setPaperTrades((prev) => {
      const updated = prev.filter((t) => t.id !== id);
      try {
        localStorage.setItem('tv_paper_trades', JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  const handleClearAllPaperTrades = () => {
    setPaperTrades([]);
    try {
      localStorage.removeItem('tv_paper_trades');
    } catch {
      // ignore
    }
  };

  const highestVolumeList = stocks.filter((s) =>
    HIGHEST_VOLUME_STOCKS.some((hv) => hv.symbol === s.symbol)
  );

  const mostVolatileList = stocks.filter((s) =>
    MOST_VOLATILE_STOCKS.some((mv) => mv.symbol === s.symbol)
  );

  const displayVolumeStocks = showOnlyWatchlist
    ? highestVolumeList.filter((s) => watchlist.includes(s.symbol))
    : highestVolumeList;

  const displayVolatileStocks = showOnlyWatchlist
    ? mostVolatileList.filter((s) => watchlist.includes(s.symbol))
    : mostVolatileList;

  return (
    <div
      className={`min-h-screen flex flex-col font-mono transition-colors duration-200 ${
        darkMode ? 'bg-[#09090B] text-white' : 'bg-[#F4F4F5] text-[#18181B]'
      }`}
    >
      {/* Top Live Ticker Tape Marquee */}
      <TickerTape darkMode={darkMode} />

      {/* Top Header Navbar */}
      <Header
        onOpenSearch={() => setIsSearchOpen(true)}
        isLiveStream={isLiveStream}
        onToggleLiveStream={() => setIsLiveStream(!isLiveStream)}
        activeView={activeView}
        onSelectView={setActiveView}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
        paperTradesCount={paperTrades.length}
        onOpenPaperDrawer={() => setIsPaperDrawerOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-grow w-full max-w-[1400px] mx-auto px-4 sm:px-8 py-6 flex flex-col gap-8">
        {/* Disqus Discussion Forum at the top of the landing page */}
        <DisqusForum darkMode={darkMode} />

        {/* Macro Pulse Banner */}
        <ProMacroPulse darkMode={darkMode} />

        {/* View Switcher Content */}
        {activeView === 'Heatmap' && (
          <MarketHeatmap onSelectStock={setSelectedStockModal} darkMode={darkMode} />
        )}

        {activeView === 'Tape' && <LiveOrderTape darkMode={darkMode} />}

        {activeView === 'Calendar' && <EconomicCalendar darkMode={darkMode} />}

        {activeView === 'Dashboard' && (
          <>
            {/* Title Section */}
            <section className="text-center w-full relative pt-2">
              <div className="inline-block relative">
                <h1
                  onClick={() => setIsRegionDropdownOpen(!isRegionDropdownOpen)}
                  className={`text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight hover:opacity-80 transition-opacity cursor-pointer flex items-center justify-center gap-2 ${
                    darkMode ? 'text-white' : 'text-[#18181B]'
                  }`}
                >
                  <span>GLOBAL MARKETS TERMINAL</span>
                  <ChevronDown className="w-8 h-8 inline-block align-middle" />
                </h1>

                {/* Region Selector Dropdown */}
                {isRegionDropdownOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-56 bg-[#18181B] border border-[#27272A] shadow-2xl p-2 z-30 animate-in fade-in zoom-in-95 duration-150 text-left">
                    <div className="text-[10px] font-bold text-[#A1A1AA] px-3 py-1.5 uppercase tracking-widest border-b border-[#27272A] mb-1">
                      SELECT_REGION
                    </div>
                    {(['US', 'Europe', 'Asia', 'Crypto', 'Global'] as MarketRegion[]).map((reg) => (
                      <button
                        key={reg}
                        onClick={() => {
                          setSelectedRegion(reg);
                          setIsRegionDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 text-xs font-bold uppercase transition-colors flex items-center justify-between ${
                          selectedRegion === reg
                            ? 'bg-white text-[#18181B]'
                            : 'text-white hover:bg-[#27272A]'
                        }`}
                      >
                        <span>{reg} MARKET</span>
                        {selectedRegion === reg && <span className="text-xs">✓</span>}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <p className="text-xs text-[#A1A1AA] mt-2 font-bold uppercase tracking-widest">
                INSTITUTIONAL EQUITY FEED // DERIVATIVES // VOLATILITY // HEATMAPS // REAL-TIME OHLC
              </p>
            </section>

            {/* Indices Section */}
            <section className="w-full space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 cursor-pointer group">
                  <h2 className="text-lg sm:text-xl font-bold uppercase tracking-wider group-hover:underline">
                    BENCHMARK INDICES
                  </h2>
                  <ChevronRight className="w-5 h-5 text-emerald-400" />
                </div>

                {/* Filter Watchlist Button */}
                <button
                  onClick={() => setShowOnlyWatchlist(!showOnlyWatchlist)}
                  className={`flex items-center gap-1.5 px-3 py-1 text-xs font-bold border transition-colors uppercase tracking-wider ${
                    showOnlyWatchlist
                      ? 'bg-white text-[#18181B] border-white'
                      : 'bg-[#18181B] text-white border-[#27272A] hover:border-white'
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  <span>{showOnlyWatchlist ? 'SHOWING_WATCHLIST' : 'FILTER_WATCHLIST'}</span>
                </button>
              </div>

              {/* Index Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {indices.slice(0, 3).map((index) => {
                  const isPos = index.changePercent >= 0;
                  return (
                    <div
                      key={index.symbol}
                      onClick={() =>
                        setSelectedStockModal({
                          symbol: index.symbol,
                          name: index.name,
                          price: index.price,
                          changePercent: index.changePercent,
                          changeAmount: Number((index.price * (index.changePercent / 100)).toFixed(2)),
                          volume: '3.2B',
                          rawVolume: 3200000000,
                          marketCap: '$42T',
                          peRatio: 24.5,
                          high52: index.price * 1.08,
                          low52: index.price * 0.85,
                          category: 'Indices',
                          sector: 'Benchmark Index',
                          description: index.subTitle || 'Major stock market benchmark index.',
                          chartData: HIGHEST_VOLUME_STOCKS[0].chartData,
                        })
                      }
                      className={`p-5 border flex items-center justify-between gap-4 cursor-pointer transition-all group ${
                        darkMode
                          ? 'bg-[#18181B] border-[#27272A] hover:border-white'
                          : 'bg-white border-[#D4D4D8] hover:border-[#18181B]'
                      }`}
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="w-10 h-10 bg-[#09090B] text-white border border-[#27272A] font-bold text-xs flex items-center justify-center">
                          {index.badgeValue}
                        </div>
                        <span className="font-bold text-sm uppercase truncate group-hover:underline">
                          {index.name}
                        </span>
                      </div>

                      <div className="text-right">
                        <div className="text-sm font-bold">
                          {index.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </div>
                        <div
                          className={`text-xs font-bold flex items-center justify-end gap-0.5 ${
                            isPos ? 'text-emerald-400' : 'text-rose-400'
                          }`}
                        >
                          {isPos ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                          {isPos ? '+' : ''}
                          {index.changePercent}%
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Sub-indices links */}
              <div className="pt-2 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {SUB_INDICES_LINKS.map((link) => (
                  <button
                    key={link.symbol}
                    onClick={() => setIsSearchOpen(true)}
                    className="text-left text-xs font-bold text-[#A1A1AA] hover:text-white hover:underline uppercase transition-colors py-1 truncate flex items-center gap-1 group"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                  </button>
                ))}
              </div>
            </section>

            {/* US Stocks Section */}
            <section className="w-full space-y-4">
              <div className="flex items-center justify-between border-b border-[#27272A] pb-3">
                <h2 className="text-lg sm:text-xl font-bold uppercase tracking-wider">
                  {selectedRegion}_EQUITY_STREAM
                </h2>
                <div className="text-xs text-[#A1A1AA] font-bold uppercase tracking-wider flex items-center gap-1">
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>REAL-TIME DIRECT MATCHFEED</span>
                </div>
              </div>

              {/* Stock Ticker Quick Buttons */}
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
                {POPULAR_US_STOCKS.map((st) => {
                  const isSelected = selectedStockFilter === st.name;
                  return (
                    <button
                      key={st.symbol}
                      onClick={() => {
                        setSelectedStockFilter(st.name);
                        const matched = stocks.find((s) => s.symbol === st.symbol);
                        if (matched) setSelectedStockModal(matched);
                      }}
                      className={`px-4 py-1.5 border text-xs font-bold uppercase whitespace-nowrap transition-colors ${
                        isSelected
                          ? 'bg-white text-[#18181B] border-white'
                          : 'bg-[#18181B] text-[#A1A1AA] border-[#27272A] hover:text-white'
                      }`}
                    >
                      {st.name}
                    </button>
                  );
                })}
              </div>

              {/* Dual Column Stock Tables */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Highest Volume Table */}
                <div
                  className={`border overflow-hidden flex flex-col ${
                    darkMode ? 'bg-[#18181B] border-[#27272A]' : 'bg-white border-[#D4D4D8]'
                  }`}
                >
                  <div className="p-4 border-b border-[#27272A] bg-[#09090B] text-white flex justify-between items-center">
                    <h3 className="font-bold text-xs uppercase tracking-wider">
                      HIGHEST_VOLUME_STOCKS
                    </h3>
                    <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">
                      VOL_LEADERS
                    </span>
                  </div>

                  <div className="flex flex-col divide-y divide-[#27272A] flex-1">
                    {/* Table Header */}
                    <div className="grid grid-cols-2 px-5 py-2 text-[10px] font-bold text-[#A1A1AA] bg-[#18181B] uppercase tracking-widest">
                      <div>SYMBOL / EQUITY</div>
                      <div className="text-right">LAST_PRICE</div>
                    </div>

                    {/* Rows */}
                    {displayVolumeStocks.map((stock) => {
                      const isPos = stock.changePercent >= 0;
                      return (
                        <div
                          key={stock.symbol}
                          onClick={() => setSelectedStockModal(stock)}
                          className="grid grid-cols-2 px-5 py-3 hover:bg-[#27272A]/40 transition-colors cursor-pointer group"
                        >
                          <div className="flex flex-col pr-2 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-xs group-hover:underline uppercase">
                                {stock.symbol}
                              </span>
                              {watchlist.includes(stock.symbol) && (
                                <span className="w-1.5 h-1.5 bg-emerald-400" title="In Watchlist" />
                              )}
                            </div>
                            <span className="text-[10px] text-[#A1A1AA] truncate uppercase">
                              {stock.name}
                            </span>
                          </div>

                          <div className="text-right flex flex-col justify-center">
                            <span className="text-xs font-bold">${stock.price.toFixed(2)}</span>
                            <span
                              className={`text-[10px] font-bold ${
                                isPos ? 'text-emerald-400' : 'text-rose-400'
                              }`}
                            >
                              {isPos ? '+' : ''}
                              {stock.changePercent}%
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="p-3 text-center bg-[#09090B] border-t border-[#27272A]">
                    <button
                      onClick={() => setIsSearchOpen(true)}
                      className="text-[#A1A1AA] hover:text-white hover:underline text-xs font-bold uppercase flex items-center justify-center gap-1 mx-auto"
                    >
                      <span>SEE_ALL_ACTIVE_TRADED_STOCKS</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Most Volatile Table */}
                <div
                  className={`border overflow-hidden flex flex-col ${
                    darkMode ? 'bg-[#18181B] border-[#27272A]' : 'bg-white border-[#D4D4D8]'
                  }`}
                >
                  <div className="p-4 border-b border-[#27272A] bg-[#09090B] text-white flex justify-between items-center">
                    <h3 className="font-bold text-xs uppercase tracking-wider">
                      MOST_VOLATILE_STOCKS
                    </h3>
                    <span className="text-[10px] text-amber-400 font-bold uppercase tracking-widest flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> HIGH_BETA
                    </span>
                  </div>

                  <div className="flex flex-col divide-y divide-[#27272A] flex-1">
                    {/* Table Header */}
                    <div className="grid grid-cols-2 px-5 py-2 text-[10px] font-bold text-[#A1A1AA] bg-[#18181B] uppercase tracking-widest">
                      <div>SYMBOL / EQUITY</div>
                      <div className="text-right">NET_CHANGE</div>
                    </div>

                    {/* Rows */}
                    {displayVolatileStocks.map((stock) => {
                      const isPos = stock.changePercent >= 0;
                      return (
                        <div
                          key={stock.symbol}
                          onClick={() => setSelectedStockModal(stock)}
                          className="grid grid-cols-2 px-5 py-3 hover:bg-[#27272A]/40 transition-colors cursor-pointer group"
                        >
                          <div className="flex flex-col pr-2 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-xs group-hover:underline uppercase">
                                {stock.symbol}
                              </span>
                              {watchlist.includes(stock.symbol) && (
                                <span className="w-1.5 h-1.5 bg-emerald-400" title="In Watchlist" />
                              )}
                            </div>
                            <span className="text-[10px] text-[#A1A1AA] truncate uppercase">
                              {stock.name}
                            </span>
                          </div>

                          <div className="text-right flex flex-col justify-center">
                            <span
                              className={`text-xs font-bold ${
                                isPos ? 'text-emerald-400' : 'text-rose-400'
                              }`}
                            >
                              {isPos ? '+' : ''}
                              {stock.changePercent}%
                            </span>
                            <span className="text-[10px] text-[#A1A1AA]">
                              ${stock.price.toFixed(2)}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="p-3 text-center bg-[#09090B] border-t border-[#27272A]">
                    <button
                      onClick={() => setIsSearchOpen(true)}
                      className="text-[#A1A1AA] hover:text-white hover:underline text-xs font-bold uppercase flex items-center justify-center gap-1 mx-auto"
                    >
                      <span>SEE_ALL_PRICE_CHANGE_STOCKS</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Real-Time Market Analytics Banner */}
            <InteractiveAnalyticsBanner />
          </>
        )}
      </main>

      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        stocks={stocks}
        indices={indices}
        onSelectStock={(st) => setSelectedStockModal(st)}
      />

      {/* Stock Detail Modal with Candlestick & Order Execution */}
      <StockDetailModal
        stock={selectedStockModal}
        onClose={() => setSelectedStockModal(null)}
        onToggleWatchlist={handleToggleWatchlist}
        isWatchlisted={
          selectedStockModal ? watchlist.includes(selectedStockModal.symbol) : false
        }
        onExecutePaperTrade={handleExecutePaperTrade}
        darkMode={darkMode}
      />

      {/* Paper Trading Drawer */}
      <PaperTradingDrawer
        isOpen={isPaperDrawerOpen}
        onClose={() => setIsPaperDrawerOpen(false)}
        trades={paperTrades}
        onCloseTrade={handleClosePaperTrade}
        onClearAll={handleClearAllPaperTrades}
        darkMode={darkMode}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}
