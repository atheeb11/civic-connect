import React, { useState } from 'react';
import {
  X,
  MapPin,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  UserPlus,
  Camera,
  Send,
  Clock,
  ArrowRightLeft,
} from 'lucide-react';
import type { Department, Report, ReportStatus, Role, VolunteerVerdict } from '../types';

interface ReportDetailModalProps {
  report: Report;
  role: Role;
  actorName: string;
  departments: Department[];
  onClose: () => void;
  onUpdateReport: (updated: Report) => void;
}

const PIPELINE_STEPS: ReportStatus[] = [
  'Submitted',
  'AI Checked',
  'Volunteer Reviewed',
  'Department Notified',
  'In Progress',
  'Resolved',
];

export const ReportDetailModal: React.FC<ReportDetailModalProps> = ({
  report,
  role,
  actorName,
  departments,
  onClose,
  onUpdateReport,
}) => {
  const [selectedDept, setSelectedDept] = useState(report.assignedDepartmentId);
  const [note, setNote] = useState('');
  const [staffName, setStaffName] = useState(report.assignedStaff || '');
  const [afterPhotoUploaded, setAfterPhotoUploaded] = useState(Boolean(report.afterRepairPhotoUrl));

  const addAudit = (action: string, auditNote?: string) => ({
    id: `AUD-${Date.now()}`,
    timestamp: '2026-11-29 11:10',
    actor: actorName,
    role,
    action,
    note: auditNote,
  });

  const handleVolunteerAction = (verdict: VolunteerVerdict) => {
    const nextStatus: ReportStatus =
      verdict === 'Verified' ? 'Department Notified' : 'Volunteer Reviewed';
    onUpdateReport({
      ...report,
      volunteerVerdict: verdict,
      volunteerNote: note || report.volunteerNote,
      assignedDepartmentId: selectedDept,
      status: nextStatus,
      auditTrail: [
        ...report.auditTrail,
        addAudit(
          `Marked ${verdict} → Routed to ${
            departments.find((d) => d.id === selectedDept)?.indonesianName || selectedDept
          }`,
          note || undefined
        ),
      ],
    });
    onClose();
  };

  const handleDeptAction = (newStatus: ReportStatus, actionLabel: string) => {
    onUpdateReport({
      ...report,
      status: newStatus,
      assignedStaff: staffName || report.assignedStaff,
      departmentNote: note || report.departmentNote,
      afterRepairPhotoUrl:
        afterPhotoUploaded && newStatus === 'Resolved'
          ? 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
          : report.afterRepairPhotoUrl,
      isOverdue: newStatus === 'Resolved' ? false : report.isOverdue,
      auditTrail: [...report.auditTrail, addAudit(actionLabel, note || undefined)],
    });
    onClose();
  };

  const handleSuperAdminReassign = () => {
    const deptName = departments.find((d) => d.id === selectedDept)?.indonesianName || selectedDept;
    onUpdateReport({
      ...report,
      assignedDepartmentId: selectedDept,
      isDisputed: false,
      status: 'Department Notified',
      auditTrail: [
        ...report.auditTrail,
        addAudit(`Super Admin reassigned to ${deptName}`, note || undefined),
      ],
    });
    onClose();
  };

  const currentStepIdx = PIPELINE_STEPS.indexOf(report.status);

  return (
    <div className="absolute inset-0 z-50 bg-[#0F172A]/45 backdrop-blur-xs flex flex-col justify-end">
      <div className="bg-[#F8FAFC] rounded-t-[28px] max-h-[90%] flex flex-col shadow-2xl overflow-hidden">
        {/* Sheet Handle + Header */}
        <div className="px-5 pt-3 pb-3 bg-white border-b border-slate-200/70 flex items-center justify-between shrink-0">
          <div>
            <span className="text-[11px] font-bold text-[#1D4ED8] tracking-wide">{report.id}</span>
            <h3 className="text-[15px] font-bold text-[#0F172A] leading-snug line-clamp-1">
              {report.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-4">
          {/* Photo */}
          <div className="relative rounded-2xl overflow-hidden h-40 bg-slate-200">
            <img src={report.photoUrl} alt={report.title} className="w-full h-full object-cover" />
            <div className="absolute bottom-2 left-2 px-2.5 py-1 rounded-full bg-[#0F172A]/75 text-white text-[11px] font-medium flex items-center gap-1">
              <MapPin className="w-3 h-3 text-[#38BDF8]" />
              {report.kecamatan}, {report.kelurahan} ({report.gps})
            </div>
          </div>

          {/* 6-Step Routing Pipeline */}
          <div className="bg-white rounded-2xl p-3.5 border border-slate-200/70">
            <p className="text-[11px] font-bold text-slate-500 uppercase mb-2.5">
              Report Routing Flow
            </p>
            <div className="flex items-center justify-between gap-1 overflow-x-auto no-scrollbar">
              {PIPELINE_STEPS.map((step, idx) => {
                const done = currentStepIdx >= idx || report.status === 'Resolved';
                return (
                  <div key={step} className="flex flex-col items-center min-w-[54px] text-center">
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                        done
                          ? 'bg-[#10B981] text-white'
                          : 'bg-slate-200 text-slate-500'
                      }`}
                    >
                      {idx + 1}
                    </div>
                    <span className="text-[9px] font-medium text-slate-600 mt-1 leading-tight">
                      {step}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Description & AI Analysis */}
          <div className="bg-white rounded-2xl p-3.5 border border-slate-200/70 space-y-2.5">
            <p className="text-[13px] text-[#0F172A] leading-relaxed">{report.description}</p>
            <div className="p-3 rounded-xl bg-[#38BDF8]/12 border border-[#38BDF8]/30 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-bold text-[#1D4ED8] flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> AI Analysis
                </span>
                <span className="text-[11px] font-semibold text-[#10B981]">
                  {report.aiConfidence}% Confidence
                </span>
              </div>
              <p className="text-[12px] text-[#0F172A]">
                Category: <strong>{report.aiCategory}</strong> • Suggested:{' '}
                <strong>
                  {departments.find((d) => d.id === report.aiDepartmentId)?.indonesianName}
                </strong>
              </p>
              {report.aiDuplicateFlag && (
                <p className="text-[11px] font-semibold text-[#F97316]">
                  ⚠ {report.aiDuplicateFlag}
                </p>
              )}
            </div>
          </div>

          {/* Role-Specific Action Panel */}
          {(role as string) === 'volunteer' && (
            <div className="bg-white rounded-2xl p-3.5 border border-slate-200/70 space-y-3">
              <h4 className="text-[13px] font-bold text-[#0F172A]">Volunteer Review</h4>
              <div>
                <label className="text-[11px] font-semibold text-slate-500">
                  Confirm or Correct Department
                </label>
                <select
                  value={selectedDept}
                  onChange={(e) => setSelectedDept(e.target.value)}
                  className="w-full mt-1 px-3 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200 text-[13px]"
                >
                  {departments.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.indonesianName} ({d.name})
                    </option>
                  ))}
                </select>
              </div>
              <textarea
                rows={2}
                placeholder="Add review note..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200 text-[13px]"
              />
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => handleVolunteerAction('Verified')}
                  className="py-2.5 rounded-xl bg-[#10B981] text-white text-[12px] font-semibold flex items-center justify-center gap-1"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                </button>
                <button
                  onClick={() => handleVolunteerAction('Needs More Information')}
                  className="py-2.5 rounded-xl bg-[#F97316] text-white text-[11px] font-semibold flex items-center justify-center gap-1"
                >
                  <HelpCircle className="w-3.5 h-3.5" /> Need Info
                </button>
                <button
                  onClick={() => handleVolunteerAction('Incorrect')}
                  className="py-2.5 rounded-xl bg-[#DC2626] text-white text-[12px] font-semibold flex items-center justify-center gap-1"
                >
                  <AlertTriangle className="w-3.5 h-3.5" /> Incorrect
                </button>
              </div>
            </div>
          )}

          {role === 'department' && (
            <div className="bg-white rounded-2xl p-3.5 border border-slate-200/70 space-y-3">
              <h4 className="text-[13px] font-bold text-[#0F172A]">Department Action</h4>
              <div className="flex items-center gap-2">
                <UserPlus className="w-4 h-4 text-[#1D4ED8] shrink-0" />
                <input
                  type="text"
                  placeholder="Assign to staff / technician (e.g. Tim Teknis A)"
                  value={staffName}
                  onChange={(e) => setStaffName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200 text-[13px]"
                />
              </div>
              <textarea
                rows={2}
                placeholder="Progress update, request info, or reroute reason..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200 text-[13px]"
              />
              <button
                type="button"
                onClick={() => setAfterPhotoUploaded(true)}
                className={`w-full py-2 rounded-xl border text-[12px] font-semibold flex items-center justify-center gap-1.5 ${
                  afterPhotoUploaded
                    ? 'bg-[#10B981]/10 border-[#10B981] text-[#10B981]'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <Camera className="w-3.5 h-3.5" />
                {afterPhotoUploaded ? 'After-Repair Evidence Attached' : 'Upload After-Repair Evidence'}
              </button>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => handleDeptAction('In Progress', 'Accepted & assigned to staff')}
                  className="py-2.5 rounded-xl bg-[#1D4ED8] text-white text-[12px] font-semibold"
                >
                  Accept & In Progress
                </button>
                <button
                  onClick={() => handleDeptAction('Resolved', 'Marked Resolved & notified citizen')}
                  className="py-2.5 rounded-xl bg-[#10B981] text-white text-[12px] font-semibold flex items-center justify-center gap-1"
                >
                  <Send className="w-3.5 h-3.5" /> Resolve & Notify
                </button>
              </div>
            </div>
          )}

          {role === 'superadmin' && (
            <div className="bg-white rounded-2xl p-3.5 border border-slate-200/70 space-y-3">
              <h4 className="text-[13px] font-bold text-[#0F172A]">Super Admin Routing Control</h4>
              <select
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200 text-[13px]"
              >
                {departments.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.indonesianName} ({d.name})
                  </option>
                ))}
              </select>
              <input
                type="text"
                placeholder="Reason for reassignment..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200 text-[13px]"
              />
              <button
                onClick={handleSuperAdminReassign}
                className="w-full py-2.5 rounded-xl bg-[#1D4ED8] text-white text-[12px] font-semibold flex items-center justify-center gap-1.5"
              >
                <ArrowRightLeft className="w-3.5 h-3.5" /> Correct Routing / Reassign
              </button>
            </div>
          )}

          {/* Audit Trail */}
          <div className="bg-white rounded-2xl p-3.5 border border-slate-200/70">
            <p className="text-[11px] font-bold text-slate-500 uppercase mb-2.5 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> Activity History
            </p>
            <div className="space-y-2.5">
              {report.auditTrail.map((entry) => (
                <div key={entry.id} className="text-[12px] border-l-2 border-[#1D4ED8]/30 pl-2.5">
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span className="font-semibold text-[#0F172A]">{entry.actor}</span>
                    <span>{entry.timestamp}</span>
                  </div>
                  <p className="text-slate-700">{entry.action}</p>
                  {entry.note && <p className="text-[11px] text-slate-500 italic">"{entry.note}"</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
