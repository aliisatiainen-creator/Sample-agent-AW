import React, { useState } from 'react';
import { CALENDAR_EVENTS } from '../data/marketData';
import { Calendar, Globe2, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface EconomicCalendarProps {
  darkMode?: boolean;
}

export const EconomicCalendar: React.FC<EconomicCalendarProps> = ({ darkMode = false }) => {
  const [filterImpact, setFilterImpact] = useState<string>('ALL');

  const filteredEvents =
    filterImpact === 'ALL'
      ? CALENDAR_EVENTS
      : CALENDAR_EVENTS.filter((e) => e.impact === filterImpact);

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
            <Calendar className="w-5 h-5 text-emerald-400" />
            <h3 className="text-lg font-bold uppercase tracking-wider">
              ECONOMIC & CORPORATE EARNINGS CALENDAR
            </h3>
          </div>
          <p className="text-xs text-[#A1A1AA] mt-1 uppercase">
            GLOBAL MACRO INDICATORS // FOMC // CPI INFLATION & EARNINGS CALL SCHEDULE
          </p>
        </div>

        {/* Impact Filter */}
        <div className="flex items-center gap-2">
          {['ALL', 'HIGH', 'MED', 'LOW'].map((lvl) => (
            <button
              key={lvl}
              onClick={() => setFilterImpact(lvl)}
              className={`px-3 py-1 text-xs font-bold uppercase border transition-colors ${
                filterImpact === lvl
                  ? 'bg-white text-[#18181B] border-white'
                  : 'bg-[#18181B] text-[#A1A1AA] border-[#27272A] hover:text-white'
              }`}
            >
              {lvl === 'ALL' ? 'ALL IMPACT' : `${lvl} IMPACT`}
            </button>
          ))}
        </div>
      </div>

      {/* Events Table */}
      <div className="overflow-x-auto border border-[#27272A]">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[#27272A] bg-[#18181B] text-[#A1A1AA] uppercase tracking-wider text-[10px]">
              <th className="py-2.5 px-4 font-bold">RELEASE TIME</th>
              <th className="py-2.5 px-4 font-bold">REGION</th>
              <th className="py-2.5 px-4 font-bold">MACRO EVENT / COMPANY</th>
              <th className="py-2.5 px-4 font-bold">IMPACT</th>
              <th className="py-2.5 px-4 font-bold">ACTUAL</th>
              <th className="py-2.5 px-4 font-bold">FORECAST</th>
              <th className="py-2.5 px-4 font-bold text-right">PREVIOUS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#27272A]">
            {filteredEvents.map((evt) => (
              <tr key={evt.id} className="hover:bg-[#18181B] transition-colors">
                <td className="py-3 px-4 font-bold text-[#A1A1AA] text-[11px]">{evt.time}</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-0.5 border border-[#3F3F46] bg-[#18181B] text-white text-[10px] font-bold">
                    {evt.country}
                  </span>
                </td>
                <td className="py-3 px-4 font-bold text-white uppercase">{evt.event}</td>
                <td className="py-3 px-4">
                  <span
                    className={`px-2 py-0.5 text-[10px] font-bold uppercase border ${
                      evt.impact === 'HIGH'
                        ? 'bg-rose-950 text-rose-300 border-rose-600'
                        : evt.impact === 'MED'
                        ? 'bg-amber-950 text-amber-300 border-amber-600'
                        : 'bg-[#27272A] text-white border-[#3F3F46]'
                    }`}
                  >
                    {evt.impact}
                  </span>
                </td>
                <td className="py-3 px-4 font-bold text-emerald-400">{evt.actual}</td>
                <td className="py-3 px-4 text-[#A1A1AA]">{evt.forecast}</td>
                <td className="py-3 px-4 text-right text-[#71717A]">{evt.previous}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
