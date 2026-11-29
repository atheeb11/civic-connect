import React, { useState } from 'react';
import { Bell, Share2, AlertTriangle, X, MapPin, Clock, Droplets, Zap, Construction, Calendar } from 'lucide-react';
import { newsFeed, emergencyAlerts } from '../data/mockData';

export default function HomeScreen({ t, lang, setLang, showToast, showAlerts, setShowAlerts }) {
  const [filter, setFilter] = useState('all');

  const categories = [
    { id: 'all', label: t.allCategories },
    { id: 'water', label: t.water, icon: Droplets },
    { id: 'electricity', label: t.electricity, icon: Zap },
    { id: 'roads', label: t.roads, icon: Construction },
    { id: 'events', label: t.events, icon: Calendar },
  ];

  const filteredNews = filter === 'all' ? newsFeed : newsFeed.filter((n) => n.category === filter);

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F8FAFC]">
      {/* iOS Top Navigation Bar */}
      <div className="ios-glass border-b border-slate-200/70 px-4 py-3 flex items-center justify-between shrink-0 z-20">
        <div className="flex items-center gap-2">
          <img
            src="/logo.jpg"
            alt="CivicConnect Logo"
            className="w-9 h-9 object-contain rounded-xl bg-white p-0.5 shadow-xs border border-slate-100"
          />
          <div>
            <h1 className="text-base font-extrabold tracking-tight leading-none">
              <span className="text-[#1D4ED8]">CIVIC</span>
              <span className="text-[#38BDF8]">CONNECT</span>
            </h1>
            <p className="text-[10px] font-medium text-slate-500">Sukabumi</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Language Selector */}
          <div className="inline-flex bg-slate-200/80 p-0.5 rounded-full text-[11px] font-bold">
            <button
              onClick={() => setLang('en')}
              className={`px-2 py-0.5 rounded-full transition ${lang === 'en' ? 'bg-white text-[#1D4ED8] shadow-xs' : 'text-slate-600'}`}
            >
              EN
            </button>
            <button
              onClick={() => setLang('id')}
              className={`px-2 py-0.5 rounded-full transition ${lang === 'id' ? 'bg-white text-[#1D4ED8] shadow-xs' : 'text-slate-600'}`}
            >
              ID
            </button>
          </div>

          {/* Emergency Notification Bell */}
          <button
            onClick={() => setShowAlerts(true)}
            aria-label="Emergency Notifications"
            className="relative p-2 bg-red-50 hover:bg-red-100 text-[#DC2626] rounded-full transition"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-[#DC2626] rounded-full ring-2 ring-white animate-pulse" />
          </button>
        </div>
      </div>

      {/* Scrollable Feed */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-3 pb-24 space-y-4">
        {/* Urgent Banner */}
        <button
          onClick={() => setShowAlerts(true)}
          className="w-full text-left bg-gradient-to-r from-[#DC2626] to-red-500 text-white p-3.5 rounded-2xl shadow-md shadow-red-500/20 flex items-center gap-3 active:scale-[0.99] transition"
        >
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded-full">
                {emergencyAlerts.length} {t.emergencyAlerts}
              </span>
              <span className="text-[11px] opacity-90">Tap to view →</span>
            </div>
            <p className="text-xs font-bold truncate mt-1">
              {lang === 'id' ? emergencyAlerts[0].titleId : emergencyAlerts[0].titleEn}
            </p>
          </div>
        </button>

        {/* Category Filter Pills */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {categories.map((cat) => {
            const active = filter === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition ${
                  active
                    ? 'bg-[#1D4ED8] text-white shadow-sm'
                    : 'bg-white text-slate-600 border border-slate-200'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Section Header */}
        <h2 className="text-base font-bold text-[#0F172A]">{t.officialUpdates}</h2>

        {/* News Cards */}
        <div className="space-y-3">
          {filteredNews.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl p-4 shadow-xs border border-slate-100 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="text-[10px] font-bold px-2.5 py-1 rounded-full text-white"
                  style={{ backgroundColor: item.badgeColor }}
                >
                  {item.department}
                </span>
                <button
                  onClick={() => showToast(t.sharedToast)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] bg-blue-50 px-2.5 py-1 rounded-full"
                >
                  <Share2 className="w-3 h-3" /> {t.share}
                </button>
              </div>

              <h3 className="text-sm font-bold text-[#0F172A] leading-snug">
                {lang === 'id' ? item.titleId : item.titleEn}
              </h3>

              <p className="text-xs text-slate-600 leading-relaxed">
                {lang === 'id' ? item.summaryId : item.summaryEn}
              </p>

              <div className="flex items-center justify-between pt-1 text-[11px] text-slate-400 border-t border-slate-50">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> {item.location}
                </span>
                <span>{item.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Emergency Notifications Sheet Modal */}
      {showAlerts && (
        <div className="absolute inset-0 z-50 bg-black/45 backdrop-blur-xs flex flex-col justify-end">
          <div className="bg-[#F8FAFC] rounded-t-3xl max-h-[82%] flex flex-col shadow-2xl overflow-hidden">
            <div className="px-5 py-4 bg-white border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-[#DC2626]" />
                <h2 className="text-base font-bold text-[#0F172A]">{t.emergencyAlerts}</h2>
              </div>
              <button
                onClick={() => setShowAlerts(false)}
                className="p-1.5 bg-slate-100 rounded-full text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3">
              {emergencyAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className="bg-white rounded-2xl p-4 border-l-4 border-[#DC2626] shadow-xs space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#DC2626] bg-red-50 px-2 py-0.5 rounded-full">
                      {alert.type} • {alert.department}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-[#0F172A]">
                    {lang === 'id' ? alert.titleId : alert.titleEn}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {lang === 'id' ? alert.messageId : alert.messageEn}
                  </p>
                  <div className="pt-1.5 border-t border-slate-100 text-[11px] text-slate-500 space-y-1">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#DC2626]" />
                      <span>
                        <strong>{t.affectedArea}:</strong> {alert.area}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>
                        {alert.date} • {alert.time}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
