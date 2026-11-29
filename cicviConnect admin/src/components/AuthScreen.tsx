import React, { useState } from 'react';
import {
  ShieldCheck,
  Building2,
  Lock,
  Mail,
  Phone,
  MapPin,
  Camera,
  ChevronLeft,
  CheckCircle2,
  KeyRound,
  Eye,
  EyeOff,
} from 'lucide-react';
import type { Role, VolunteerAccount, Department } from '../types';
import { SUKABUMI_AREAS } from '../data/mockData';

interface AuthScreenProps {
  lang: 'en' | 'id';
  onToggleLang: (lang: 'en' | 'id') => void;
  onLogin: (role: Role, userId: string, displayName: string, extra?: { region?: string; kecamatan?: string; departmentId?: string; firstLogin?: boolean }) => void;
  onRegisterDepartment: (dept: Department) => void;
}

const DEPARTMENT_OPTIONS = [
  'Electricity',
  'Drinking Water',
  'Environment',
  'Waste Management',
  'Public Health',
  'Education',
  'Roads and Construction',
  'Transportation',
  'Public Order',
  'Fire and Rescue',
  'Social Welfare',
  'Civil Registration',
  'Communication & Information',
  'Agriculture',
  'Employment and Labour',
  'Disaster Management',
  'Environmental Protection',
  'Marine and Fisheries',
  'Port and Maritime Transport',
  'National Marine Authority',
  'Ministry of Environment',
];

export const AuthScreen: React.FC<AuthScreenProps> = ({
  lang,
  onToggleLang,
  onLogin,
  onRegisterDepartment,
}) => {
  const [role, setRole] = useState<Role>('department');
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot' | '2fa'>('login');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Login fields
  const [identifier, setIdentifier] = useState('pupr@sukabumikota.go.id');
  const [password, setPassword] = useState('dept2026');
  const [showPassword, setShowPassword] = useState(false);
  const [twoFaCode, setTwoFaCode] = useState('');

  // Volunteer Sign-Up fields
  const [vName, setVName] = useState('');
  const [vKtp, setVKtp] = useState('');
  const [vPhone, setVPhone] = useState('');
  const [vEmail, setVEmail] = useState('');
  const [vAddress, setVAddress] = useState('');
  const [vRegion, setVRegion] = useState<'Sukabumi City' | 'Sukabumi Regency'>('Sukabumi City');
  const [vKecamatan, setVKecamatan] = useState('Cikole');
  const [vKelurahan, setVKelurahan] = useState('Kebonjati');
  const [vVerified, setVVerified] = useState(false);

  // Department Registration fields
  const [dName, setDName] = useState('');
  const [dType, setDType] = useState('Electricity');
  const [dAddress, setDAddress] = useState('');
  const [dGps, setDGps] = useState('-6.9218, 106.9267');
  const [dOpName, setDOpName] = useState('');
  const [dOpPhone, setDOpPhone] = useState('');
  const [dEmail, setDEmail] = useState('');
  const [dCoverage, setDCoverage] = useState('All of Sukabumi City');

  const handleRoleSwitch = (newRole: Role) => {
    setRole(newRole);
    setMode('login');
    setError('');
    setSuccessMsg('');
    if (newRole === 'department') {
      setIdentifier('pupr@sukabumikota.go.id');
      setPassword('dept2026');
    } else {
      setIdentifier('USAM');
      setPassword('ti25i');
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (role === 'superadmin') {
      if (identifier.trim() === 'USAM' && password === 'ti25i') {
        onLogin('superadmin', 'USAM', 'Super Admin (USAM)', { firstLogin: true });
      } else {
        setError('Invalid Super Admin credentials. Demo: USAM / ti25i');
      }
      return;
    }
    if (role === 'department') {
      if (!identifier.trim() || !password.trim()) {
        setError('Enter your official email or Department ID and password.');
        return;
      }
      setMode('2fa');
      return;
    }
  };

  const handle2FASubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (twoFaCode.length < 4) {
      setError('Enter the 6-digit verification code (e.g. 123456).');
      return;
    }
    onLogin('department', 'DEPT-PUPR', 'Dinas PUPR', { departmentId: 'DEPT-PUPR' });
  };

  const handleVolunteerSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vName || !vKtp || !vPhone || !vEmail || !vAddress) {
      setError('Please complete all required fields.');
      return;
    }
    const newVol: VolunteerAccount = {
      id: `VOL-PENDING-${Math.floor(10 + Math.random() * 89)}`,
      fullName: vName,
      ktpNumber: vKtp,
      phone: vPhone,
      email: vEmail,
      homeAddress: vAddress,
      region: vRegion,
      kecamatan: vKecamatan,
      kelurahan: vKelurahan,
      status: 'Pending',
      reportsReviewed: 0,
      joinedAt: '2026-11-29',
    };
    void newVol;
    setSuccessMsg('Volunteer application submitted! Pending Super Admin approval. Your Volunteer ID will be assigned once approved.');
    setMode('login');
  };

  const handleDeptSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dName || !dAddress || !dOpName || !dEmail) {
      setError('Please complete all required office & operator details.');
      return;
    }
    const newDept: Department = {
      id: `DEPT-NEW-${Math.floor(10 + Math.random() * 89)}`,
      name: dName,
      indonesianName: dName,
      categoryGroup: 'Government',
      responsibility: dType,
      type: dType,
      coverage: dCoverage,
      kecamatanCovered: ['Cikole'],
      issueCategories: [dType],
      officeAddress: dAddress,
      gps: dGps,
      operatorName: dOpName,
      operatorPhone: dOpPhone,
      officialEmail: dEmail,
      status: 'Pending',
      pendingCount: 0,
      inProgressCount: 0,
      resolvedCount: 0,
      overdueCount: 0,
    };
    onRegisterDepartment(newDept);
    setSuccessMsg('Department registration submitted! Account remains Pending until approved by Super Admin.');
    setMode('login');
  };

  const kecamatanList = Object.keys(SUKABUMI_AREAS[vRegion]);
  const kelurahanList = SUKABUMI_AREAS[vRegion][vKecamatan] || [];
  const isId = lang === 'id';

  return (
    <div className="flex-1 flex flex-col px-5 pt-4 pb-8 bg-[#F8FAFC]">
      {/* Language Switcher (EN / ID) */}
      <div className="flex justify-end mb-2">
        <div className="inline-flex bg-slate-200/80 p-0.5 rounded-lg text-[11px] font-semibold">
          <button
            type="button"
            onClick={() => onToggleLang('en')}
            className={`px-2.5 py-1 rounded-md transition ${
              lang === 'en' ? 'bg-white text-[#1D4ED8] shadow-xs' : 'text-slate-600'
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => onToggleLang('id')}
            className={`px-2.5 py-1 rounded-md transition ${
              lang === 'id' ? 'bg-white text-[#1D4ED8] shadow-xs' : 'text-slate-600'
            }`}
          >
            Bahasa ID
          </button>
        </div>
      </div>

      {/* Logo & Brand Header */}
      <div className="flex flex-col items-center text-center mb-5">
        <div className="w-16 h-16 rounded-2xl bg-white shadow-sm border border-slate-200/80 p-1.5 mb-2.5 flex items-center justify-center">
          <img src="/logo.jpg" alt="CivicConnect Logo" className="w-full h-full object-contain rounded-xl" />
        </div>
        <h1 className="text-[22px] font-bold tracking-tight text-[#0F172A]">
          Civic<span className="text-[#1D4ED8]">Connect</span> Admin
        </h1>
        <p className="text-[12px] font-medium text-slate-500 tracking-wide uppercase mt-0.5">
          {isId ? 'Jelas • Terhubung • Berbasis Komunitas' : 'Clear • Connected • Community-Led'}
        </p>
      </div>

      {/* iOS Segmented Control for Role */}
      <div className="bg-slate-200/80 p-1 rounded-xl flex mb-5">
        {(
          [
            { id: 'department', label: isId ? 'Departemen' : 'Department', icon: Building2 },
            { id: 'superadmin', label: 'Super Admin', icon: ShieldCheck },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          const active = role === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleRoleSwitch(item.id)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-[12px] font-semibold transition-all ${
                active
                  ? 'bg-white text-[#1D4ED8] shadow-sm'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {item.label}
            </button>
          );
        })}
      </div>

      {error && (
        <div className="mb-4 px-3.5 py-2.5 rounded-xl bg-[#DC2626]/10 border border-[#DC2626]/20 text-[#DC2626] text-[12px] font-medium">
          {error}
        </div>
      )}

      {successMsg && (
        <div className="mb-4 px-3.5 py-2.5 rounded-xl bg-[#10B981]/10 border border-[#10B981]/25 text-[#10B981] text-[12px] font-medium flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* 2FA Screen for Department Admin */}
      {mode === '2fa' && (
        <form onSubmit={handle2FASubmit} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200/70 space-y-4">
          <button
            type="button"
            onClick={() => setMode('login')}
            className="flex items-center gap-1 text-[13px] font-medium text-[#1D4ED8]"
          >
            <ChevronLeft className="w-4 h-4" /> Back
          </button>
          <div>
            <h2 className="text-[17px] font-bold text-[#0F172A]">Two-Step Verification</h2>
            <p className="text-[12px] text-slate-500 mt-1">
              Enter the 6-digit security code sent to your official department email.
            </p>
          </div>
          <div className="relative">
            <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              maxLength={6}
              value={twoFaCode}
              onChange={(e) => setTwoFaCode(e.target.value)}
              placeholder="6-digit code (e.g. 123456)"
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#F8FAFC] border border-slate-200 text-[15px] tracking-widest font-semibold text-[#0F172A] focus:outline-none focus:border-[#1D4ED8]"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-[#1D4ED8] text-white font-semibold text-[15px] shadow-sm active:scale-[0.99] transition"
          >
            Verify & Sign In
          </button>
        </form>
      )}

      {/* Forgot Password */}
      {mode === 'forgot' && (
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200/70 space-y-4">
          <button
            type="button"
            onClick={() => setMode('login')}
            className="flex items-center gap-1 text-[13px] font-medium text-[#1D4ED8]"
          >
            <ChevronLeft className="w-4 h-4" /> Back to Login
          </button>
          <h2 className="text-[17px] font-bold text-[#0F172A]">Reset Password</h2>
          <p className="text-[12px] text-slate-500">
            Enter your registered email or ID. We will send a secure reset link.
          </p>
          <input
            type="email"
            placeholder="Registered email or ID"
            className="w-full px-3.5 py-3 rounded-xl bg-[#F8FAFC] border border-slate-200 text-[14px]"
          />
          <button
            type="button"
            onClick={() => {
              setSuccessMsg('Password reset instructions sent to your registered contact.');
              setMode('login');
            }}
            className="w-full py-3 rounded-xl bg-[#1D4ED8] text-white font-semibold text-[14px]"
          >
            Send Reset Link
          </button>
        </div>
      )}

      {/* Login Form */}
      {mode === 'login' && (
        <form onSubmit={handleLoginSubmit} className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/70 shadow-sm divide-y divide-slate-100 overflow-hidden">
            <div className="flex items-center px-3.5 py-3 gap-3">
              <Mail className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder={
                  role === 'department'
                    ? isId
                      ? 'Email Resmi Departemen atau ID'
                      : 'Official Dept Email or Dept ID'
                    : isId
                    ? 'Username Super Admin (USAM)'
                    : 'Super Admin Username (USAM)'
                }
                className="w-full text-[14px] text-[#0F172A] bg-transparent focus:outline-none"
              />
            </div>
            <div className="flex items-center px-3.5 py-3 gap-3">
              <Lock className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={isId ? 'Kata Sandi' : 'Password'}
                className="w-full text-[14px] text-[#0F172A] bg-transparent focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="text-slate-400 hover:text-[#1D4ED8] shrink-0"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {role !== 'superadmin' && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setMode('forgot')}
                className="text-[12px] font-semibold text-[#1D4ED8]"
              >
                {isId ? 'Lupa Kata Sandi?' : 'Forgot Password?'}
              </button>
            </div>
          )}

          {role === 'superadmin' && (
            <div className="px-3.5 py-2.5 rounded-xl bg-[#38BDF8]/15 border border-[#38BDF8]/30 text-[12px] text-[#0F172A]">
              <span className="font-semibold">{isId ? 'Akun Demo:' : 'Demo Credentials:'}</span> Username{' '}
              <code className="font-mono font-bold text-[#1D4ED8]">USAM</code> • {isId ? 'Kata Sandi' : 'Password'}{' '}
              <code className="font-mono font-bold text-[#1D4ED8]">ti25i</code>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-[#1D4ED8] text-white font-semibold text-[15px] shadow-sm active:scale-[0.99] transition"
          >
            {isId
              ? `Masuk sebagai ${role === 'department' ? 'Admin Departemen' : 'Super Admin'}`
              : `Sign In as ${role === 'department' ? 'Department Admin' : 'Super Admin'}`}
          </button>

          {role !== 'superadmin' && (
            <div className="text-center pt-2">
              <p className="text-[13px] text-slate-500">
                {isId ? 'Mendaftarkan unit pemerintah?' : 'Registering a government unit?'}{' '}
                <button
                  type="button"
                  onClick={() => {
                    setError('');
                    setSuccessMsg('');
                    setMode('signup');
                  }}
                  className="font-semibold text-[#1D4ED8]"
                >
                  {isId ? 'Daftar Departemen' : 'Register Department'}
                </button>
              </p>
            </div>
          )}
        </form>
      )}

      {/* Volunteer Sign-Up (moved to mobile app) */}
      {false && (
        <form onSubmit={handleVolunteerSignup} className="space-y-3">
          <button
            type="button"
            onClick={() => setMode('login')}
            className="flex items-center gap-1 text-[13px] font-semibold text-[#1D4ED8]"
          >
            <ChevronLeft className="w-4 h-4" /> Back to Login
          </button>
          <div className="bg-white rounded-2xl p-4 border border-slate-200/70 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-[16px] font-bold text-[#0F172A]">Volunteer Sign-Up</h2>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                <EyeOff className="w-3 h-3" /> KTP & Address Private
              </span>
            </div>

            <input
              type="text"
              placeholder="Full Name"
              value={vName}
              onChange={(e) => setVName(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-[13px]"
            />
            <input
              type="text"
              placeholder="KTP Number (16 digits - kept private)"
              value={vKtp}
              onChange={(e) => setVKtp(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-[13px]"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="tel"
                placeholder="Phone (+62...)"
                value={vPhone}
                onChange={(e) => setVPhone(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-[13px]"
              />
              <input
                type="email"
                placeholder="Email Address"
                value={vEmail}
                onChange={(e) => setVEmail(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-[13px]"
              />
            </div>
            <input
              type="text"
              placeholder="Home Address (kept private)"
              value={vAddress}
              onChange={(e) => setVAddress(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-[13px]"
            />

            <div className="pt-1">
              <label className="text-[11px] font-semibold text-slate-500 uppercase">Assigned Area</label>
              <div className="grid grid-cols-3 gap-2 mt-1">
                <select
                  value={vRegion}
                  onChange={(e) => {
                    const r = e.target.value as 'Sukabumi City' | 'Sukabumi Regency';
                    setVRegion(r);
                    const firstKec = Object.keys(SUKABUMI_AREAS[r])[0];
                    setVKecamatan(firstKec);
                    setVKelurahan(SUKABUMI_AREAS[r][firstKec][0]);
                  }}
                  className="px-2 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200 text-[12px]"
                >
                  <option value="Sukabumi City">Sukabumi City</option>
                  <option value="Sukabumi Regency">Sukabumi Regency</option>
                </select>
                <select
                  value={vKecamatan}
                  onChange={(e) => {
                    setVKecamatan(e.target.value);
                    setVKelurahan(SUKABUMI_AREAS[vRegion][e.target.value][0]);
                  }}
                  className="px-2 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200 text-[12px]"
                >
                  {kecamatanList.map((k) => (
                    <option key={k} value={k}>{k}</option>
                  ))}
                </select>
                <select
                  value={vKelurahan}
                  onChange={(e) => setVKelurahan(e.target.value)}
                  className="px-2 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200 text-[12px]"
                >
                  {kelurahanList.map((kel) => (
                    <option key={kel} value={kel}>{kel}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 text-slate-700 text-[12px] font-medium"
              >
                <Camera className="w-3.5 h-3.5" /> Upload Profile Photo
              </button>
              <button
                type="button"
                onClick={() => setVVerified(true)}
                className={`flex items-center gap-1 px-3 py-2 rounded-xl text-[12px] font-semibold ${
                  vVerified
                    ? 'bg-[#10B981]/15 text-[#10B981]'
                    : 'bg-[#38BDF8]/15 text-[#1D4ED8]'
                }`}
              >
                <Phone className="w-3.5 h-3.5" />
                {vVerified ? 'Phone/Email Verified' : 'Verify Phone/Email'}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-[#1D4ED8] text-white font-semibold text-[14px]"
          >
            Submit for Super Admin Approval
          </button>
        </form>
      )}

      {/* Department Registration */}
      {mode === 'signup' && role === 'department' && (
        <form onSubmit={handleDeptSignup} className="space-y-3">
          <button
            type="button"
            onClick={() => setMode('login')}
            className="flex items-center gap-1 text-[13px] font-semibold text-[#1D4ED8]"
          >
            <ChevronLeft className="w-4 h-4" /> Back to Login
          </button>
          <div className="bg-white rounded-2xl p-4 border border-slate-200/70 shadow-sm space-y-2.5">
            <h2 className="text-[16px] font-bold text-[#0F172A]">
              {lang === 'id' ? 'Pendaftaran Departemen' : 'Department Registration'}
            </h2>
            <p className="text-[11px] text-slate-500">
              {lang === 'id'
                ? 'Akun berstatus Menunggu hingga disetujui Super Admin.'
                : 'Account remains Pending until Super Admin approval.'}
            </p>
            <input
              type="text"
              placeholder={lang === 'id' ? 'Nama Instansi / Unit Resmi' : 'Official Agency / Unit Name'}
              value={dName}
              onChange={(e) => setDName(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200 text-[13px]"
            />
            <select
              value={dType}
              onChange={(e) => setDType(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200 text-[13px]"
            >
              {DEPARTMENT_OPTIONS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Full Office Address"
              value={dAddress}
              onChange={(e) => setDAddress(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200 text-[13px]"
            />
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#1D4ED8] shrink-0" />
              <input
                type="text"
                placeholder="GPS Coordinates"
                value={dGps}
                onChange={(e) => setDGps(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200 text-[12px]"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="Operator Name"
                value={dOpName}
                onChange={(e) => setDOpName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200 text-[13px]"
              />
              <input
                type="tel"
                placeholder="Operator Phone"
                value={dOpPhone}
                onChange={(e) => setDOpPhone(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200 text-[13px]"
              />
            </div>
            <input
              type="email"
              placeholder="Official Department Email"
              value={dEmail}
              onChange={(e) => setDEmail(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200 text-[13px]"
            />
            <select
              value={dCoverage}
              onChange={(e) => setDCoverage(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200 text-[13px]"
            >
              <option>All of Sukabumi City</option>
              <option>All of Sukabumi Regency</option>
              <option>Selected Districts</option>
            </select>
          </div>
          <button
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-[#1D4ED8] text-white font-semibold text-[14px]"
          >
            Register Department
          </button>
        </form>
      )}
    </div>
  );
};
