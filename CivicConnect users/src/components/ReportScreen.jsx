import React, { useState } from 'react';
import {
  Camera, Upload, MapPin, CheckCircle2, Sparkles, ShieldAlert,
  ChevronRight, ArrowLeft, AlertCircle, Image as ImageIcon
} from 'lucide-react';

const STATUS_STEPS = ['Submitted', 'Department Notified', 'Under Review', 'In Progress', 'Resolved'];

export default function ReportScreen({ t, lang, reports, onAddReport, showToast }) {
  const [subTab, setSubTab] = useState('submit'); // 'submit' | 'my'
  const [selectedReport, setSelectedReport] = useState(null);

  // Submit form state
  const [category, setCategory] = useState('Water');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [mediaAttached, setMediaAttached] = useState(false);
  const [locationText, setLocationText] = useState('Jl. Cikole No. 12, Kota Sukabumi (-6.9218, 106.9271)');
  const [reviewMode, setReviewMode] = useState(false);
  const [submittedRef, setSubmittedRef] = useState(null);

  const categories = [
    { id: 'Water', dept: 'PDAM / Perumda Air Minum' },
    { id: 'Electricity', dept: 'PLN (Perusahaan Listrik Negara)' },
    { id: 'Roads', dept: 'Dinas PUPR' },
    { id: 'Waste', dept: 'Dinas Lingkungan Hidup (DLH)' },
    { id: 'Public Safety', dept: 'Satpol PP / Damkar / BPBD' },
    { id: 'Other', dept: 'Diskominfo' },
  ];

  const handleFinalSubmit = () => {
    const ref = `CC-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const dept = categories.find((c) => c.id === category)?.dept || 'Dinas Terkait';
    const newReport = {
      id: ref,
      category,
      department: dept,
      title: title || `${category} issue reported`,
      description: description || 'Citizen reported an issue requiring department inspection.',
      location: locationText,
      date: '28 Nov 2026, 18:55 WIB',
      status: 'Department Notified',
      volunteerStatus: 'Awaiting Volunteer Confirmation',
      aiCheck: `Image verified: ${category} issue detected. No duplicate found. Auto-routed to ${dept}.`,
      updates: [
        { time: '28 Nov, 18:55', text: 'Report submitted by citizen.' },
        { time: '28 Nov, 18:55', text: `Department Notified: ${dept}.` },
      ],
      afterPhoto: false,
    };
    onAddReport(newReport);
    setSubmittedRef(ref);
    setReviewMode(false);
    setTitle('');
    setDescription('');
    setMediaAttached(false);
  };

  if (selectedReport) {
    const stepIndex = STATUS_STEPS.indexOf(selectedReport.status);
    return (
      <div className="flex-1 flex flex-col overflow-hidden bg-[#F8FAFC]">
        <div className="ios-glass border-b border-slate-200/70 px-4 py-3 flex items-center gap-2 shrink-0">
          <button
            onClick={() => setSelectedReport(null)}
            className="p-1.5 -ml-1 text-[#1D4ED8] font-semibold flex items-center gap-1 text-sm"
          >
            <ArrowLeft className="w-4 h-4" /> {t.myReports}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar p-4 pb-24 space-y-4">
          {/* Header Card */}
          <div className="bg-white rounded-2xl p-4 shadow-xs border border-slate-100 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-[#1D4ED8] bg-blue-50 px-2.5 py-1 rounded-full">
                {selectedReport.id}
              </span>
              <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-[#10B981]">
                {selectedReport.status}
              </span>
            </div>
            <h2 className="text-base font-bold text-[#0F172A]">{selectedReport.title}</h2>
            <p className="text-xs text-slate-600">{selectedReport.description}</p>
            <div className="text-[11px] text-slate-400 pt-1 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" /> {selectedReport.location}
            </div>
          </div>

          {/* Status Pipeline */}
          <div className="bg-white rounded-2xl p-4 shadow-xs border border-slate-100 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Status Progress</h3>
            <div className="space-y-2.5">
              {STATUS_STEPS.map((step, idx) => {
                const done = idx <= stepIndex;
                return (
                  <div key={step} className="flex items-center gap-3">
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                        done ? 'bg-[#10B981] text-white' : 'bg-slate-100 text-slate-400'
                      }`}
                    >
                      {done ? '✓' : idx + 1}
                    </div>
                    <span className={`text-xs font-semibold ${done ? 'text-[#0F172A]' : 'text-slate-400'}`}>
                      {step}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* AI Check & Volunteer Confirmation */}
          <div className="bg-white rounded-2xl p-4 shadow-xs border border-slate-100 space-y-3">
            <div className="p-3 bg-sky-50 rounded-xl border border-sky-100 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8]">
                <Sparkles className="w-4 h-4 text-[#38BDF8]" /> {t.aiCheckTitle}
              </div>
              <p className="text-xs text-slate-700">{selectedReport.aiCheck}</p>
            </div>

            <div className="p-3 bg-orange-50 rounded-xl border border-orange-100 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#0F172A]">{t.volunteerStatus}</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white text-[#F97316] border border-orange-200">
                  {selectedReport.volunteerStatus}
                </span>
              </div>
              <p className="text-[11px] text-slate-600">
                {lang === 'id'
                  ? 'Konfirmasi relawan bersifat opsional dan tidak menghalangi dinas untuk meninjau laporan.'
                  : 'Volunteer confirmation is optional and does not prevent the department from reviewing this report.'}
              </p>
            </div>
          </div>

          {/* Department Outcome & After-Repair Photo */}
          {selectedReport.status === 'Resolved' && (
            <div className="bg-white rounded-2xl p-4 shadow-xs border border-emerald-200 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-[#10B981]">
                <CheckCircle2 className="w-5 h-5" /> {t.deptOutcome}
              </div>
              <p className="text-xs text-slate-700">{selectedReport.outcomeNote}</p>
              <div className="h-32 bg-emerald-50 rounded-xl border border-dashed border-emerald-300 flex flex-col items-center justify-center text-emerald-700 text-xs font-semibold gap-1">
                <ImageIcon className="w-6 h-6" />
                <span>After-Repair Photo Evidence (Verified)</span>
              </div>
              <button
                onClick={() => showToast(lang === 'id' ? 'Keberatan dikirim ke dinas.' : 'Concern submitted to department.')}
                className="w-full py-2.5 bg-slate-100 text-slate-700 text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5"
              >
                <AlertCircle className="w-3.5 h-3.5" /> {t.raiseConcern}
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F8FAFC]">
      {/* Top Segmented Control */}
      <div className="ios-glass border-b border-slate-200/70 px-4 py-3 shrink-0">
        <div className="bg-slate-200/80 p-1 rounded-xl grid grid-cols-2 text-xs font-bold">
          <button
            onClick={() => {
              setSubTab('submit');
              setSubmittedRef(null);
            }}
            className={`py-2 rounded-lg transition ${
              subTab === 'submit' ? 'bg-white text-[#1D4ED8] shadow-xs' : 'text-slate-600'
            }`}
          >
            {t.submitReport}
          </button>
          <button
            onClick={() => setSubTab('my')}
            className={`py-2 rounded-lg transition ${
              subTab === 'my' ? 'bg-white text-[#1D4ED8] shadow-xs' : 'text-slate-600'
            }`}
          >
            {t.myReports} ({reports.length})
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar p-4 pb-24">
        {subTab === 'submit' ? (
          submittedRef ? (
            <div className="bg-white rounded-3xl p-6 text-center shadow-sm border border-slate-100 space-y-4 mt-4">
              <div className="w-16 h-16 bg-emerald-50 text-[#10B981] rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h2 className="text-lg font-bold text-[#0F172A]">{t.reportSuccess}</h2>
              <div className="bg-[#F8FAFC] p-3 rounded-2xl border border-slate-200">
                <p className="text-[11px] text-slate-500 uppercase font-semibold">{t.refNumber}</p>
                <p className="text-lg font-mono font-extrabold text-[#1D4ED8]">{submittedRef}</p>
              </div>
              <p className="text-xs text-slate-500">
                AI has verified your report and routed it directly to the responsible Indonesian department.
              </p>
              <button
                onClick={() => {
                  setSubmittedRef(null);
                  setSubTab('my');
                }}
                className="w-full py-3 bg-[#1D4ED8] text-white font-semibold rounded-2xl text-sm"
              >
                {t.myReports}
              </button>
            </div>
          ) : reviewMode ? (
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 space-y-4">
              <h2 className="text-base font-bold text-[#0F172A]">{t.reviewSubmit}</h2>
              <div className="space-y-2 text-xs">
                <div className="p-3 bg-[#F8FAFC] rounded-xl">
                  <span className="text-slate-400 block">{t.category}</span>
                  <span className="font-bold text-[#0F172A]">{category}</span>
                </div>
                <div className="p-3 bg-[#F8FAFC] rounded-xl">
                  <span className="text-slate-400 block">{t.description}</span>
                  <span className="font-medium text-[#0F172A]">{description || title || 'Issue details'}</span>
                </div>
                <div className="p-3 bg-[#F8FAFC] rounded-xl">
                  <span className="text-slate-400 block">{t.locationPin}</span>
                  <span className="font-medium text-[#0F172A]">{locationText}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setReviewMode(false)}
                  className="flex-1 py-3 bg-slate-100 text-slate-700 font-semibold rounded-2xl text-xs"
                >
                  Edit
                </button>
                <button
                  onClick={handleFinalSubmit}
                  className="flex-1 py-3 bg-[#1D4ED8] text-white font-semibold rounded-2xl text-xs shadow-md shadow-blue-600/20"
                >
                  {t.submitNow}
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="bg-white rounded-2xl p-4 shadow-xs border border-slate-100 space-y-3">
                <label className="block text-xs font-bold text-[#0F172A]">{t.category}</label>
                <div className="grid grid-cols-2 gap-2">
                  {categories.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setCategory(c.id)}
                      className={`p-2.5 rounded-xl text-left text-xs font-semibold border transition ${
                        category === c.id
                          ? 'bg-blue-50 border-[#1D4ED8] text-[#1D4ED8]'
                          : 'bg-[#F8FAFC] border-slate-200 text-slate-600'
                      }`}
                    >
                      {c.id}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 shadow-xs border border-slate-100 space-y-3">
                <div>
                  <label className="block text-xs font-bold text-[#0F172A] mb-1">Title</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., Broken streetlight on Jl. Siliwangi"
                    className="w-full px-3 py-2.5 bg-[#F8FAFC] border border-slate-200 rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0F172A] mb-1">{t.description}</label>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe the problem clearly..."
                    className="w-full px-3 py-2.5 bg-[#F8FAFC] border border-slate-200 rounded-xl text-xs"
                  />
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 shadow-xs border border-slate-100 space-y-2.5">
                <label className="block text-xs font-bold text-[#0F172A]">{t.mediaUpload}</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMediaAttached(true);
                      showToast('Photo captured!');
                    }}
                    className="py-3 bg-[#F8FAFC] border border-dashed border-slate-300 rounded-xl flex flex-col items-center gap-1 text-xs font-semibold text-slate-600"
                  >
                    <Camera className="w-5 h-5 text-[#1D4ED8]" />
                    {t.takePhoto}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMediaAttached(true);
                      showToast('Media attached!');
                    }}
                    className="py-3 bg-[#F8FAFC] border border-dashed border-slate-300 rounded-xl flex flex-col items-center gap-1 text-xs font-semibold text-slate-600"
                  >
                    <Upload className="w-5 h-5 text-[#38BDF8]" />
                    {t.uploadMedia}
                  </button>
                </div>
                {mediaAttached && (
                  <p className="text-[11px] font-semibold text-[#10B981]">✓ 1 photo attached (ready for AI check)</p>
                )}
              </div>

              <div className="bg-white rounded-2xl p-4 shadow-xs border border-slate-100 space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-[#0F172A]">{t.locationPin}</label>
                  <button
                    type="button"
                    onClick={() => {
                      setLocationText('GPS: -6.9218, 106.9271 • Kec. Cikole, Kota Sukabumi');
                      showToast('GPS location updated!');
                    }}
                    className="text-[11px] font-bold text-[#1D4ED8]"
                  >
                    {t.useGps}
                  </button>
                </div>
                <input
                  type="text"
                  value={locationText}
                  onChange={(e) => setLocationText(e.target.value)}
                  className="w-full px-3 py-2 bg-[#F8FAFC] border border-slate-200 rounded-xl text-xs"
                />
              </div>

              <button
                type="button"
                onClick={() => setReviewMode(true)}
                className="w-full py-3.5 bg-[#1D4ED8] text-white font-semibold rounded-2xl shadow-md shadow-blue-600/20 text-sm"
              >
                {t.reviewSubmit}
              </button>
            </div>
          )
        ) : (
          <div className="space-y-3">
            {reports.map((rep) => (
              <button
                key={rep.id}
                onClick={() => setSelectedReport(rep)}
                className="w-full text-left bg-white rounded-2xl p-4 shadow-xs border border-slate-100 space-y-2 active:scale-[0.99] transition"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-bold text-[#1D4ED8]">{rep.id}</span>
                  <span
                    className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                      rep.status === 'Resolved'
                        ? 'bg-emerald-50 text-[#10B981]'
                        : 'bg-orange-50 text-[#F97316]'
                    }`}
                  >
                    {rep.status}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-[#0F172A]">{rep.title}</h3>
                <p className="text-[11px] text-slate-500">
                  {rep.category} • {rep.department}
                </p>
                <div className="flex items-center justify-between pt-1 border-t border-slate-50 text-[11px] text-slate-400">
                  <span>{rep.volunteerStatus}</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
