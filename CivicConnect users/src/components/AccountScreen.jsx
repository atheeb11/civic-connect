import React, { useState } from 'react';
import {
  ShieldCheck, Lock, Bell, Globe, HelpCircle, LogOut,
  FileText, Bookmark, ChevronRight, User
} from 'lucide-react';

export default function AccountScreen({
  t, lang, setLang, user, reportsCount, savedJobsCount, onLogout, showToast, goToReports, goToJobs
}) {
  const [notifEnabled, setNotifEnabled] = useState(true);

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F8FAFC]">
      <div className="ios-glass border-b border-slate-200/70 px-4 py-3 shrink-0">
        <h1 className="text-lg font-extrabold text-[#0F172A]">{t.accountSettings}</h1>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar p-4 pb-24 space-y-4">
        {/* Profile Header */}
        <div className="bg-white rounded-2xl p-4 shadow-xs border border-slate-100 flex items-center gap-3.5">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#1D4ED8] to-[#38BDF8] text-white flex items-center justify-center font-bold text-xl shrink-0">
            <User className="w-7 h-7" />
          </div>
          <div className="min-w-0">
            <h2 className="text-base font-bold text-[#0F172A] truncate">@{user.username}</h2>
            <p className="text-xs text-slate-500">
              {user.district}, {user.jurisdiction}
            </p>
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#10B981] mt-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Verified Citizen
            </span>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={goToReports}
            className="bg-white rounded-2xl p-3.5 shadow-xs border border-slate-100 text-left"
          >
            <div className="flex items-center justify-between text-[#1D4ED8] mb-1">
              <FileText className="w-4 h-4" />
              <ChevronRight className="w-4 h-4 text-slate-300" />
            </div>
            <p className="text-lg font-extrabold text-[#0F172A]">{reportsCount}</p>
            <p className="text-[11px] text-slate-500 font-medium">{t.submittedReportsCount}</p>
          </button>

          <button
            onClick={goToJobs}
            className="bg-white rounded-2xl p-3.5 shadow-xs border border-slate-100 text-left"
          >
            <div className="flex items-center justify-between text-[#38BDF8] mb-1">
              <Bookmark className="w-4 h-4" />
              <ChevronRight className="w-4 h-4 text-slate-300" />
            </div>
            <p className="text-lg font-extrabold text-[#0F172A]">{savedJobsCount}</p>
            <p className="text-[11px] text-slate-500 font-medium">{t.savedJobsCount}</p>
          </button>
        </div>

        {/* Private Information */}
        <div className="bg-white rounded-2xl p-4 shadow-xs border border-slate-100 space-y-2.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F172A]">
            <Lock className="w-3.5 h-3.5 text-[#10B981]" /> {t.privateInfo}
          </div>
          <p className="text-[11px] text-slate-500 bg-emerald-50/70 border border-emerald-100 p-2.5 rounded-xl">
            {t.privateNotice}
          </p>
          <div className="space-y-2 text-xs pt-1">
            <div className="flex justify-between py-1 border-b border-slate-50">
              <span className="text-slate-500">{t.ktpNumber}</span>
              <span className="font-mono font-semibold text-[#0F172A]">
                {user.ktp.slice(0, 6)}••••••{user.ktp.slice(-4)}
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-50">
              <span className="text-slate-500">{t.phoneNumber}</span>
              <span className="font-semibold text-[#0F172A]">{user.phone}</span>
            </div>
            <div className="py-1">
              <span className="text-slate-500 block">{t.savedAddress}</span>
              <span className="font-medium text-[#0F172A]">
                {user.address} (RT {user.rt}/RW {user.rw}, {user.ward})
              </span>
            </div>
          </div>
        </div>

        {/* iOS Grouped Settings */}
        <div className="bg-white rounded-2xl shadow-xs border border-slate-100 divide-y divide-slate-100 overflow-hidden">
          <div className="px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2.5 text-xs font-semibold text-[#0F172A]">
              <Globe className="w-4 h-4 text-[#1D4ED8]" /> {t.language}
            </div>
            <div className="inline-flex bg-slate-100 p-0.5 rounded-full text-[11px] font-bold">
              <button
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 rounded-full ${lang === 'en' ? 'bg-white text-[#1D4ED8] shadow-xs' : 'text-slate-500'}`}
              >
                English
              </button>
              <button
                onClick={() => setLang('id')}
                className={`px-2.5 py-1 rounded-full ${lang === 'id' ? 'bg-white text-[#1D4ED8] shadow-xs' : 'text-slate-500'}`}
              >
                Indonesia
              </button>
            </div>
          </div>

          <div className="px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2.5 text-xs font-semibold text-[#0F172A]">
              <Bell className="w-4 h-4 text-[#F97316]" /> {t.notifications}
            </div>
            <button
              onClick={() => setNotifEnabled(!notifEnabled)}
              className={`w-11 h-6 rounded-full transition p-0.5 ${notifEnabled ? 'bg-[#10B981]' : 'bg-slate-300'}`}
            >
              <div className={`w-5 h-5 bg-white rounded-full shadow transition ${notifEnabled ? 'translate-x-5' : ''}`} />
            </button>
          </div>

          <button
            onClick={() => showToast(lang === 'id' ? 'Tautan ubah kata sandi terkirim.' : 'Password reset link sent.')}
            className="w-full px-4 py-3 flex items-center justify-between text-xs font-semibold text-[#0F172A]"
          >
            <span className="flex items-center gap-2.5">
              <Lock className="w-4 h-4 text-slate-400" /> {t.changePassword}
            </span>
            <ChevronRight className="w-4 h-4 text-slate-300" />
          </button>

          <button
            onClick={() => showToast(lang === 'id' ? 'Tiket dukungan dibuka.' : 'Support ticket opened.')}
            className="w-full px-4 py-3 flex items-center justify-between text-xs font-semibold text-[#0F172A]"
          >
            <span className="flex items-center gap-2.5">
              <HelpCircle className="w-4 h-4 text-slate-400" /> {t.support}
            </span>
            <ChevronRight className="w-4 h-4 text-slate-300" />
          </button>
        </div>

        <button
          onClick={onLogout}
          className="w-full py-3.5 bg-red-50 text-[#DC2626] font-bold text-xs rounded-2xl flex items-center justify-center gap-2 border border-red-100"
        >
          <LogOut className="w-4 h-4" /> {t.logout}
        </button>
      </div>
    </div>
  );
}
