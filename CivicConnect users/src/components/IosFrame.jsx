import React from 'react';
import { Wifi, Battery, Signal } from 'lucide-react';

export default function IosFrame({ children, toast }) {
  return (
    <div className="min-h-screen w-full bg-slate-900 flex items-center justify-center p-2 sm:p-6">
      {/* iPhone Outer Shell */}
      <div className="relative w-full max-w-[393px] h-[852px] bg-[#F8FAFC] rounded-[50px] shadow-[0_25px_70px_rgba(0,0,0,0.65)] border-[8px] border-slate-800 overflow-hidden flex flex-col">
        {/* iOS Status Bar + Dynamic Island */}
        <div className="relative z-40 flex items-center justify-between px-7 pt-3.5 pb-2 bg-[#F8FAFC]/90 backdrop-blur-md select-none shrink-0">
          <span className="text-[14px] font-semibold tracking-tight text-[#0F172A]">9:41</span>
          <div className="w-[116px] h-[30px] bg-black rounded-full flex items-center justify-end pr-3 shadow-inner">
            <div className="w-2.5 h-2.5 rounded-full bg-slate-800 border border-slate-700" />
          </div>
          <div className="flex items-center gap-1.5 text-[#0F172A]">
            <Signal className="w-3.5 h-3.5" />
            <Wifi className="w-3.5 h-3.5" />
            <Battery className="w-4 h-4" />
          </div>
        </div>

        {/* Toast Notification */}
        {toast && (
          <div className="absolute top-14 left-1/2 -translate-x-1/2 z-50 bg-[#0F172A]/95 text-white text-xs font-medium px-4 py-2.5 rounded-full shadow-lg backdrop-blur-md animate-bounce">
            {toast}
          </div>
        )}

        {/* Main App Content */}
        <div className="flex-1 overflow-hidden flex flex-col relative">
          {children}
        </div>

        {/* iOS Home Indicator */}
        <div className="h-5 bg-transparent flex items-center justify-center shrink-0 pointer-events-none z-40">
          <div className="w-32 h-1.5 bg-slate-900/25 rounded-full" />
        </div>
      </div>
    </div>
  );
}
