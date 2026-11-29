import React from 'react';
import { Wifi, Battery, Signal } from 'lucide-react';

interface IPhoneShellProps {
  children: React.ReactNode;
}

export const IPhoneShell: React.FC<IPhoneShellProps> = ({ children }) => {
  return (
    <div className="min-h-screen w-full bg-slate-200 flex items-center justify-center sm:py-6 sm:px-4">
      {/* iPhone Frame */}
      <div className="relative w-full sm:w-[393px] h-screen sm:h-[852px] bg-[#F8FAFC] sm:rounded-[52px] sm:shadow-[0_25px_70px_-15px_rgba(15,23,42,0.35)] sm:border-[10px] sm:border-[#0F172A] overflow-hidden flex flex-col">
        {/* iOS Status Bar + Dynamic Island */}
        <div className="relative z-30 flex items-center justify-between px-7 pt-3 pb-2 bg-[#F8FAFC]/90 backdrop-blur-md select-none shrink-0">
          <span className="text-[13px] font-semibold tracking-tight text-[#0F172A]">11:08</span>
          {/* Dynamic Island */}
          <div className="hidden sm:flex items-center justify-center w-[116px] h-[30px] bg-[#0F172A] rounded-full shadow-inner">
            <div className="w-2.5 h-2.5 rounded-full bg-slate-800 mr-2 border border-slate-700" />
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/80" />
          </div>
          <div className="flex items-center gap-1.5 text-[#0F172A]">
            <Signal className="w-3.5 h-3.5" />
            <Wifi className="w-3.5 h-3.5" />
            <Battery className="w-4 h-4" />
          </div>
        </div>

        {/* App Content */}
        <div className="flex-1 overflow-y-auto no-scrollbar flex flex-col relative">
          {children}
        </div>

        {/* iOS Home Indicator */}
        <div className="hidden sm:flex justify-center py-2 bg-[#F8FAFC]/90 backdrop-blur-md shrink-0">
          <div className="w-32 h-1.5 bg-[#0F172A]/25 rounded-full" />
        </div>
      </div>
    </div>
  );
};
