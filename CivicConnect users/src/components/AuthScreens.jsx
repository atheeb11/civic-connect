import React, { useState } from 'react';
import { Eye, EyeOff, Lock, User, Phone, CreditCard, CheckCircle2, ShieldCheck, ArrowLeft } from 'lucide-react';
import { sukabumiLocations } from '../data/mockData';

export default function AuthScreens({ t, lang, setLang, onLoginSuccess, showToast }) {
  const [role, setRole] = useState('user'); // 'user' | 'volunteer'
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [showPass, setShowPass] = useState(false);
  const [showRegPass, setShowRegPass] = useState(false);
  const [showRegConfirm, setShowRegConfirm] = useState(false);
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');

  // Login state
  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');

  // Register state
  const [regUser, setRegUser] = useState('');
  const [regKtp, setRegKtp] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPass, setRegPass] = useState('');
  const [regConfirm, setRegConfirm] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [otpVerified, setOtpVerified] = useState(false);

  // Cascading Location
  const [jurisdiction, setJurisdiction] = useState('Kota Sukabumi');
  const districts = Object.keys(sukabumiLocations[jurisdiction]);
  const [district, setDistrict] = useState(districts[0]);
  const wards = sukabumiLocations[jurisdiction][district] || [];
  const [ward, setWard] = useState(wards[0]);
  const [rw, setRw] = useState('01');
  const [rt, setRt] = useState('02');

  const handleJurisdictionChange = (val) => {
    setJurisdiction(val);
    const newDistricts = Object.keys(sukabumiLocations[val]);
    setDistrict(newDistricts[0]);
    setWard(sukabumiLocations[val][newDistricts[0]][0]);
  };

  const handleDistrictChange = (val) => {
    setDistrict(val);
    setWard(sukabumiLocations[jurisdiction][val][0]);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (role === 'volunteer') {
      onLoginSuccess({
        role: 'volunteer',
        volunteerId: loginUser || 'VOL-SKB-014',
        username: 'Ahmad Fauzi',
        region: 'Sukabumi City',
        kecamatan: 'Cikole',
      });
      return;
    }
    onLoginSuccess({
      role: 'user',
      username: loginUser || 'budi_sukabumi',
      ktp: '3272011508950004',
      phone: '+62 812-9876-5432',
      jurisdiction: 'Kota Sukabumi',
      district: 'Cikole',
      ward: 'Gunungparang',
      rw: '03',
      rt: '05',
      address: 'Jl. Bhayangkara No. 18, Kel. Gunungparang',
    });
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (regPass !== regConfirm) {
      showToast(lang === 'id' ? 'Kata sandi tidak cocok!' : 'Passwords do not match!');
      return;
    }
    onLoginSuccess({
      role,
      volunteerId: role === 'volunteer' ? `VOL-SKB-${Math.floor(100 + Math.random() * 899)}` : undefined,
      username: regUser || (role === 'volunteer' ? 'Relawan Baru' : 'warga_sukabumi'),
      region: jurisdiction === 'Kota Sukabumi' ? 'Sukabumi City' : 'Sukabumi Regency',
      kecamatan: district,
      ktp: regKtp || '3272010000000001',
      phone: regPhone || '+62 812-0000-0000',
      jurisdiction,
      district,
      ward,
      rw,
      rt,
      address: `RT ${rt} / RW ${rw}, ${ward}, ${district}`,
    });
  };

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar bg-[#F8FAFC] px-5 pb-8">
      {/* Top Language Toggle */}
      <div className="flex justify-end pt-2 pb-1">
        <div className="inline-flex bg-slate-200/80 p-0.5 rounded-full text-xs font-semibold">
          <button
            onClick={() => setLang('en')}
            className={`px-2.5 py-1 rounded-full transition ${lang === 'en' ? 'bg-white text-[#1D4ED8] shadow-sm' : 'text-slate-600'}`}
          >
            EN
          </button>
          <button
            onClick={() => setLang('id')}
            className={`px-2.5 py-1 rounded-full transition ${lang === 'id' ? 'bg-white text-[#1D4ED8] shadow-sm' : 'text-slate-600'}`}
          >
            ID
          </button>
        </div>
      </div>

      {/* Role Selector: User | Volunteer */}
      <div className="bg-slate-200/80 p-1 rounded-xl flex mb-3 mt-1">
        <button
          type="button"
          onClick={() => setRole('user')}
          className={`flex-1 py-2 rounded-lg text-xs font-semibold transition ${
            role === 'user' ? 'bg-white text-[#1D4ED8] shadow-sm' : 'text-slate-600'
          }`}
        >
          {lang === 'id' ? 'Warga (User)' : 'User (Citizen)'}
        </button>
        <button
          type="button"
          onClick={() => setRole('volunteer')}
          className={`flex-1 py-2 rounded-lg text-xs font-semibold transition ${
            role === 'volunteer' ? 'bg-white text-[#1D4ED8] shadow-sm' : 'text-slate-600'
          }`}
        >
          {lang === 'id' ? 'Relawan (Volunteer)' : 'Volunteer'}
        </button>
      </div>

      {/* Brand Header */}
      <div className="text-center mt-2 mb-6">
        <img
          src="/logo.jpg"
          alt="CivicConnect Logo"
          className="w-20 h-20 object-contain mx-auto rounded-2xl bg-white p-1.5 shadow-md border border-slate-100 mb-2.5"
        />
        <h1 className="text-2xl font-extrabold tracking-tight">
          <span className="text-[#1D4ED8]">CIVIC</span>
          <span className="text-[#38BDF8]">CONNECT</span>
        </h1>
        <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase mt-0.5">
          {t.tagline}
        </p>
      </div>

      {mode === 'login' ? (
        <form onSubmit={handleLoginSubmit} className="space-y-4">
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 space-y-3.5">
            <div>
              <h2 className="text-lg font-bold text-[#0F172A]">{t.welcomeBack}</h2>
              <p className="text-xs text-slate-500">{t.loginSubtitle}</p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">{t.username}</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={loginUser}
                  onChange={(e) => setLoginUser(e.target.value)}
                  placeholder="budi_sukabumi"
                  className="w-full pl-9 pr-3 py-2.5 bg-[#F8FAFC] border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#1D4ED8]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">{t.password}</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type={showPass ? 'text' : 'password'}
                  value={loginPass}
                  onChange={(e) => setLoginPass(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-10 py-2.5 bg-[#F8FAFC] border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#1D4ED8]"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setShowForgot(true)}
                className="text-xs font-semibold text-[#1D4ED8]"
              >
                {t.forgotPassword}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-[#1D4ED8] hover:bg-blue-700 active:scale-[0.99] text-white font-semibold rounded-2xl shadow-md shadow-blue-600/20 transition"
          >
            {t.signIn}
          </button>

          <button
            type="button"
            onClick={handleLoginSubmit}
            className="w-full py-3 bg-[#38BDF8]/15 text-[#1D4ED8] font-semibold text-sm rounded-2xl border border-[#38BDF8]/30 active:scale-[0.99] transition"
          >
            {t.quickDemo}
          </button>

          <p className="text-center text-xs text-slate-500 pt-2">
            {t.noAccount}{' '}
            <button
              type="button"
              onClick={() => setMode('register')}
              className="font-bold text-[#1D4ED8]"
            >
              {t.createAccount}
            </button>
          </p>
        </form>
      ) : (
        <form onSubmit={handleRegisterSubmit} className="space-y-4">
          <button
            type="button"
            onClick={() => setMode('login')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8]"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> {t.signIn}
          </button>

          <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 space-y-3">
            <div>
              <h2 className="text-lg font-bold text-[#0F172A]">{t.registerTitle}</h2>
              <p className="text-xs text-slate-500">{t.registerSubtitle}</p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">{t.username}</label>
              <input
                type="text"
                required
                value={regUser}
                onChange={(e) => setRegUser(e.target.value)}
                placeholder="siti_cikole"
                className="w-full px-3 py-2 bg-[#F8FAFC] border border-slate-200 rounded-xl text-sm"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-semibold text-slate-600">{t.ktpNumber}</label>
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#10B981]">
                  <ShieldCheck className="w-3 h-3" /> {t.ktpPrivateNote}
                </span>
              </div>
              <div className="relative">
                <CreditCard className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  required
                  maxLength={16}
                  value={regKtp}
                  onChange={(e) => setRegKtp(e.target.value)}
                  placeholder="327201XXXXXXXXXX"
                  className="w-full pl-9 pr-3 py-2 bg-[#F8FAFC] border border-slate-200 rounded-xl text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">{t.phoneNumber}</label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="tel"
                    required
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    placeholder="+62 812-3456-7890"
                    className="w-full pl-9 pr-3 py-2 bg-[#F8FAFC] border border-slate-200 rounded-xl text-sm"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setOtpSent(true);
                    showToast('OTP: 482910');
                  }}
                  className="px-3 py-2 bg-[#38BDF8]/20 text-[#1D4ED8] text-xs font-bold rounded-xl shrink-0"
                >
                  {t.sendOtp}
                </button>
              </div>
            </div>

            {otpSent && !otpVerified && (
              <div className="p-2.5 bg-blue-50 rounded-xl border border-blue-100 flex items-center gap-2">
                <input
                  type="text"
                  maxLength={6}
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  placeholder={t.enterOtp}
                  className="flex-1 px-2.5 py-1.5 bg-white border border-blue-200 rounded-lg text-xs"
                />
                <button
                  type="button"
                  onClick={() => {
                    setOtpVerified(true);
                    showToast(t.otpVerified);
                  }}
                  className="px-3 py-1.5 bg-[#10B981] text-white text-xs font-bold rounded-lg"
                >
                  Verify
                </button>
              </div>
            )}

            {otpVerified && (
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#10B981]">
                <CheckCircle2 className="w-4 h-4" /> {t.otpVerified}
              </div>
            )}

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">{t.password}</label>
                <div className="relative">
                  <input
                    type={showRegPass ? 'text' : 'password'}
                    required
                    value={regPass}
                    onChange={(e) => setRegPass(e.target.value)}
                    placeholder="••••••"
                    className="w-full pl-3 pr-8 py-2 bg-[#F8FAFC] border border-slate-200 rounded-xl text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowRegPass(!showRegPass)}
                    className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600"
                  >
                    {showRegPass ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">{t.confirmPassword}</label>
                <div className="relative">
                  <input
                    type={showRegConfirm ? 'text' : 'password'}
                    required
                    value={regConfirm}
                    onChange={(e) => setRegConfirm(e.target.value)}
                    placeholder="••••••"
                    className="w-full pl-3 pr-8 py-2 bg-[#F8FAFC] border border-slate-200 rounded-xl text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowRegConfirm(!showRegConfirm)}
                    className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600"
                  >
                    {showRegConfirm ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Cascading Location Dropdowns */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 space-y-2.5">
            <h3 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider">{t.locationSection}</h3>
            <div>
              <label className="block text-[11px] font-semibold text-slate-500 mb-1">{t.jurisdiction}</label>
              <select
                value={jurisdiction}
                onChange={(e) => handleJurisdictionChange(e.target.value)}
                className="w-full px-3 py-2 bg-[#F8FAFC] border border-slate-200 rounded-xl text-xs font-medium"
              >
                <option value="Kota Sukabumi">Kota Sukabumi (Sukabumi City)</option>
                <option value="Kabupaten Sukabumi">Kabupaten Sukabumi (Sukabumi Regency)</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">{t.district}</label>
                <select
                  value={district}
                  onChange={(e) => handleDistrictChange(e.target.value)}
                  className="w-full px-2.5 py-2 bg-[#F8FAFC] border border-slate-200 rounded-xl text-xs font-medium"
                >
                  {districts.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">{t.ward}</label>
                <select
                  value={ward}
                  onChange={(e) => setWard(e.target.value)}
                  className="w-full px-2.5 py-2 bg-[#F8FAFC] border border-slate-200 rounded-xl text-xs font-medium"
                >
                  {wards.map((w) => (
                    <option key={w} value={w}>{w}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">{t.rw}</label>
                <select
                  value={rw}
                  onChange={(e) => setRw(e.target.value)}
                  className="w-full px-2.5 py-2 bg-[#F8FAFC] border border-slate-200 rounded-xl text-xs font-medium"
                >
                  {['01', '02', '03', '04', '05', '06'].map((n) => (
                    <option key={n} value={n}>RW {n}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">{t.rt}</label>
                <select
                  value={rt}
                  onChange={(e) => setRt(e.target.value)}
                  className="w-full px-2.5 py-2 bg-[#F8FAFC] border border-slate-200 rounded-xl text-xs font-medium"
                >
                  {['01', '02', '03', '04', '05', '06', '07', '08'].map((n) => (
                    <option key={n} value={n}>RT {n}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-[#1D4ED8] text-white font-semibold rounded-2xl shadow-md shadow-blue-600/20"
          >
            {t.createAccount}
          </button>
        </form>
      )}

      {/* Forgot Password Modal */}
      {showForgot && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-6">
          <div className="bg-white rounded-3xl p-5 w-full max-w-[330px] shadow-2xl space-y-3">
            <h3 className="text-base font-bold text-[#0F172A]">{t.forgotPassword}</h3>
            <p className="text-xs text-slate-500">
              {lang === 'id'
                ? 'Masukkan nomor telepon atau nama pengguna untuk menerima tautan reset.'
                : 'Enter your registered phone number or username to receive a reset OTP.'}
            </p>
            <input
              type="text"
              value={forgotEmail}
              onChange={(e) => setForgotEmail(e.target.value)}
              placeholder="+62 812-xxxx-xxxx"
              className="w-full px-3 py-2.5 bg-[#F8FAFC] border border-slate-200 rounded-xl text-sm"
            />
            <div className="flex gap-2 pt-1">
              <button
                onClick={() => setShowForgot(false)}
                className="flex-1 py-2.5 bg-slate-100 text-slate-700 text-xs font-semibold rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowForgot(false);
                  showToast(lang === 'id' ? 'OTP reset terkirim!' : 'Reset OTP sent!');
                }}
                className="flex-1 py-2.5 bg-[#1D4ED8] text-white text-xs font-semibold rounded-xl"
              >
                Send OTP
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
