import React from 'react';
import { Search, Globe, User, Activity, LayoutGrid, BarChart2, Calendar, Moon, Sun, Briefcase } from 'lucide-react';
import { ViewMode } from '../types';

interface HeaderProps {
  onOpenSearch: () => void;
  isLiveStream: boolean;
  onToggleLiveStream: () => void;
  activeView: ViewMode;
  onSelectView: (view: ViewMode) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  paperTradesCount: number;
  onOpenPaperDrawer: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenSearch,
  isLiveStream,
  onToggleLiveStream,
  activeView,
  onSelectView,
  darkMode,
  onToggleDarkMode,
  paperTradesCount,
  onOpenPaperDrawer,
}) => {
  return (
    <header
      className={`sticky top-0 z-40 border-b font-mono transition-colors ${
        darkMode ? 'bg-[#09090B] border-[#27272A] text-white' : 'bg-white border-[#D4D4D8] text-[#18181B]'
      }`}
    >
      <div className="flex justify-between items-center h-16 w-full px-4 sm:px-8 max-w-[1400px] mx-auto gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            onClick={() => onSelectView('Dashboard')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-8 h-8 bg-[#18181B] border border-white flex items-center justify-center transition-transform group-hover:rotate-45 duration-200">
              <div className="w-3.5 h-3.5 border-2 border-white rotate-45" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold tracking-tighter uppercase leading-none">
                GEO_MARKETS
              </span>
              <span className="text-[9px] text-[#A1A1AA] uppercase tracking-widest leading-tight">
                PRO_TERMINAL_v8.4
              </span>
            </div>
          </div>

          {/* Stream Indicator */}
          <button
            onClick={onToggleLiveStream}
            className={`hidden sm:flex items-center gap-2 px-2.5 py-1 text-[10px] font-mono tracking-wider transition-all border ${
              isLiveStream
                ? 'bg-[#18181B] text-white border-emerald-500'
                : 'bg-[#F4F4F5] text-[#71717A] border-[#D4D4D8]'
            }`}
            title="Toggle real-time market stream"
          >
            <span
              className={`w-1.5 h-1.5 ${
                isLiveStream ? 'bg-emerald-400 animate-ping' : 'bg-[#71717A]'
              }`}
            />
            <Activity className="w-3 h-3" />
            <span>{isLiveStream ? 'LIVE' : 'PAUSED'}</span>
          </button>
        </div>

        {/* Center Search Bar */}
        <div className="flex-1 max-w-sm">
          <button
            onClick={onOpenSearch}
            className={`w-full flex items-center px-3.5 py-1.5 text-xs transition-colors cursor-pointer border ${
              darkMode
                ? 'bg-[#18181B] text-[#A1A1AA] border-[#27272A] hover:border-white'
                : 'bg-[#F4F4F5] text-[#71717A] border-[#D4D4D8] hover:border-[#18181B]'
            }`}
          >
            <Search className="w-3.5 h-3.5 mr-2 text-[#A1A1AA]" />
            <span className="flex-1 text-left truncate uppercase tracking-wider text-[11px]">
              SEARCH TICKER / INDEX [CTRL+K]
            </span>
          </button>
        </div>

        {/* View Switcher Tabs */}
        <nav className="hidden lg:flex items-center gap-1 border border-[#27272A] p-1 bg-[#18181B]">
          {(
            [
              { id: 'Dashboard', label: 'DASHBOARD', icon: BarChart2 },
              { id: 'Heatmap', label: 'HEATMAP', icon: LayoutGrid },
              { id: 'Tape', label: 'LIVE TAPE', icon: Activity },
              { id: 'Calendar', label: 'CALENDAR', icon: Calendar },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const isActive = activeView === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onSelectView(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-1 text-[11px] font-bold uppercase transition-colors ${
                  isActive
                    ? 'bg-white text-[#18181B]'
                    : 'text-[#A1A1AA] hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Trailing Controls */}
        <div className="flex items-center space-x-2 shrink-0">
          {/* Paper Trades Portfolio Drawer Button */}
          <button
            onClick={onOpenPaperDrawer}
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold uppercase border border-[#27272A] bg-[#18181B] text-white hover:bg-[#27272A] transition-colors"
            title="Open Paper Trading Ledger"
          >
            <Briefcase className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden sm:inline">PORTFOLIO</span>
            <span className="px-1.5 py-0.2 bg-emerald-500 text-[#18181B] text-[10px] font-extrabold">
              {paperTradesCount}
            </span>
          </button>

          {/* Dark / Light Mode Switch */}
          <button
            onClick={onToggleDarkMode}
            className="p-2 border border-[#27272A] bg-[#18181B] text-[#A1A1AA] hover:text-white transition-colors"
            title="Toggle Pro Dark Terminal Theme"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-white" />}
          </button>
        </div>
      </div>
    </header>
  );
};
