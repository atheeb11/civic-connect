import { useState } from 'react';
import { AuthScreen } from './components/AuthScreen';
import { DepartmentDashboard } from './components/DepartmentDashboard';
import { SuperAdminDashboard } from './components/SuperAdminDashboard';
import { ReportDetailModal } from './components/ReportDetailModal';
import {
  INDONESIAN_DEPARTMENTS,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_REPORTS,
  INITIAL_VOLUNTEERS,
} from './data/mockData';
import type { Announcement, Department, Report, Role, VolunteerAccount } from './types';

export function App() {
  const [lang, setLang] = useState<'en' | 'id'>('en');
  const [session, setSession] = useState<{
    role: Role;
    userId: string;
    displayName: string;
    region?: string;
    kecamatan?: string;
    departmentId?: string;
    firstLogin?: boolean;
  } | null>(null);

  const [reports, setReports] = useState<Report[]>(INITIAL_REPORTS);
  const [departments, setDepartments] = useState<Department[]>(INDONESIAN_DEPARTMENTS);
  const [volunteers, setVolunteers] = useState<VolunteerAccount[]>(INITIAL_VOLUNTEERS);
  const [announcements, setAnnouncements] = useState<Announcement[]>(INITIAL_ANNOUNCEMENTS);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);

  const handleUpdateReport = (updated: Report) => {
    setReports((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
  };

  return (
    <div className="min-h-screen w-full bg-slate-100 flex flex-col">
      {!session ? (
        <div className="flex-1 flex items-center justify-center p-4 sm:p-8">
          <div className="w-full max-w-md bg-[#F8FAFC] rounded-3xl shadow-xl border border-slate-200/80 overflow-hidden">
            <AuthScreen
              lang={lang}
              onToggleLang={setLang}
              onLogin={(role, userId, displayName, extra) =>
                setSession({ role, userId, displayName, ...extra })
              }
              onRegisterDepartment={(dept) => setDepartments((prev) => [dept, ...prev])}
            />
          </div>
        </div>
      ) : (
        <div className="flex-1 w-full max-w-6xl mx-auto bg-[#F8FAFC] shadow-sm border-x border-slate-200/60 flex flex-col">
          {session.role === 'department' ? (
            <DepartmentDashboard
              departmentId={session.departmentId || 'DEPT-PUPR'}
              departmentName={session.displayName}
              reports={reports}
              announcements={announcements}
              onSelectReport={setSelectedReport}
              onAddAnnouncement={(ann) => setAnnouncements((prev) => [ann, ...prev])}
              onLogout={() => setSession(null)}
            />
          ) : (
            <SuperAdminDashboard
              reports={reports}
              departments={departments}
              volunteers={volunteers}
              announcements={announcements}
              firstLogin={session.firstLogin}
              onSelectReport={setSelectedReport}
              onUpdateVolunteerStatus={(id, status) =>
                setVolunteers((prev) =>
                  prev.map((v) =>
                    v.id === id
                      ? {
                          ...v,
                          status,
                          id: status === 'Active' && v.id.startsWith('VOL-PENDING') ? `VOL-SKB-${Math.floor(100 + Math.random() * 899)}` : v.id,
                        }
                      : v
                  )
                )
              }
              onUpdateDeptStatus={(id, status) =>
                setDepartments((prev) => prev.map((d) => (d.id === id ? { ...d, status } : d)))
              }
              onLogout={() => setSession(null)}
            />
          )}
        </div>
      )}

      {selectedReport && session && (
        <ReportDetailModal
          report={selectedReport}
          role={session.role}
          actorName={session.displayName}
          departments={departments}
          onClose={() => setSelectedReport(null)}
          onUpdateReport={handleUpdateReport}
        />
      )}
    </div>
  );
}

export default App;
