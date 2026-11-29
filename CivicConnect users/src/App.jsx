import React, { useState } from 'react';
import { Home, FilePlus2, Briefcase, User } from 'lucide-react';
import IosFrame from './components/IosFrame';
import AuthScreens from './components/AuthScreens';
import HomeScreen from './components/HomeScreen';
import ReportScreen from './components/ReportScreen';
import JobsScreen from './components/JobsScreen';
import AccountScreen from './components/AccountScreen';
import VolunteerDashboard from './components/VolunteerDashboard';
import { translations } from './data/translations';
import { initialReports } from './data/mockData';

export default function App() {
  const [lang, setLang] = useState('en');
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'report' | 'jobs' | 'account'
  const [showAlerts, setShowAlerts] = useState(false);
  const [reports, setReports] = useState(initialReports);
  const [savedJobs, setSavedJobs] = useState(['job-1']);
  const [toast, setToast] = useState(null);

  const t = translations[lang];

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const toggleSaveJob = (id) => {
    setSavedJobs((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddReport = (newReport) => {
    setReports((prev) => [newReport, ...prev]);
  };

  const navItems = [
    { id: 'home', label: t.navHome, icon: Home },
    { id: 'report', label: t.navReport, icon: FilePlus2 },
    { id: 'jobs', label: t.navJobs, icon: Briefcase },
    { id: 'account', label: t.navAccount, icon: User },
  ];

  return (
    <IosFrame toast={toast}>
      {!user ? (
        <AuthScreens
          t={t}
          lang={lang}
          setLang={setLang}
          onLoginSuccess={(u) => {
            setUser(u);
            setActiveTab('home');
          }}
          showToast={showToast}
        />
      ) : user.role === 'volunteer' ? (
        <VolunteerDashboard
          user={user}
          onLogout={() => setUser(null)}
          showToast={showToast}
        />
      ) : (
        <>
          {activeTab === 'home' && (
            <HomeScreen
              t={t}
              lang={lang}
              setLang={setLang}
              showToast={showToast}
              showAlerts={showAlerts}
              setShowAlerts={setShowAlerts}
            />
          )}
          {activeTab === 'report' && (
            <ReportScreen
              t={t}
              lang={lang}
              reports={reports}
              onAddReport={handleAddReport}
              showToast={showToast}
            />
          )}
          {activeTab === 'jobs' && (
            <JobsScreen
              t={t}
              savedJobs={savedJobs}
              toggleSaveJob={toggleSaveJob}
              showToast={showToast}
            />
          )}
          {activeTab === 'account' && (
            <AccountScreen
              t={t}
              lang={lang}
              setLang={setLang}
              user={user}
              reportsCount={reports.length}
              savedJobsCount={savedJobs.length}
              onLogout={() => setUser(null)}
              showToast={showToast}
              goToReports={() => setActiveTab('report')}
              goToJobs={() => setActiveTab('jobs')}
            />
          )}

          {/* iOS Bottom Tab Bar */}
          <div className="absolute bottom-0 inset-x-0 ios-glass border-t border-slate-200/80 px-2 pt-2 pb-6 flex items-center justify-around z-30">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition ${
                    active ? 'text-[#1D4ED8]' : 'text-slate-400'
                  }`}
                >
                  <Icon className="w-5 h-5" strokeWidth={active ? 2.4 : 1.8} />
                  <span className="text-[10px] font-semibold">{item.label}</span>
                </button>
              );
            })}
          </div>
        </>
      )}
    </IosFrame>
  );
}
