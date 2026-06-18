import React, { useState, useEffect } from 'react';
import { Task, User, Transaction, Theme } from '../types';
import { Shield, Users, Briefcase, DollarSign, AlertTriangle, CheckCircle2, RefreshCw, ToggleLeft, ToggleRight } from 'lucide-react';
import { getAppSettings, toggleSetting } from '../lib/supabase';

interface AdminDashboardProps {
  tasks: Task[];
  users: User[];
  transactions: Transaction[];
  onResolveDispute: (taskId: string, resolution: 'poster' | 'artisan') => void;
  theme: Theme;
  showMockData: boolean;
  onToggleMockData: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ tasks, users, transactions, onResolveDispute, theme, showMockData, onToggleMockData }) => {
  // Admin toggle states — load from DB on mount
  const [referralEnabled, setReferralEnabled] = useState(true);
  const [paymentsEnabled, setPaymentsEnabled] = useState(true);
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [flutterwaveOn, setFlutterwaveOn] = useState(true);
  const [paystackOn, setPaystackOn] = useState(false);
  const [bankTransferOn, setBankTransferOn] = useState(true);

  // Load settings from DB on mount
  useEffect(() => {
    getAppSettings().then(s => {
      if (s.referral_enabled !== undefined) setReferralEnabled(s.referral_enabled === 'true' || s.referral_enabled === true);
      if (s.payments_enabled !== undefined) setPaymentsEnabled(s.payments_enabled === 'true' || s.payments_enabled === true);
      if (s.maintenance_mode !== undefined) setMaintenanceMode(s.maintenance_mode === 'true' || s.maintenance_mode === true);
    }).catch(() => {});
  }, []);

  // Helper to toggle and persist
  const handleToggle = (key: string, current: boolean, setter: (v: boolean) => void) => {
    const next = !current;
    setter(next);
    toggleSetting(key, next).catch(() => {});
  };

  const totalEscrowLocked = users.reduce((sum, u) => sum + (u.escrowLocked || 0), 0);
  const totalPlatformCommission = tasks.reduce((sum, t) => sum + (t.status === 'completed' ? (t.platformCommission || 0) : 0), 0) + 
                                  tasks.reduce((sum, t) => sum + (t.commitmentFeePaid || 0), 0);
  const activeJobsCount = tasks.filter(t => t.status === 'open' || t.status === 'bargaining' || t.status === 'assigned').length;
  const disputedJobs = tasks.filter(t => t.status === 'disputed');
  const isDark = theme === 'dark';
  const totalReferrals = users.filter(u => u.referredBy).length;

  const ToggleSwitch = ({ label, desc, enabled, onToggle }: { label: string; desc: string; enabled: boolean; onToggle: () => void }) => (
    <div className={`flex items-center justify-between p-3 rounded-xl border ${isDark ? 'bg-slate-950 border-blue-900/80' : 'bg-slate-50 border-slate-200'}`}>
      <div>
        <p className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{label}</p>
        <p className={`text-[10px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{desc}</p>
      </div>
      <button onClick={onToggle} className="transition-all">
        {enabled ? <ToggleRight size={28} className="text-emerald-500" /> : <ToggleLeft size={28} className={isDark ? 'text-slate-600' : 'text-slate-400'} />}
      </button>
    </div>
  );

  return (
    <div className={`rounded-2xl shadow-2xl border p-4 max-w-md mx-auto mb-20 animate-fade-in space-y-6 transition-colors ${
      isDark ? 'bg-slate-900 border-blue-900/60 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
    }`}>
      {/* Header Banner */}
      <div className={`p-5 rounded-2xl shadow-lg relative overflow-hidden border ${
        isDark ? 'bg-gradient-to-r from-purple-900 to-indigo-950 text-white border-purple-700' : 'bg-gradient-to-r from-purple-800 to-indigo-900 text-white border-purple-600'
      }`}>
        <div className="flex items-center space-x-2 mb-2">
          <Shield size={24} className="text-amber-400" />
          <h2 className="font-black text-lg leading-tight text-white">OgaWork Admin Portal</h2>
        </div>
        <p className={`text-xs font-medium leading-relaxed ${isDark ? 'text-purple-200' : 'text-purple-100'}`}>
          System dashboard for monitoring total escrow liquidity, user verification statuses, active gigs, and dispute arbitration.
        </p>
      </div>

      {/* Admin Toggle Switches */}
      <div className="space-y-2">
        <h3 className={`text-xs font-bold uppercase tracking-wider px-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>System Controls</h3>
        <ToggleSwitch label="Referral System" desc={referralEnabled ? 'Active — users earn 1% per referral deposit' : 'Disabled — no referral bonuses'} enabled={referralEnabled} onToggle={() => handleToggle('referral_enabled', referralEnabled, setReferralEnabled)} />
        <ToggleSwitch label="Payment Features" desc={paymentsEnabled ? 'Active — Flutterwave & wallet enabled' : 'Disabled — manual booking mode'} enabled={paymentsEnabled} onToggle={() => handleToggle('payments_enabled', paymentsEnabled, setPaymentsEnabled)} />
        <ToggleSwitch label="Maintenance Mode" desc={maintenanceMode ? '⚠️ Site in maintenance — users see notice' : 'Normal operation'} enabled={maintenanceMode} onToggle={() => handleToggle('maintenance_mode', maintenanceMode, setMaintenanceMode)} />
        <ToggleSwitch label="Show Demo/Mock Tasks" desc={showMockData ? 'Showing fallback demo tasks when DB < 2' : 'Only real DB tasks shown'} enabled={showMockData} onToggle={onToggleMockData} />
      </div>

      {/* Payment Method Controls */}
      <div className="space-y-2">
        <h3 className={`text-xs font-bold uppercase tracking-wider px-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Payment Methods</h3>
        <ToggleSwitch label="Flutterwave" desc={flutterwaveOn ? 'Active — card, USSD, mobile money' : 'Disabled — not available to users'} enabled={flutterwaveOn} onToggle={() => setFlutterwaveOn(!flutterwaveOn)} />
        <ToggleSwitch label="Paystack" desc={paystackOn ? 'Active — card & bank payments' : 'Disabled — not available to users'} enabled={paystackOn} onToggle={() => setPaystackOn(!paystackOn)} />
        <ToggleSwitch label="Bank Transfer" desc={bankTransferOn ? 'Active — virtual account auto-funding' : 'Disabled — manual only'} enabled={bankTransferOn} onToggle={() => setBankTransferOn(!bankTransferOn)} />
      </div>

      {/* System Metrics Grid */}
      <div className="grid grid-cols-2 gap-3">
        <div className={`p-3 rounded-xl border ${isDark ? 'bg-blue-950 border-blue-800 shadow-inner' : 'bg-purple-50 border-purple-200'}`}>
          <div className="flex items-center justify-between mb-1">
            <span className={`text-[10px] font-bold uppercase ${isDark ? 'text-purple-400' : 'text-purple-900'}`}>Total Escrow Locked</span>
            <DollarSign size={14} className={isDark ? 'text-purple-400' : 'text-purple-700'} />
          </div>
          <p className={`text-lg font-black ${isDark ? 'text-white' : 'text-purple-950'}`}>₦{totalEscrowLocked.toLocaleString()}</p>
          <p className={`text-[9px] mt-0.5 ${isDark ? 'text-slate-400' : 'text-purple-600'}`}>Active secured liabilities</p>
        </div>

        <div className={`p-3 rounded-xl border ${isDark ? 'bg-blue-950 border-blue-800 shadow-inner' : 'bg-emerald-50 border-emerald-200'}`}>
          <div className="flex items-center justify-between mb-1">
            <span className={`text-[10px] font-bold uppercase ${isDark ? 'text-emerald-400' : 'text-emerald-900'}`}>Platform Earnings</span>
            <DollarSign size={14} className={isDark ? 'text-emerald-400' : 'text-emerald-700'} />
          </div>
          <p className={`text-lg font-black ${isDark ? 'text-white' : 'text-emerald-950'}`}>₦{totalPlatformCommission.toLocaleString()}</p>
          <p className={`text-[9px] mt-0.5 ${isDark ? 'text-slate-400' : 'text-emerald-600'}`}>Commissions & commitment fees</p>
        </div>

        <div className={`p-3 rounded-xl border ${isDark ? 'bg-blue-950 border-blue-800 shadow-inner' : 'bg-blue-50 border-blue-200'}`}>
          <div className="flex items-center justify-between mb-1">
            <span className={`text-[10px] font-bold uppercase ${isDark ? 'text-blue-400' : 'text-blue-900'}`}>Active / Open Gigs</span>
            <Briefcase size={14} className={isDark ? 'text-blue-400' : 'text-blue-700'} />
          </div>
          <p className={`text-lg font-black ${isDark ? 'text-white' : 'text-blue-950'}`}>{activeJobsCount}</p>
          <p className={`text-[9px] mt-0.5 ${isDark ? 'text-slate-400' : 'text-blue-600'}`}>Tasks currently in progress</p>
        </div>

        <div className={`p-3 rounded-xl border ${isDark ? 'bg-blue-950 border-blue-800 shadow-inner' : 'bg-amber-50 border-amber-200'}`}>
          <div className="flex items-center justify-between mb-1">
            <span className={`text-[10px] font-bold uppercase ${isDark ? 'text-amber-400' : 'text-amber-900'}`}>Registered Users</span>
            <Users size={14} className={isDark ? 'text-amber-400' : 'text-amber-700'} />
          </div>
          <p className={`text-lg font-black ${isDark ? 'text-white' : 'text-amber-950'}`}>{users.length}</p>
          <p className={`text-[9px] mt-0.5 ${isDark ? 'text-slate-400' : 'text-amber-600'}`}>{totalReferrals} via referrals</p>
        </div>
      </div>

      {/* Disputed Jobs Section */}
      <div className="space-y-3">
        <div className={`flex items-center justify-between border-b pb-2 ${isDark ? 'border-blue-800' : 'border-slate-100'}`}>
          <div className="flex items-center space-x-1.5">
            <AlertTriangle className={isDark ? 'text-red-400' : 'text-red-600'} size={18} />
            <h3 className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-white' : 'text-slate-900'}`}>Dispute Resolution Center ({disputedJobs.length})</h3>
          </div>
          {disputedJobs.length > 0 && (
            <span className="bg-red-600 text-white text-[9px] font-bold px-2 py-0.5 rounded-full animate-pulse">Action Required</span>
          )}
        </div>

        {disputedJobs.length === 0 ? (
          <div className={`p-6 rounded-xl border text-center space-y-1 ${
            isDark ? 'bg-blue-950/60 border-blue-800/80 shadow-inner' : 'bg-slate-50 border-slate-200'
          }`}>
            <CheckCircle2 size={24} className="mx-auto text-emerald-400" />
            <p className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>No active disputes!</p>
            <p className={`text-[10px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>All escrow transactions are operating smoothly.</p>
          </div>
        ) : (
          <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
            {disputedJobs.map(task => (
              <div key={task.id} className={`border rounded-xl p-3 space-y-2.5 shadow-inner ${
                isDark ? 'bg-red-950/60 border-red-800' : 'bg-red-50/50 border-red-200'
              }`}>
                <div className="flex justify-between items-start">
                  <div>
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded ${isDark ? 'bg-red-600 text-white' : 'bg-red-100 text-red-800'}`}>Disputed Task</span>
                    <h4 className={`text-xs font-bold mt-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>{task.title}</h4>
                  </div>
                  <span className={`text-xs font-black ${isDark ? 'text-red-400' : 'text-red-900'}`}>₦{task.budget.toLocaleString()}</span>
                </div>

                <div className={`text-xs p-2.5 rounded-lg border space-y-1 shadow-inner ${
                  isDark ? 'bg-slate-950 border-red-900/60' : 'bg-white border-red-100'
                }`}>
                  <p className={`font-bold ${isDark ? 'text-slate-300' : 'text-slate-800'}`}>Dispute Reason:</p>
                  <p className={`italic ${isDark ? 'text-red-300' : 'text-slate-600'}`}>"{task.disputeReason || 'No reason provided'}"</p>
                  <div className={`pt-1 flex justify-between text-[10px] border-t mt-1 ${isDark ? 'text-slate-400 border-red-900/40' : 'text-slate-500 border-red-50'}`}>
                    <span>Poster: {task.posterName}</span>
                    <span>Artisan: {task.assignedArtisanName}</span>
                  </div>
                </div>

                <div className="flex space-x-2 pt-1">
                  <button
                    onClick={() => onResolveDispute(task.id, 'poster')}
                    className={`flex-1 py-1.5 rounded-lg text-[11px] font-bold shadow transition-all border ${
                      isDark ? 'bg-red-600 hover:bg-red-500 text-white border-red-400' : 'bg-red-600 hover:bg-red-700 text-white border-red-600'
                    }`}
                  >
                    Refund Poster
                  </button>
                  <button
                    onClick={() => onResolveDispute(task.id, 'artisan')}
                    className={`flex-1 py-1.5 rounded-lg text-[11px] font-bold shadow transition-all border ${
                      isDark ? 'bg-emerald-600 hover:bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600'
                    }`}
                  >
                    Pay Artisan (Release)
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* User Directory */}
      <div className="space-y-3">
        <div className={`flex items-center justify-between border-b pb-2 ${isDark ? 'border-blue-800' : 'border-slate-100'}`}>
          <div className="flex items-center space-x-1.5">
            <Users className={isDark ? 'text-blue-400' : 'text-blue-600'} size={18} />
            <h3 className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-white' : 'text-slate-900'}`}>User Directory & Status</h3>
          </div>
        </div>

        <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
          {users.map(u => (
            <div key={u.id} className={`p-2.5 rounded-xl border flex items-center justify-between text-xs shadow-inner ${
              isDark ? 'bg-blue-950/60 border-blue-800/80' : 'bg-slate-50 border-slate-100'
            }`}>
              <div className="flex items-center space-x-2">
                <img src={u.avatar} alt={u.name} className={`w-8 h-8 rounded-full object-cover border ${isDark ? 'border-slate-700' : 'border-slate-300'}`} />
                <div>
                  <p className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{u.name}</p>
                  <p className={`text-[10px] capitalize ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{u.role} • {u.location}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>₦{u.walletBalance.toLocaleString()}</p>
                <div className="flex items-center justify-end gap-1 mt-0.5">
                  {u.isAdmin && <span className={`text-[9px] font-bold px-1.5 rounded border ${isDark ? 'bg-purple-900 border-purple-700 text-purple-300' : 'bg-purple-100 border-purple-200 text-purple-800'}`}>Admin</span>}
                  {u.ninVerified ? (
                    <span className={`text-[9px] font-bold px-1.5 rounded border ${isDark ? 'bg-emerald-950 border-emerald-800 text-emerald-400' : 'bg-emerald-100 border-emerald-200 text-emerald-800'}`}>NIN ✓</span>
                  ) : (
                    <span className={`text-[9px] font-bold px-1.5 rounded border ${isDark ? 'bg-amber-950 border-amber-800 text-amber-400' : 'bg-amber-100 border-amber-200 text-amber-800'}`}>Unverified</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent System Transactions */}
      <div className="space-y-3">
        <div className={`flex items-center justify-between border-b pb-2 ${isDark ? 'border-blue-800' : 'border-slate-100'}`}>
          <div className="flex items-center space-x-1.5">
            <RefreshCw className={isDark ? 'text-purple-400' : 'text-purple-600'} size={18} />
            <h3 className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-white' : 'text-slate-900'}`}>All System Transactions ({transactions.length})</h3>
          </div>
        </div>

        <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
          {transactions.map(tx => (
            <div key={tx.id} className={`p-2.5 rounded-xl border flex items-center justify-between text-xs shadow-inner ${
              isDark ? 'bg-blue-950/60 border-blue-800/80' : 'bg-slate-50 border-slate-100'
            }`}>
              <div>
                <p className={`font-bold line-clamp-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>{tx.description}</p>
                <p className={`text-[10px] ${isDark ? 'text-slate-400' : 'text-slate-400'}`}>{tx.date} • Ref: {tx.reference}</p>
              </div>
              <div className="text-right shrink-0">
                <p className={`font-black ${
                  tx.type === 'deposit' || tx.type === 'escrow_release' 
                    ? (isDark ? 'text-emerald-400' : 'text-emerald-700') 
                    : (isDark ? 'text-amber-300' : 'text-slate-800')
                }`}>
                  ₦{tx.amount.toLocaleString()}
                </p>
                <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase border ${
                  isDark ? 'bg-slate-900 border-blue-800 text-slate-300' : 'bg-slate-200 text-slate-700 border-slate-200'
                }`}>
                  {tx.type}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};