import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#E4E4E7] text-[#18181B] border-t border-[#D4D4D8] mt-16 w-full font-mono text-xs">
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 px-6 py-10 max-w-[1280px] mx-auto">
        {/* Brand & Copyright */}
        <div className="col-span-2 md:col-span-4 lg:col-span-1 flex flex-col">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-5 h-5 bg-[#18181B] flex items-center justify-center text-white">
              <div className="w-2 h-2 border border-white rotate-45" />
            </div>
            <span className="text-sm font-bold tracking-tighter text-[#18181B] uppercase">GEO_MARKETS</span>
          </div>
          <span className="text-[11px] text-[#71717A] uppercase tracking-wider">© 2026 TradingView GEO</span>
        </div>

        {/* Links Column */}
        <div className="flex flex-col space-y-2 uppercase tracking-wider text-[11px]">
          <span className="font-bold text-[#18181B] mb-1">SYSTEM_INFO</span>
          <a href="#privacy" className="text-[#71717A] hover:text-[#18181B] transition-colors">
            Privacy Policy
          </a>
          <a href="#terms" className="text-[#71717A] hover:text-[#18181B] transition-colors">
            Terms of Use
          </a>
          <a href="#help" className="text-[#71717A] hover:text-[#18181B] transition-colors">
            Help Center
          </a>
          <a href="#about" className="text-[#71717A] hover:text-[#18181B] transition-colors">
            About
          </a>
        </div>

        {/* Column 2 */}
        <div className="flex flex-col space-y-2 uppercase tracking-wider text-[11px]">
          <span className="font-bold text-[#18181B] mb-1">MARKETS</span>
          <a href="#markets" className="text-[#71717A] hover:text-[#18181B] transition-colors">
            Indices
          </a>
          <a href="#stocks" className="text-[#71717A] hover:text-[#18181B] transition-colors">
            US Stocks
          </a>
          <a href="#crypto" className="text-[#71717A] hover:text-[#18181B] transition-colors">
            Crypto Pairs
          </a>
          <a href="#forex" className="text-[#71717A] hover:text-[#18181B] transition-colors">
            Forex Rates
          </a>
        </div>

        <div className="hidden lg:block" />
        <div className="hidden lg:block" />
        <div className="hidden lg:block" />
      </div>

      {/* System Status Bar */}
      <div className="h-12 bg-[#18181B] text-white flex items-center justify-between px-6 sm:px-12 text-[10px] font-mono tracking-widest uppercase border-t border-[#3F3F46]">
        <div>System Status: Operational</div>
        <div className="hidden sm:block">Session: LIVE_STREAM_ACTIVE</div>
        <div>Version: 8.0.42_STABLE</div>
      </div>
    </footer>
  );
};
