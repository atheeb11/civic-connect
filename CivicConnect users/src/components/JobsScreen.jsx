import React from 'react';
import { Briefcase, MapPin, Calendar, Bookmark, Share2, Building2 } from 'lucide-react';
import { jobVacancies } from '../data/mockData';

export default function JobsScreen({ t, savedJobs, toggleSaveJob, showToast }) {
  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F8FAFC]">
      <div className="ios-glass border-b border-slate-200/70 px-4 py-3 shrink-0">
        <h1 className="text-lg font-extrabold text-[#0F172A]">{t.jobVacancies}</h1>
        <p className="text-[11px] text-slate-500">{t.jobsSubtitle}</p>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar p-4 pb-24 space-y-3">
        {jobVacancies.map((job) => {
          const isSaved = savedJobs.includes(job.id);
          return (
            <div
              key={job.id}
              className="bg-white rounded-2xl p-4 shadow-xs border border-slate-100 space-y-2.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#1D4ED8] bg-blue-50 px-2.5 py-1 rounded-full">
                  <Building2 className="w-3.5 h-3.5" /> {job.department}
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => toggleSaveJob(job.id)}
                    className={`p-1.5 rounded-full border transition ${
                      isSaved
                        ? 'bg-blue-50 border-[#1D4ED8] text-[#1D4ED8]'
                        : 'bg-slate-50 border-slate-200 text-slate-500'
                    }`}
                    title={isSaved ? t.savedJob : t.saveJob}
                  >
                    <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
                  </button>
                  <button
                    onClick={() => showToast(t.sharedToast)}
                    className="p-1.5 rounded-full bg-slate-50 border border-slate-200 text-slate-500"
                    title={t.share}
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <h2 className="text-sm font-bold text-[#0F172A] flex items-center gap-1.5">
                <Briefcase className="w-4 h-4 text-[#38BDF8] shrink-0" />
                {job.title}
              </h2>

              <p className="text-xs text-slate-600 leading-relaxed">{job.description}</p>

              <div className="bg-[#F8FAFC] rounded-xl p-3 space-y-1.5 text-[11px] text-slate-600 border border-slate-100">
                <p>
                  <strong className="text-[#0F172A]">{t.requirements}:</strong> {job.requirements}
                </p>
                <p className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0" />
                  <span>
                    <strong className="text-[#0F172A]">{t.workLocation}:</strong> {job.location}
                  </span>
                </p>
                <p className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#F97316] shrink-0" />
                  <span>
                    <strong className="text-[#0F172A]">{t.deadline}:</strong> {job.deadline}
                  </span>
                </p>
                <p className="pt-1 border-t border-slate-200/70">
                  <strong className="text-[#0F172A]">{t.howToApply}:</strong> {job.instructions}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
