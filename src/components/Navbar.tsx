import React from 'react';
import { User, Theme } from '../types';
import { Wallet, Eye, EyeOff, UserPlus, Shield, Sun, Moon, LogOut, LogIn, Smartphone } from 'lucide-react';

interface NavbarProps {
  currentUser: User;
  users: User[];
  showBalance: boolean;
  theme: Theme;
  isLoggedIn: boolean;
  onToggleTheme: () => void;
  onToggleBalance: () => void;
  onSwitchUser: (userId: string) => void;
  onOpenPwaModal: () => void;
  onOpenRegisterPro: () => void;
  onGoToAdmin: () => void;
  onGoToContact: () => void;
  onLogout: () => void;
  onOpenLogin: () => void;
  onGoToProfile: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  currentUser, users, showBalance, theme, isLoggedIn,
  onToggleTheme, onToggleBalance, onSwitchUser,
  onOpenPwaModal, onOpenRegisterPro, onGoToAdmin, onLogout, onOpenLogin, onGoToProfile
}) => {
  const isDark = theme === 'dark';

  return (
    <header className={`sticky top-0 z-40 shadow-xl transition-colors ${
      isDark ? 'bg-slate-950 border-b border-blue-900/60 text-white' : 'bg-emerald-800 text-white border-b border-emerald-700'
    }`}>
      <div className="max-w-md mx-auto px-3 py-2 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-1.5 shrink-0">
          <div className="bg-amber-400 text-slate-950 p-1 rounded-lg font-black text-sm tracking-wider shadow border border-amber-300">OW</div>
          <div className="leading-tight">
            <p className="font-black text-sm text-white">OgaWork</p>
            <p className={`text-[8px] font-medium ${isDark ? 'text-amber-300' : 'text-emerald-200'}`}>Escrow Marketplace</p>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-1">
          {/* Theme Toggle */}
          <button onClick={onToggleTheme} className={`p-1.5 rounded-lg shadow border ${
            isDark ? 'bg-slate-900 text-amber-400 border-blue-800' : 'bg-emerald-700 text-amber-300 border-emerald-600'
          }`}>
            {isDark ? <Sun size={13} /> : <Moon size={13} />}
          </button>

          {/* PWA Install — always visible */}
          <button onClick={onOpenPwaModal} className={`p-1.5 rounded-lg shadow border ${
            isDark ? 'bg-blue-900 text-emerald-400 border-blue-700' : 'bg-emerald-700 text-white border-emerald-600'
          }`} title="Install App">
            <Smartphone size={13} />
          </button>

          {!isLoggedIn ? (
            <button onClick={onOpenLogin} className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-black shadow border ${
              isDark ? 'bg-emerald-600 text-slate-950 border-emerald-400' : 'bg-amber-400 text-emerald-950 border-amber-300'
            }`}>
              <LogIn size={13} /> Sign In
            </button>
          ) : (
            <>
              {!currentUser.ninVerified && (
                <button onClick={onOpenRegisterPro} className={`p-1.5 rounded-lg shadow border ${
                  isDark ? 'bg-amber-500 text-slate-950 border-amber-400' : 'bg-amber-400 text-emerald-950 border-amber-300'
                }`} title="Pro Sign Up">
                  <UserPlus size={13} />
                </button>
              )}

              {currentUser.isAdmin && (
                <button onClick={onGoToAdmin} className="p-1.5 rounded-lg bg-purple-600 text-white shadow border border-purple-500" title="Admin">
                  <Shield size={13} />
                </button>
              )}

              {/* User Avatar — click goes to profile, hover shows dropdown */}
              <div className="relative group">
                <button onClick={onGoToProfile} className={`flex items-center gap-1 p-1 rounded-lg border cursor-pointer ${
                  isDark ? 'bg-blue-950 border-blue-800' : 'bg-emerald-900/80 border-emerald-700'
                }`}>
                  <img src={currentUser.avatar} alt="" className="w-6 h-6 rounded-full object-cover border border-amber-400" />
                  <div className="text-left hidden sm:block">
                    <p className="text-[9px] font-bold text-white truncate max-w-[50px] leading-none">{currentUser.name.split(' ')[0]}</p>
                    <div className="flex items-center gap-0.5 text-[8px] font-bold leading-none mt-0.5">
                      <Wallet size={7} className="text-amber-400" />
                      <span className={isDark ? 'text-emerald-400' : 'text-amber-300'}>
                        {showBalance ? `₦${currentUser.walletBalance.toLocaleString()}` : '₦•••'}
                      </span>
                      <button type="button" onClick={(e) => { e.stopPropagation(); onToggleBalance(); }} className="text-slate-400 hover:text-white">
                        {showBalance ? <EyeOff size={7} /> : <Eye size={7} />}
                      </button>
                    </div>
                  </div>
                </button>

                {/* Dropdown on hover — sign out always, switch user for admin */}
                <div className={`absolute right-0 mt-1 w-48 rounded-xl shadow-2xl border py-1 hidden group-hover:block z-50 ${
                  isDark ? 'bg-slate-900 border-blue-800' : 'bg-white border-slate-200'
                }`}>
                  {/* Admin-only: Switch User */}
                  {currentUser.isAdmin && (
                    <>
                      <div className={`px-3 py-1 border-b ${isDark ? 'border-blue-800' : 'border-slate-100'}`}>
                        <p className={`text-[9px] font-bold uppercase ${isDark ? 'text-emerald-400' : 'text-slate-500'}`}>Switch User (Admin)</p>
                      </div>
                      {users.map(u => (
                        <button key={u.id} onClick={() => onSwitchUser(u.id)}
                          className={`w-full text-left px-3 py-1 text-[10px] flex items-center gap-2 ${
                            isDark ? (u.id === currentUser.id ? 'bg-blue-900/60 text-white' : 'hover:bg-blue-950 text-slate-300') : (u.id === currentUser.id ? 'bg-emerald-50 text-emerald-900' : 'hover:bg-slate-50 text-slate-700')
                          }`}>
                          <img src={u.avatar} alt="" className="w-5 h-5 rounded-full object-cover" />
                          <span className="font-bold truncate flex-1">{u.name}</span>
                        </button>
                      ))}
                    </>
                  )}
                  {/* Sign Out — always visible */}
                  <div className={`border-t ${isDark ? 'border-blue-800' : 'border-slate-100'}`}>
                    <button onClick={onLogout} className={`w-full text-left px-3 py-1.5 text-[10px] font-bold flex items-center gap-2 ${
                      isDark ? 'text-red-400 hover:bg-red-950/60' : 'text-red-600 hover:bg-red-50'
                    }`}>
                      <LogOut size={10} /> Sign Out
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
