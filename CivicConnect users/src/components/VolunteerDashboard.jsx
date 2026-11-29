import React, { useState } from 'react';
import {
  MapPin,
  CheckCircle2,
  Clock,
  Sparkles,
  LogOut,
  X,
  AlertTriangle,
  HelpCircle,
  History,
} from 'lucide-react';

const VOLUNTEER_DEPARTMENTS = [
  { id: 'DEPT-PUPR', name: 'Public Works & Spatial Planning', indonesianName: 'Dinas PUPR' },
  { id: 'DEPT-DISHUB', name: 'Transportation Agency', indonesianName: 'Dinas Perhubungan' },
  { id: 'DEPT-DLH', name: 'Environment Agency', indonesianName: 'Dinas Lingkungan Hidup' },
  { id: 'DEPT-PLN', name: 'State Electricity Company', indonesianName: 'PLN UP3 Sukabumi' },
  { id: 'DEPT-PDAM', name: 'Regional Water Utility', indonesianName: 'PDAM Tirta Bumi Wibawa' },
];

const INITIAL_VOLUNTEER_REPORTS = [
  {
    id: 'RPT-2026-0842',
    title: 'Severe Pothole & Broken Drainage on Jl. Ahmad Yani',
    description: 'Deep pothole near intersection causing traffic hazard and water pooling after rain.',
    photoUrl: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=600&q=80',
    region: 'Sukabumi City',
    kecamatan: 'Cikole',
    kelurahan: 'Kebonjati',
    gps: '-6.9218, 106.9267',
    submittedAt: '2026-11-29 08:15',
    citizenName: 'Budi Santoso',
    status: 'AI Checked',
    aiCategory: 'Road & Drainage',
    aiDepartmentId: 'DEPT-PUPR',
    aiConfidence: 94,
    assignedDepartmentId: 'DEPT-PUPR',
    auditTrail: [
      { id: 'a1', timestamp: '2026-11-29 08:15', actor: 'Budi Santoso', role: 'Citizen', action: 'Report submitted' },
      { id: 'a2', timestamp: '2026-11-29 08:15', actor: 'CivicAI Triage', role: 'AI', action: 'Categorized as Road & Drainage (94%)' },
    ],
  },
  {
    id: 'RPT-2026-0845',
    title: 'Streetlight Outage Along Jl. Siliwangi',
    description: 'Five consecutive streetlights are off, making pedestrian crossing unsafe at night.',
    photoUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&q=80',
    region: 'Sukabumi City',
    kecamatan: 'Cikole',
    kelurahan: 'Cikole',
    gps: '-6.9189, 106.9291',
    submittedAt: '2026-11-29 09:40',
    citizenName: 'Siti Rahma',
    status: 'AI Checked',
    aiCategory: 'Street Lighting',
    aiDepartmentId: 'DEPT-DISHUB',
    aiConfidence: 89,
    assignedDepartmentId: 'DEPT-DISHUB',
    auditTrail: [
      { id: 'a1', timestamp: '2026-11-29 09:40', actor: 'Siti Rahma', role: 'Citizen', action: 'Report submitted' },
      { id: 'a2', timestamp: '2026-11-29 09:40', actor: 'CivicAI Triage', role: 'AI', action: 'Categorized as Street Lighting (89%)' },
    ],
  },
  {
    id: 'RPT-2026-0831',
    title: 'Overflowing Waste Bin Near Pasar Pelita',
    description: 'Garbage has been piling up for 2 days and blocking the sidewalk.',
    photoUrl: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=600&q=80',
    region: 'Sukabumi City',
    kecamatan: 'Cikole',
    kelurahan: 'Gunungparang',
    gps: '-6.9235, 106.9240',
    submittedAt: '2026-11-28 16:20',
    citizenName: 'Andi Wijaya',
    status: 'Department Notified',
    aiCategory: 'Waste Management',
    aiDepartmentId: 'DEPT-DLH',
    aiConfidence: 96,
    assignedDepartmentId: 'DEPT-DLH',
    volunteerVerdict: 'Verified',
    volunteerNote: 'Confirmed on site, assigned to DLH.',
    volunteerId: 'VOL-SKB-014',
    auditTrail: [
      { id: 'a1', timestamp: '2026-11-28 16:20', actor: 'Andi Wijaya', role: 'Citizen', action: 'Report submitted' },
      { id: 'a2', timestamp: '2026-11-28 16:20', actor: 'CivicAI Triage', role: 'AI', action: 'Categorized as Waste Management (96%)' },
      { id: 'a3', timestamp: '2026-11-28 16:45', actor: 'Ahmad Fauzi', role: 'volunteer', action: 'Volunteer Verdict: Verified', note: 'Confirmed on site, assigned to DLH.' },
    ],
  },
];

export default function VolunteerDashboard({ user, onLogout, showToast }) {
  const [tab, setTab] = useState('pending');
  const [reports, setReports] = useState(INITIAL_VOLUNTEER_REPORTS);
  const [selectedReport, setSelectedReport] = useState(null);
  const [selectedDept, setSelectedDept] = useState('');
  const [note, setNote] = useState('');

  const volunteerId = user?.volunteerId || 'VOL-SKB-014';
  const volunteerName = user?.username || 'Ahmad Fauzi';
  const assignedArea = `${user?.region || 'Sukabumi City'} • ${user?.kecamatan || 'Cikole'}`;

  const areaReports = reports.filter((r) => r.region === 'Sukabumi City');
  const pendingReports = areaReports.filter((r) => !r.volunteerVerdict);
  const checkedReports = areaReports.filter((r) => Boolean(r.volunteerVerdict));
  const displayed = tab === 'pending' ? pendingReports : checkedReports;

  const openReport = (report) => {
    setSelectedReport(report);
    setSelectedDept(report.assignedDepartmentId);
    setNote(report.volunteerNote || '');
  };

  const handleVolunteerAction = (verdict) => {
    if (!selectedReport) return;
    const now = new Date().toISOString().slice(0, 16).replace('T', ' ');
    const newStatus =
      verdict === 'Verified'
        ? 'Department Notified'
        : verdict === 'Incorrect'
        ? 'Disputed'
        : 'Volunteer Reviewed';

    const updated = {
      ...selectedReport,
      volunteerVerdict: verdict,
      volunteerNote: note || `Marked as ${verdict}`,
      volunteerId,
      assignedDepartmentId: selectedDept,
      status: newStatus,
      auditTrail: [
        ...selectedReport.auditTrail,
        {
          id: `aud-${Date.now()}`,
          timestamp: now,
          actor: volunteerName,
          role: 'volunteer',
          action: `Volunteer Verdict: ${verdict}`,
          note: note || undefined,
        },
      ],
    };

    setReports((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
    setSelectedReport(null);
    if (showToast) {
      showToast(`Report ${updated.id} marked as ${verdict}`);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F8FAFC] overflow-y-auto no-scrollbar pb-6">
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
          displayed.map((r) => {
            const dept = VOLUNTEER_DEPARTMENTS.find((d) => d.id === r.assignedDepartmentId);
            return (
              <div
                key={r.id}
                onClick={() => openReport(r)}
                className="bg-white rounded-2xl p-3.5 border border-slate-200/70 shadow-xs active:scale-[0.99] transition cursor-pointer space-y-2.5"
              >
                <div className="flex gap-3">
                  <img
                    src={r.photoUrl}
                    alt={r.title}
                    className="w-16 h-16 rounded-xl object-cover shrink-0 bg-slate-100"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[11px] font-bold text-[#1D4ED8]">{r.id}</span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                        {r.status}
                      </span>
                    </div>
                    <h3 className="text-[14px] font-bold text-[#0F172A] truncate mt-0.5">
                      {r.title}
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {r.kelurahan}, {r.kecamatan} • {r.submittedAt}
                    </p>
                  </div>
                </div>

                {/* AI Triage Strip */}
                <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[11px]">
                  <span className="flex items-center gap-1 text-[#0284C7] font-semibold">
                    <Sparkles className="w-3.5 h-3.5" />
                    AI: {r.aiCategory} ({r.aiConfidence}%)
                  </span>
                  <span className="text-slate-500 font-medium truncate max-w-[140px]">
                    → {dept?.indonesianName || r.assignedDepartmentId}
                  </span>
                </div>

                {r.volunteerVerdict && (
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#10B981]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Verdict: {r.volunteerVerdict}
                  </div>
                )}
                {!r.volunteerVerdict && (
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#F97316]">
                    <Clock className="w-3.5 h-3.5" />
                    Tap to verify & route to department
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Report Review Modal */}
      {selectedReport && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-end sm:items-center justify-center p-2">
          <div className="bg-[#F8FAFC] w-full max-w-[390px] max-h-[88vh] rounded-3xl overflow-hidden flex flex-col shadow-2xl">
            <div className="px-4 py-3 bg-white border-b border-slate-200/70 flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold text-[#1D4ED8]">{selectedReport.id}</span>
                <h3 className="text-[15px] font-bold text-[#0F172A] leading-tight">
                  Volunteer Review
                </h3>
              </div>
              <button
                onClick={() => setSelectedReport(null)}
                className="p-1.5 rounded-full bg-slate-100 text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 overflow-y-auto space-y-3">
              <img
                src={selectedReport.photoUrl}
                alt={selectedReport.title}
                className="w-full h-40 object-cover rounded-2xl bg-slate-200"
              />

              <div className="bg-white rounded-2xl p-3.5 border border-slate-200/70 space-y-1.5">
                <h4 className="text-[14px] font-bold text-[#0F172A]">{selectedReport.title}</h4>
                <p className="text-[12px] text-slate-600">{selectedReport.description}</p>
                <p className="text-[11px] text-slate-500 pt-1">
                  📍 {selectedReport.kelurahan}, {selectedReport.kecamatan} ({selectedReport.gps})
                </p>
              </div>

              <div className="bg-white rounded-2xl p-3.5 border border-slate-200/70 space-y-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500">
                    Confirm or Correct Department
                  </label>
                  <select
                    value={selectedDept}
                    onChange={(e) => setSelectedDept(e.target.value)}
                    className="w-full mt-1 px-3 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200 text-[13px]"
                  >
                    {VOLUNTEER_DEPARTMENTS.map((d) => (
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

              {/* Audit Trail */}
              <div className="bg-white rounded-2xl p-3.5 border border-slate-200/70 space-y-2">
                <div className="flex items-center gap-1.5 text-[12px] font-bold text-[#0F172A]">
                  <History className="w-3.5 h-3.5 text-[#1D4ED8]" />
                  Audit Trail
                </div>
                <div className="space-y-1.5">
                  {selectedReport.auditTrail.map((a) => (
                    <div key={a.id} className="text-[11px] text-slate-600 border-l-2 border-slate-200 pl-2">
                      <span className="font-semibold text-[#0F172A]">{a.action}</span>
                      <div className="text-[10px] text-slate-400">
                        {a.actor} ({a.role}) • {a.timestamp}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
