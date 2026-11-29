import React, { useState } from 'react';
import {
  Building2,
  Megaphone,
  LogOut,
  Plus,
  Clock,
  CheckCircle2,
  AlertCircle,
  MapPin,
} from 'lucide-react';
import type { Announcement, Report } from '../types';

interface DepartmentDashboardProps {
  departmentId: string;
  departmentName: string;
  reports: Report[];
  announcements: Announcement[];
  onSelectReport: (report: Report) => void;
  onAddAnnouncement: (ann: Announcement) => void;
  onLogout: () => void;
}

export const DepartmentDashboard: React.FC<DepartmentDashboardProps> = ({
  departmentId,
  departmentName,
  reports,
  announcements,
  onSelectReport,
  onAddAnnouncement,
  onLogout,
}) => {
  const [tab, setTab] = useState<'reports' | 'notices'>('reports');
  const [filter, setFilter] = useState<'All' | 'Pending' | 'In Progress' | 'Resolved' | 'Overdue'>('All');
  const [showPostForm, setShowPostForm] = useState(false);
  const [annType, setAnnType] = useState<'Official News' | 'Emergency' | 'Job Vacancy'>('Official News');
  const [annTitle, setAnnTitle] = useState('');
  const [annBody, setAnnBody] = useState('');

  // Show reports assigned to this department (or all if demoing)
  const deptReports = reports.filter(
    (r) => r.assignedDepartmentId === departmentId || r.region === 'Sukabumi City'
  );

  const filteredReports = deptReports.filter((r) => {
    if (filter === 'All') return true;
    if (filter === 'Pending') return r.status === 'Department Notified' || r.status === 'AI Checked' || r.status === 'Volunteer Reviewed';
    if (filter === 'In Progress') return r.status === 'In Progress';
    if (filter === 'Resolved') return r.status === 'Resolved';
    if (filter === 'Overdue') return Boolean(r.isOverdue) || r.status === 'Overdue';
    return true;
  });

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle || !annBody) return;
    onAddAnnouncement({
      id: `ANN-${Date.now()}`,
      type: annType,
      title: annTitle,
      body: annBody,
      author: departmentName,
      departmentName,
      createdAt: '2026-11-29 11:12',
      region: 'Sukabumi City',
    });
    setAnnTitle('');
    setAnnBody('');
    setShowPostForm(false);
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F8FAFC]">
      {/* Header */}
      <div className="px-5 pt-3 pb-3 bg-white/90 backdrop-blur-md border-b border-slate-200/70 flex items-center justify-between sticky top-0 z-20">
        <div>
          <span className="text-[11px] font-bold text-[#1D4ED8] uppercase tracking-wider flex items-center gap-1">
            <Building2 className="w-3 h-3" /> {departmentId}
          </span>
          <h2 className="text-[18px] font-bold text-[#0F172A]">{departmentName}</h2>
        </div>
        <button
          onClick={onLogout}
          className="p-2 rounded-full bg-slate-100 text-slate-600 hover:text-[#DC2626]"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>

      {/* Main Segmented Control */}
      <div className="mx-4 mt-3 bg-slate-200/80 p-1 rounded-xl flex">
        <button
          onClick={() => setTab('reports')}
          className={`flex-1 py-2 rounded-lg text-[12px] font-semibold transition ${
            tab === 'reports' ? 'bg-white text-[#1D4ED8] shadow-xs' : 'text-slate-600'
          }`}
        >
          Assigned Reports ({deptReports.length})
        </button>
        <button
          onClick={() => setTab('notices')}
          className={`flex-1 py-2 rounded-lg text-[12px] font-semibold transition ${
            tab === 'notices' ? 'bg-white text-[#1D4ED8] shadow-xs' : 'text-slate-600'
          }`}
        >
          News, Alerts & Jobs
        </button>
      </div>

      {tab === 'reports' && (
        <>
          {/* Status Filter Pills */}
          <div className="px-4 mt-3 flex gap-1.5 overflow-x-auto no-scrollbar">
            {(['All', 'Pending', 'In Progress', 'Resolved', 'Overdue'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap transition ${
                  filter === f
                    ? 'bg-[#1D4ED8] text-white'
                    : 'bg-white text-slate-600 border border-slate-200'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="p-4 space-y-3 flex-1">
            {filteredReports.map((report) => (
              <button
                key={report.id}
                onClick={() => onSelectReport(report)}
                className="w-full text-left bg-white rounded-2xl p-3.5 border border-slate-200/70 shadow-xs space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-[#1D4ED8]">{report.id}</span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      report.status === 'Resolved'
                        ? 'bg-[#10B981]/15 text-[#10B981]'
                        : report.isOverdue || report.status === 'Overdue'
                        ? 'bg-[#DC2626]/15 text-[#DC2626]'
                        : report.status === 'In Progress'
                        ? 'bg-[#38BDF8]/20 text-[#1D4ED8]'
                        : 'bg-[#F97316]/15 text-[#F97316]'
                    }`}
                  >
                    {report.status}
                  </span>
                </div>
                <h3 className="text-[14px] font-bold text-[#0F172A]">{report.title}</h3>
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {report.kecamatan}
                  </span>
                  {report.assignedStaff ? (
                    <span className="text-[#10B981] font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> {report.assignedStaff}
                    </span>
                  ) : (
                    <span className="text-[#F97316] font-semibold flex items-center gap-1">
                      <Clock className="w-3 h-3" /> Unassigned
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </>
      )}

      {tab === 'notices' && (
        <div className="p-4 space-y-3 flex-1">
          <button
            onClick={() => setShowPostForm(!showPostForm)}
            className="w-full py-2.5 rounded-2xl bg-[#1D4ED8] text-white text-[13px] font-semibold flex items-center justify-center gap-1.5 shadow-xs"
          >
            <Plus className="w-4 h-4" /> Post Official News / Alert / Job
          </button>

          {showPostForm && (
            <form onSubmit={handlePost} className="bg-white rounded-2xl p-3.5 border border-slate-200 space-y-2.5">
              <select
                value={annType}
                onChange={(e) => setAnnType(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200 text-[13px]"
              >
                <option value="Official News">Official News</option>
                <option value="Emergency">Emergency Notice</option>
                <option value="Job Vacancy">Job Vacancy</option>
              </select>
              <input
                type="text"
                placeholder="Title"
                value={annTitle}
                onChange={(e) => setAnnTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200 text-[13px]"
              />
              <textarea
                rows={2}
                placeholder="Details..."
                value={annBody}
                onChange={(e) => setAnnBody(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200 text-[13px]"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#10B981] text-white text-[13px] font-semibold"
              >
                Publish Notice
              </button>
            </form>
          )}

          {announcements.map((ann) => (
            <div key={ann.id} className="bg-white rounded-2xl p-3.5 border border-slate-200/70 space-y-1.5">
              <div className="flex items-center justify-between">
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                    ann.type === 'Emergency'
                      ? 'bg-[#DC2626]/15 text-[#DC2626]'
                      : ann.type === 'Job Vacancy'
                      ? 'bg-[#10B981]/15 text-[#10B981]'
                      : 'bg-[#38BDF8]/20 text-[#1D4ED8]'
                  }`}
                >
                  {ann.type === 'Emergency' ? <AlertCircle className="w-3 h-3" /> : <Megaphone className="w-3 h-3" />}
                  {ann.type}
                </span>
                <span className="text-[11px] text-slate-400">{ann.createdAt}</span>
              </div>
              <h4 className="text-[14px] font-bold text-[#0F172A]">{ann.title}</h4>
              <p className="text-[12px] text-slate-600">{ann.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
