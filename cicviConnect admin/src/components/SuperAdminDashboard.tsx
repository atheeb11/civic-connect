import React, { useState } from 'react';
import {
  ShieldCheck,
  LogOut,
  FileText,
  UserCheck,
  Building2,
  Bell,
  Search,
  CheckCircle2,
  XCircle,
  KeyRound,
  AlertTriangle,
  MapPin,
} from 'lucide-react';
import type { Announcement, Department, Report, VolunteerAccount } from '../types';

interface SuperAdminDashboardProps {
  reports: Report[];
  departments: Department[];
  volunteers: VolunteerAccount[];
  announcements: Announcement[];
  firstLogin?: boolean;
  onSelectReport: (report: Report) => void;
  onUpdateVolunteerStatus: (id: string, status: 'Active' | 'Suspended') => void;
  onUpdateDeptStatus: (id: string, status: 'Active' | 'Suspended') => void;
  onLogout: () => void;
}

export const SuperAdminDashboard: React.FC<SuperAdminDashboardProps> = ({
  reports,
  departments,
  volunteers,
  announcements,
  firstLogin,
  onSelectReport,
  onUpdateVolunteerStatus,
  onUpdateDeptStatus,
  onLogout,
}) => {
  const [tab, setTab] = useState<'reports' | 'approvals' | 'depts' | 'alerts'>('reports');
  const [deptSearch, setDeptSearch] = useState('');
  const [showPwdBanner, setShowPwdBanner] = useState(Boolean(firstLogin));
  const [newPwd, setNewPwd] = useState('');

  const totalReceived = reports.length;
  const totalResolved = reports.filter((r) => r.status === 'Resolved').length;
  const totalOverdue = reports.filter((r) => r.isOverdue || r.status === 'Overdue').length;
  const totalPending = totalReceived - totalResolved;

  const filteredDepts = departments.filter(
    (d) =>
      d.indonesianName.toLowerCase().includes(deptSearch.toLowerCase()) ||
      d.name.toLowerCase().includes(deptSearch.toLowerCase()) ||
      d.responsibility.toLowerCase().includes(deptSearch.toLowerCase())
  );

  return (
    <div className="flex-1 flex flex-col bg-[#F8FAFC]">
      {/* Header */}
      <div className="px-5 pt-3 pb-3 bg-white/90 backdrop-blur-md border-b border-slate-200/70 flex items-center justify-between sticky top-0 z-20">
        <div>
          <span className="text-[11px] font-bold text-[#1D4ED8] uppercase tracking-wider flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" /> Super Admin • USAM
          </span>
          <h2 className="text-[18px] font-bold text-[#0F172A]">Platform Control</h2>
        </div>
        <button
          onClick={onLogout}
          className="p-2 rounded-full bg-slate-100 text-slate-600 hover:text-[#DC2626]"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>

      {/* First-Login Password Change Prompt */}
      {showPwdBanner && (
        <div className="mx-4 mt-3 p-3 rounded-2xl bg-[#F97316]/12 border border-[#F97316]/30 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-bold text-[#F97316] flex items-center gap-1">
              <KeyRound className="w-3.5 h-3.5" /> Security: Change Demo Password
            </span>
            <button
              onClick={() => setShowPwdBanner(false)}
              className="text-[11px] font-semibold text-slate-500"
            >
              Dismiss
            </button>
          </div>
          <div className="flex gap-2">
            <input
              type="password"
              placeholder="New password"
              value={newPwd}
              onChange={(e) => setNewPwd(e.target.value)}
              className="flex-1 px-2.5 py-1.5 rounded-xl bg-white border border-slate-200 text-[12px]"
            />
            <button
              onClick={() => setShowPwdBanner(false)}
              className="px-3 py-1.5 rounded-xl bg-[#1D4ED8] text-white text-[12px] font-semibold"
            >
              Save
            </button>
          </div>
        </div>
      )}

      {/* 4-Card Stats */}
      <div className="grid grid-cols-4 gap-2 px-4 mt-3">
        {[
          { label: 'Received', val: totalReceived, color: 'text-[#1D4ED8]' },
          { label: 'Resolved', val: totalResolved, color: 'text-[#10B981]' },
          { label: 'Pending', val: totalPending, color: 'text-[#F97316]' },
          { label: 'Overdue', val: totalOverdue, color: 'text-[#DC2626]' },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl p-2.5 border border-slate-200/70 text-center shadow-xs">
            <p className={`text-[18px] font-bold ${s.color}`}>{s.val}</p>
            <p className="text-[10px] font-semibold text-slate-500">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3">
        {tab === 'reports' &&
          reports.map((report) => {
            const dept = departments.find((d) => d.id === report.assignedDepartmentId);
            return (
              <button
                key={report.id}
                onClick={() => onSelectReport(report)}
                className="w-full text-left bg-white rounded-2xl p-3.5 border border-slate-200/70 shadow-xs space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-[#1D4ED8]">{report.id}</span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      report.isDisputed
                        ? 'bg-[#DC2626]/15 text-[#DC2626]'
                        : report.isOverdue
                        ? 'bg-[#F97316]/15 text-[#F97316]'
                        : 'bg-[#38BDF8]/15 text-[#1D4ED8]'
                    }`}
                  >
                    {report.status}
                  </span>
                </div>
                <h3 className="text-[14px] font-bold text-[#0F172A]">{report.title}</h3>
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {report.region} • {report.kecamatan}
                  </span>
                  <span className="font-semibold text-[#0F172A]">{dept?.indonesianName}</span>
                </div>
              </button>
            );
          })}

        {tab === 'approvals' && (
          <div className="space-y-4">
            <div>
              <h3 className="text-[12px] font-bold text-slate-500 uppercase mb-2">
                Volunteer Accounts (KTP & Address Masked)
              </h3>
              <div className="space-y-2.5">
                {volunteers.map((v) => (
                  <div key={v.id} className="bg-white rounded-2xl p-3.5 border border-slate-200/70 space-y-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[14px] font-bold text-[#0F172A]">{v.fullName}</p>
                        <p className="text-[11px] text-slate-500">
                          {v.id} • {v.region}, {v.kecamatan}
                        </p>
                      </div>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          v.status === 'Active'
                            ? 'bg-[#10B981]/15 text-[#10B981]'
                            : v.status === 'Pending'
                            ? 'bg-[#F97316]/15 text-[#F97316]'
                            : 'bg-[#DC2626]/15 text-[#DC2626]'
                        }`}
                      >
                        {v.status}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400">
                      KTP: •••• •••• •••• {v.ktpNumber.slice(-4)} (Private)
                    </p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => onUpdateVolunteerStatus(v.id, 'Active')}
                        className="flex-1 py-1.5 rounded-xl bg-[#10B981]/15 text-[#10B981] text-[12px] font-semibold flex items-center justify-center gap-1"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" /> Approve
                      </button>
                      <button
                        onClick={() => onUpdateVolunteerStatus(v.id, 'Suspended')}
                        className="flex-1 py-1.5 rounded-xl bg-[#DC2626]/10 text-[#DC2626] text-[12px] font-semibold flex items-center justify-center gap-1"
                      >
                        <XCircle className="w-3.5 h-3.5" /> Suspend
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-[12px] font-bold text-slate-500 uppercase mb-2">
                Pending Department Registrations
              </h3>
              <div className="space-y-2.5">
                {departments
                  .filter((d) => d.status === 'Pending')
                  .map((d) => (
                    <div key={d.id} className="bg-white rounded-2xl p-3.5 border border-slate-200/70 space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[14px] font-bold text-[#0F172A]">{d.indonesianName}</p>
                          <p className="text-[11px] text-slate-500">{d.type} • {d.coverage}</p>
                        </div>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#F97316]/15 text-[#F97316]">
                          Pending
                        </span>
                      </div>
                      <button
                        onClick={() => onUpdateDeptStatus(d.id, 'Active')}
                        className="w-full py-2 rounded-xl bg-[#1D4ED8] text-white text-[12px] font-semibold"
                      >
                        Verify & Approve Department
                      </button>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'depts' && (
          <div className="space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Search Indonesian departments (PLN, PDAM, PUPR...)"
                value={deptSearch}
                onChange={(e) => setDeptSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white border border-slate-200 text-[13px]"
              />
            </div>
            {filteredDepts.map((d) => (
              <div key={d.id} className="bg-white rounded-2xl p-3.5 border border-slate-200/70 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#38BDF8]/15 text-[#1D4ED8]">
                    {d.categoryGroup}
                  </span>
                  <span
                    className={`text-[10px] font-bold ${
                      d.status === 'Active' ? 'text-[#10B981]' : 'text-[#F97316]'
                    }`}
                  >
                    {d.status}
                  </span>
                </div>
                <h4 className="text-[14px] font-bold text-[#0F172A]">{d.indonesianName}</h4>
                <p className="text-[12px] text-slate-600">{d.name} — {d.responsibility}</p>
                <p className="text-[11px] text-slate-400">{d.officialEmail}</p>
              </div>
            ))}
          </div>
        )}

        {tab === 'alerts' && (
          <div className="space-y-3">
            {announcements.map((ann) => (
              <div key={ann.id} className="bg-white rounded-2xl p-3.5 border border-slate-200/70 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#DC2626]/15 text-[#DC2626] flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" /> {ann.type}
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

      {/* iOS Bottom Tab Bar */}
      <div className="bg-white/95 backdrop-blur-md border-t border-slate-200/80 px-2 py-2 flex items-center justify-around shrink-0">
        {(
          [
            { id: 'reports', label: 'Reports', icon: FileText },
            { id: 'approvals', label: 'Approvals', icon: UserCheck },
            { id: 'depts', label: 'Depts', icon: Building2 },
            { id: 'alerts', label: 'Alerts', icon: Bell },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl ${
                active ? 'text-[#1D4ED8]' : 'text-slate-400'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] font-semibold">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
