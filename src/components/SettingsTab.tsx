import React, { useState } from 'react';
import { User, Theme } from '../types';
import { Save, Smartphone } from 'lucide-react';
import { PageHeader } from './PageHeader';

interface SettingsTabProps {
  currentUser: User;
  theme: Theme;
  onBack: () => void;
  onSave: (data: { name: string; phone: string; email: string }) => void;
  onChangePassword: (oldPw: string, newPw: string) => void;
  onInstallPwa: () => void;
}

export const SettingsTab: React.FC<SettingsTabProps> = ({ currentUser, theme, onBack, onSave, onChangePassword, onInstallPwa }) => {
  const isDark = theme === 'dark';
  const [name, setName] = useState(currentUser.name);
  const [phone, setPhone] = useState(currentUser.phone);
  const [email, setEmail] = useState(currentUser.email);
  const [oldPw, setOldPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [saved, setSaved] = useState(false);

  const inputCls = `w-full p-2.5 text-xs rounded-xl focus:outline-none focus:ring-2 font-medium border ${
    isDark ? 'bg-slate-950 border-blue-800 focus:ring-emerald-400 text-white' : 'bg-slate-50 border-slate-200 focus:ring-emerald-500 text-slate-900'
  }`;
  const labelCls = `block text-[11px] font-bold uppercase mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`;

  return (
    <div className={`rounded-2xl shadow-2xl border p-4 max-w-md mx-auto mb-20 animate-fade-in space-y-5 transition-colors ${
      isDark ? 'bg-slate-900 border-blue-900/60 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
    }`}>
      <PageHeader title="Settings" subtitle="Update your profile details" theme={theme} onBack={onBack} />

      {/* Edit Profile */}
      <form onSubmit={(e) => { e.preventDefault(); onSave({ name, phone, email }); setSaved(true); setTimeout(() => setSaved(false), 2000); }} className="space-y-3">
        <div>
          <label className={labelCls}>Full Name</label>
          <input type="text" value={name} onChange={e => setName(e.target.value)} className={inputCls} required />
        </div>
        <div>
          <label className={labelCls}>Phone Number</label>
          <input type="text" value={phone} onChange={e => setPhone(e.target.value)} className={inputCls} required />
        </div>
        <div>
          <label className={labelCls}>Email Address</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} className={inputCls} required />
        </div>
        <button type="submit" className={`w-full py-2 rounded-xl text-xs font-bold shadow flex items-center justify-center gap-1 border ${
          saved ? (isDark ? 'bg-emerald-800 text-emerald-300 border-emerald-700' : 'bg-emerald-100 text-emerald-800 border-emerald-200')
          : (isDark ? 'bg-emerald-600 hover:bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600')
        }`}>
          <Save size={14} /> {saved ? 'Saved ✓' : 'Save Changes'}
        </button>
      </form>

      {/* Change Password */}
      <form onSubmit={(e) => { e.preventDefault(); if (newPw.length < 6) { alert('Min 6 chars'); return; } onChangePassword(oldPw, newPw); setOldPw(''); setNewPw(''); alert('Password updated!'); }} className="space-y-3">
        <h3 className={`text-xs font-bold uppercase ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Change Password</h3>
        <div>
          <label className={labelCls}>Current Password</label>
          <input type="password" value={oldPw} onChange={e => setOldPw(e.target.value)} placeholder="••••••••" className={inputCls} required />
        </div>
        <div>
          <label className={labelCls}>New Password</label>
          <input type="password" value={newPw} onChange={e => setNewPw(e.target.value)} placeholder="Min 6 characters" className={inputCls} required />
        </div>
        <button type="submit" className={`w-full py-2 rounded-xl text-xs font-bold shadow border ${
          isDark ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 border-amber-400' : 'bg-amber-500 hover:bg-amber-600 text-white border-amber-500'
        }`}>
          Update Password
        </button>
      </form>

      {/* Install App Button */}
      <button onClick={onInstallPwa} className={`w-full py-2.5 rounded-xl text-xs font-bold shadow flex items-center justify-center gap-1.5 border ${
        isDark ? 'bg-blue-900 hover:bg-blue-800 text-emerald-400 border-blue-700' : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-200'
      }`}>
        <Smartphone size={14} /> Install App to Home Screen (PWA)
      </button>
    </div>
  );
};
