import React, { useState } from 'react';
import { MapPin, CheckCircle2, Clock, Sparkles, LogOut } from 'lucide-react';
import type { Department, Report } from '../types';

interface VolunteerDashboardProps {
  volunteerId: string;
  volunteerName: string;
  assignedArea: string;
  reports: Report[];
  departments: Department[];
  onSelectReport: (report: Report) => void;
  onLogout: () => void;
}

export const VolunteerDashboard: React.FC<VolunteerDashboardProps> = ({
  volunteerId,
  volunteerName,
  assignedArea,
  reports,
  departments,
  onSelectReport,
  onLogout,
}) => {
  const [tab, setTab] = useState<'pending' | 'checked'>('pending');

  // Volunteers only access reports in their assigned area (Sukabumi City)
  const areaReports = reports.filter((r) => r.region === 'Sukabumi City');
  const pendingReports = areaReports.filter((r) => !r.volunteerVerdict);
  const checkedReports = areaReports.filter((r) => Boolean(r.volunteerVerdict));
  const displayed = tab === 'pending' ? pendingReports : checkedReports;

  return (
    <div className="flex-1 flex flex-col bg-[#F8FAFC]">
      {/* iOS Top Navigation Bar */}
      <div className="px-5 pt-3 pb-3 bg-white/90 backdrop-blur-md border-b border-slate-200/70 flex items-center justify-between sticky top-0 z-20">
        <div>
          <span className="text-[11px] font-bold text-[#1D4ED8] uppercase tracking-wider">
            Volunteer • {volunteerId}
          </span>
          <h2 className="text-[18px] font-bold text-[#0F172A]">{volunteerName}</h2>
        </div>
        <button
          onClick={onLogout}
          className="p-2 rounded-full bg-slate-100 text-slate-600 hover:text-[#DC2626]"
          title="Sign Out"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>

      {/* Assigned Area Banner */}
      <div className="mx-4 mt-3 px-3.5 py-2.5 rounded-2xl bg-[#38BDF8]/15 border border-[#38BDF8]/30 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-[#1D4ED8]" />
          <div>
            <p className="text-[11px] font-semibold text-slate-500">Assigned Area</p>
            <p className="text-[13px] font-bold text-[#0F172A]">{assignedArea}</p>
          </div>
        </div>
        <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white text-[#1D4ED8] shadow-xs">
          Area-Locked
        </span>
      </div>

      {/* Segmented Tabs */}
      <div className="mx-4 mt-3 bg-slate-200/80 p-1 rounded-xl flex">
        <button
          onClick={() => setTab('pending')}
          className={`flex-1 py-2 rounded-lg text-[12px] font-semibold transition ${
            tab === 'pending' ? 'bg-white text-[#1D4ED8] shadow-xs' : 'text-slate-600'
          }`}
        >
          Needs Review ({pendingReports.length})
        </button>
        <button
          onClick={() => setTab('checked')}
          className={`flex-1 py-2 rounded-lg text-[12px] font-semibold transition ${
            tab === 'checked' ? 'bg-white text-[#1D4ED8] shadow-xs' : 'text-slate-600'
          }`}
        >
          Checked ({checkedReports.length})
        </button>
      </div>

      {/* Reports List */}
      <div className="p-4 space-y-3 flex-1">
        {displayed.length === 0 ? (
          <div className="text-center py-12 text-slate-400 text-[13px]">
            No reports in this queue.
          </div>
        ) : (
          displayed.map((report) => {
            const dept = departments.find((d) => d.id === report.aiDepartmentId);
            return (
              <button
                key={report.id}
                onClick={() => onSelectReport(report)}
                className="w-full text-left bg-white rounded-2xl p-3.5 border border-slate-200/70 shadow-xs active:scale-[0.99] transition space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[11px] font-bold text-[#1D4ED8]">{report.id}</span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      report.volunteerVerdict === 'Verified'
                        ? 'bg-[#10B981]/15 text-[#10B981]'
                        : report.volunteerVerdict
                        ? 'bg-[#F97316]/15 text-[#F97316]'
                        : 'bg-[#38BDF8]/15 text-[#1D4ED8]'
                    }`}
                  >
                    {report.volunteerVerdict || report.status}
                  </span>
                </div>
                <h3 className="text-[14px] font-bold text-[#0F172A] leading-snug">
                  {report.title}
                </h3>
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {report.kecamatan}, {report.kelurahan}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {report.submittedAt.split(' ')[1]}
                  </span>
                </div>
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
                  <span className="text-[#1D4ED8] font-semibold flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> AI: {dept?.indonesianName}
                  </span>
                  <span className="text-slate-400 font-medium flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Tap to review
                  </span>
                </div>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
};
