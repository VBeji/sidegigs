import React, { useState } from 'react';
import { User, Theme } from '../types';
import { Wallet, ShieldCheck, Star, Gift, Briefcase, Settings, Copy, ChevronRight, RefreshCw, PlusCircle, CreditCard, Smartphone } from 'lucide-react';

interface ProfileTabProps {
  currentUser: User;
  theme: Theme;
  showBalance: boolean;
  onGoTo: (tab: string) => void;
  onRefresh?: () => Promise<void>;
  onDeposit: () => void;
  onWithdraw: () => void;
}

export const ProfileTab: React.FC<ProfileTabProps> = ({ currentUser, theme, showBalance, onGoTo, onRefresh, onDeposit, onWithdraw }) => {
  const isDark = theme === 'dark';
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = async () => {
    if (!onRefresh) return;
    setRefreshing(true);
    try { await onRefresh(); } catch {}
    setTimeout(() => setRefreshing(false), 500);
  };

  const menuItems = [
    { id: 'myjobs', label: 'My Jobs', desc: 'Active & past tasks', icon: Briefcase, color: 'text-blue-500' },
    { id: 'wallet', label: 'Wallet & Transactions', desc: 'History & virtual account', icon: Wallet, color: 'text-emerald-500' },
    { id: 'kyc', label: 'NIN / BVN Verification', desc: currentUser.ninVerified ? 'Verified ✓' : 'Not verified', icon: ShieldCheck, color: 'text-amber-500' },
    { id: 'settings', label: 'Settings', desc: 'Edit profile, change password', icon: Settings, color: 'text-slate-400' },
    { id: 'contact', label: 'Help & Support', desc: 'Contact us, FAQs', icon: Smartphone, color: 'text-purple-500' },
  ];

  return (
    <div className={`rounded-2xl shadow-2xl border p-4 max-w-md mx-auto mb-20 animate-fade-in space-y-4 transition-colors ${
      isDark ? 'bg-slate-900 border-blue-900/60 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
    }`}>
      {/* Profile Header */}
      <div className="flex items-center gap-3">
        <img src={currentUser.avatar} alt={currentUser.name} className="w-12 h-12 rounded-full object-cover border-2 border-emerald-500 shadow-lg" />
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h2 className={`font-black text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>{currentUser.name}</h2>
            {onRefresh && (
              <button onClick={handleRefresh} disabled={refreshing}
                className={`p-1 rounded-lg border transition-all ${refreshing ? 'animate-spin' : ''} ${
                  isDark ? 'bg-blue-950 border-blue-800 text-emerald-400' : 'bg-slate-100 border-slate-200 text-emerald-700'
                }`} title="Refresh">
                <RefreshCw size={12} />
              </button>
            )}
          </div>
          <p className={`text-[10px] capitalize ${isDark ? 'text-amber-300' : 'text-slate-500'}`}>{currentUser.role} • {currentUser.location}</p>
          <div className="flex items-center gap-2 mt-0.5">
            <div className="flex items-center gap-0.5">
              <Star size={10} className="text-amber-400 fill-amber-400" />
              <span className={`text-[10px] font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{currentUser.rating.toFixed(1)}</span>
            </div>
            <span className={`text-[9px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>• {currentUser.completedJobs} jobs</span>
            {currentUser.ninVerified && (
              <span className={`text-[9px] px-1 py-0.5 rounded font-bold border ${isDark ? 'bg-emerald-950 text-emerald-400 border-emerald-800' : 'bg-emerald-100 text-emerald-800 border-emerald-200'}`}>✓</span>
            )}
          </div>
        </div>
      </div>

      {/* Wallet Balance + Deposit/Withdraw */}
      <div className={`p-3 rounded-xl border ${isDark ? 'bg-blue-950/60 border-blue-800' : 'bg-emerald-50 border-emerald-200'}`}>
        <div className="flex items-center justify-between mb-2">
          <div>
            <p className={`text-[9px] font-bold uppercase ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Wallet Balance</p>
            <p className={`text-lg font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {showBalance ? `₦${currentUser.walletBalance.toLocaleString()}` : '₦••••••'}
            </p>
          </div>
          <div className={`text-right`}>
            <p className={`text-[9px] font-bold uppercase ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Escrow</p>
            <p className={`text-xs font-bold ${isDark ? 'text-amber-400' : 'text-amber-700'}`}>
              {showBalance ? `₦${currentUser.escrowLocked.toLocaleString()}` : '₦•••'}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button onClick={onDeposit} className={`py-2 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 border ${
            isDark ? 'bg-amber-500 text-slate-950 border-amber-400' : 'bg-amber-500 text-white border-amber-500'
          }`}>
            <PlusCircle size={13} /> Deposit
          </button>
          <button onClick={onWithdraw} className={`py-2 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 border ${
            isDark ? 'bg-emerald-600 text-slate-950 border-emerald-400' : 'bg-emerald-600 text-white border-emerald-600'
          }`}>
            <CreditCard size={13} /> Withdraw
          </button>
        </div>
      </div>

      {/* Referral Card */}
      {currentUser.referralCode && (
        <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-950 border-blue-800' : 'bg-amber-50 border-amber-200'}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Gift size={14} className={isDark ? 'text-amber-400' : 'text-amber-600'} />
              <div>
                <p className={`text-[9px] font-bold uppercase ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Referral Code</p>
                <p className={`text-xs font-black tracking-wider ${isDark ? 'text-amber-400' : 'text-amber-800'}`}>{currentUser.referralCode}</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <span className={`text-[10px] font-bold ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`}>₦{(currentUser.referralEarnings || 0).toLocaleString()}</span>
              <button onClick={() => { navigator.clipboard?.writeText(currentUser.referralCode || ''); alert('Copied!'); }}
                className={`p-1 rounded border ${isDark ? 'bg-blue-950 border-blue-800 text-slate-300' : 'bg-white border-slate-200 text-slate-500'}`}>
                <Copy size={11} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Menu Items */}
      <div className="space-y-1">
        {menuItems.map(item => (
          <button key={item.id} onClick={() => onGoTo(item.id)}
            className={`w-full flex items-center justify-between p-2.5 rounded-xl border transition-all text-left ${
              isDark ? 'bg-blue-950/40 border-blue-800/60 hover:border-emerald-500/50' : 'bg-slate-50 border-slate-200 hover:border-emerald-400'
            }`}>
            <div className="flex items-center gap-2">
              <item.icon size={16} className={item.color} />
              <div>
                <p className={`text-[11px] font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{item.label}</p>
                <p className={`text-[9px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{item.desc}</p>
              </div>
            </div>
            <ChevronRight size={14} className={isDark ? 'text-slate-600' : 'text-slate-400'} />
          </button>
        ))}
      </div>
    </div>
  );
};
