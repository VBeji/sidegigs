import React, { useState } from 'react';
import { Theme, User } from '../types';
import { LogIn, UserPlus, Eye, EyeOff, Gift, ChevronDown, ChevronUp } from 'lucide-react';

interface AuthPageProps {
  theme: Theme;
  users: User[];
  onLogin: (email: string, password: string) => Promise<boolean> | boolean;
  onRegister: (data: { name: string; email: string; phone: string; password: string; location: string; role: 'poster' | 'artisan' | 'both'; referralCode?: string }) => Promise<void> | void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ theme, onLogin, onRegister }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [showReferral, setShowReferral] = useState(false);

  // Login
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Register
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regLocation, setRegLocation] = useState('');
  const [regRole, setRegRole] = useState<'poster' | 'artisan' | 'both'>('both');
  const [regReferral, setRegReferral] = useState('');
  const [regError, setRegError] = useState('');

  const isDark = theme === 'dark';

  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    if (!loginEmail.trim() || !loginPassword.trim()) {
      setLoginError('Please enter your email and password.');
      return;
    }
    setLoading(true);
    try {
      const success = await onLogin(loginEmail.trim(), loginPassword.trim());
      if (!success) {
        setLoginError('Invalid email or password.');
      }
    } catch (err: any) {
      setLoginError(err.message || 'Login failed. Please try again.');
    }
    setLoading(false);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setRegError('');
    if (!regName.trim() || !regEmail.trim() || !regPhone.trim() || !regPassword.trim() || !regLocation.trim()) {
      setRegError('Please fill in all required fields.');
      return;
    }
    if (regPassword.length < 6) {
      setRegError('Password must be at least 6 characters.');
      return;
    }
    setLoading(true);
    try {
      await onRegister({
        name: regName.trim(),
        email: regEmail.trim(),
        phone: regPhone.trim(),
        password: regPassword,
        location: regLocation.trim(),
        role: regRole,
        referralCode: regReferral.trim() || undefined
      });
    } catch (err: any) {
      setRegError(err.message || 'Registration failed. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="flex flex-col items-center justify-center">
      {/* Logo */}
      <div className="text-center mb-4">
        <div className={`inline-flex bg-amber-400 text-slate-950 p-2 rounded-xl font-black text-2xl tracking-wider shadow-xl border ${isDark ? 'border-amber-300' : 'border-amber-500'} mb-2`}>
          OW
        </div>
        <h1 className={`font-black text-lg ${isDark ? 'text-white' : 'text-slate-900'}`}>OgaWork <span className={`text-xs px-1.5 py-0.5 rounded ${isDark ? 'bg-blue-950 text-emerald-400 border border-blue-800' : 'bg-emerald-100 text-emerald-800'}`}>Naija</span></h1>
        <p className={`text-[10px] mt-0.5 ${isDark ? 'text-amber-300' : 'text-slate-500'}`}>Escrow-Secured Task & Artisan Marketplace</p>
      </div>

      {/* Auth Card */}
      <div className={`w-full max-w-sm rounded-2xl shadow-2xl border p-5 space-y-4 transition-colors max-h-[80vh] overflow-y-auto no-scrollbar ${
        isDark ? 'bg-slate-900 border-blue-900/60 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
      }`}>
        {/* Mode Tabs */}
        <div className={`flex rounded-xl overflow-hidden border ${isDark ? 'border-blue-800' : 'border-slate-200'}`}>
          <button
            onClick={() => { setMode('login'); setLoginError(''); }}
            className={`flex-1 py-2 text-xs font-bold flex items-center justify-center gap-1 transition-colors ${
              mode === 'login'
                ? (isDark ? 'bg-emerald-600 text-slate-950' : 'bg-emerald-700 text-white')
                : (isDark ? 'bg-slate-950 text-slate-400' : 'bg-slate-50 text-slate-500')
            }`}
          >
            <LogIn size={14} /> Sign In
          </button>
          <button
            onClick={() => { setMode('register'); setRegError(''); }}
            className={`flex-1 py-2 text-xs font-bold flex items-center justify-center gap-1 transition-colors ${
              mode === 'register'
                ? (isDark ? 'bg-amber-500 text-slate-950' : 'bg-amber-500 text-white')
                : (isDark ? 'bg-slate-950 text-slate-400' : 'bg-slate-50 text-slate-500')
            }`}
          >
            <UserPlus size={14} /> Create Account
          </button>
        </div>

        {/* Login Form */}
        {mode === 'login' && (
          <form onSubmit={handleLogin} className="space-y-3">
            <div>
              <label className={`block text-[11px] font-bold uppercase mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Email</label>
              <input type="email" value={loginEmail} onChange={e => setLoginEmail(e.target.value)} placeholder="chinedu@example.com"
                className={`w-full p-2.5 text-xs rounded-xl focus:outline-none focus:ring-2 font-medium border ${isDark ? 'bg-slate-950 border-blue-800 focus:ring-emerald-400 text-white' : 'bg-slate-50 border-slate-200 focus:ring-emerald-500 text-slate-900'}`} required />
            </div>
            <div className="relative">
              <label className={`block text-[11px] font-bold uppercase mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Password</label>
              <input type={showPassword ? 'text' : 'password'} value={loginPassword} onChange={e => setLoginPassword(e.target.value)} placeholder="••••••••"
                className={`w-full p-2.5 pr-9 text-xs rounded-xl focus:outline-none focus:ring-2 font-medium border ${isDark ? 'bg-slate-950 border-blue-800 focus:ring-emerald-400 text-white' : 'bg-slate-50 border-slate-200 focus:ring-emerald-500 text-slate-900'}`} required />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className={`absolute right-3 top-7 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>

            {loginError && <p className="text-[11px] text-red-500 font-bold bg-red-500/10 p-2 rounded-lg">{loginError}</p>}

            <button type="submit" disabled={loading} className={`w-full py-2.5 rounded-xl text-xs font-bold shadow transition-all flex items-center justify-center gap-1 border ${
              loading ? 'opacity-60 cursor-not-allowed' : ''
            } ${
              isDark ? 'bg-emerald-600 hover:bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600'
            }`}>
              <LogIn size={14} /> {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        )}

        {/* Register Form */}
        {mode === 'register' && (
          <form onSubmit={handleRegister} className="space-y-3">
            <div>
              <label className={`block text-[11px] font-bold uppercase mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Full Name</label>
              <input type="text" value={regName} onChange={e => setRegName(e.target.value)} placeholder="Babajide Owolabi"
                className={`w-full p-2.5 text-xs rounded-xl focus:outline-none focus:ring-2 font-medium border ${isDark ? 'bg-slate-950 border-blue-800 focus:ring-amber-400 text-white' : 'bg-slate-50 border-slate-200 focus:ring-amber-500 text-slate-900'}`} required />
            </div>
            <div>
              <label className={`block text-[11px] font-bold uppercase mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Email</label>
              <input type="email" value={regEmail} onChange={e => setRegEmail(e.target.value)} placeholder="you@example.com"
                className={`w-full p-2.5 text-xs rounded-xl focus:outline-none focus:ring-2 font-medium border ${isDark ? 'bg-slate-950 border-blue-800 focus:ring-amber-400 text-white' : 'bg-slate-50 border-slate-200 focus:ring-amber-500 text-slate-900'}`} required />
            </div>
            <div>
              <label className={`block text-[11px] font-bold uppercase mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Phone Number</label>
              <input type="text" value={regPhone} onChange={e => setRegPhone(e.target.value)} placeholder="+234 8XX XXX XXXX"
                className={`w-full p-2.5 text-xs rounded-xl focus:outline-none focus:ring-2 font-medium border ${isDark ? 'bg-slate-950 border-blue-800 focus:ring-amber-400 text-white' : 'bg-slate-50 border-slate-200 focus:ring-amber-500 text-slate-900'}`} required />
            </div>
            <div className="relative">
              <label className={`block text-[11px] font-bold uppercase mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Password</label>
              <input type={showPassword ? 'text' : 'password'} value={regPassword} onChange={e => setRegPassword(e.target.value)} placeholder="Min 6 characters"
                className={`w-full p-2.5 pr-9 text-xs rounded-xl focus:outline-none focus:ring-2 font-medium border ${isDark ? 'bg-slate-950 border-blue-800 focus:ring-amber-400 text-white' : 'bg-slate-50 border-slate-200 focus:ring-amber-500 text-slate-900'}`} required />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className={`absolute right-3 top-7 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
            <div>
              <label className={`block text-[11px] font-bold uppercase mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Location / City</label>
              <input type="text" value={regLocation} onChange={e => setRegLocation(e.target.value)} placeholder="E.g. Ikeja, Lagos"
                className={`w-full p-2.5 text-xs rounded-xl focus:outline-none focus:ring-2 font-medium border ${isDark ? 'bg-slate-950 border-blue-800 focus:ring-amber-400 text-white' : 'bg-slate-50 border-slate-200 focus:ring-amber-500 text-slate-900'}`} required />
            </div>

            {/* Role */}
            <div>
              <label className={`block text-[11px] font-bold uppercase mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>I want to</label>
              <div className="grid grid-cols-3 gap-1.5">
                {([['poster','Post Jobs'],['artisan','Do Jobs'],['both','Both']] as const).map(([v, l]) => (
                  <button key={v} type="button" onClick={() => setRegRole(v)}
                    className={`py-1.5 rounded-lg text-[10px] font-bold border transition-all ${
                      regRole === v ? (isDark ? 'bg-amber-500 text-slate-950 border-amber-400' : 'bg-amber-500 text-white border-amber-500') : (isDark ? 'bg-slate-950 text-slate-400 border-blue-800' : 'bg-slate-50 text-slate-500 border-slate-200')
                    }`}>
                    {l}
                  </button>
                ))}
              </div>
            </div>

            {/* Referral Code — Optional, collapsible */}
            <div>
              <button type="button" onClick={() => setShowReferral(!showReferral)}
                className={`flex items-center gap-1 text-[11px] font-bold ${isDark ? 'text-amber-400 hover:text-amber-300' : 'text-emerald-700 hover:text-emerald-800'}`}>
                <Gift size={13} /> Have a Referral Code? (Optional) {showReferral ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
              </button>
              {showReferral && (
                <input type="text" value={regReferral} onChange={e => setRegReferral(e.target.value.toUpperCase())} placeholder="E.g. CHINEDU-OW"
                  className={`w-full p-2.5 text-xs rounded-xl focus:outline-none focus:ring-2 font-bold mt-1.5 border ${isDark ? 'bg-slate-950 border-blue-800 focus:ring-amber-400 text-amber-400' : 'bg-slate-50 border-slate-200 focus:ring-amber-500 text-amber-800'}`} />
              )}
            </div>

            {regError && <p className="text-[11px] text-red-500 font-bold bg-red-500/10 p-2 rounded-lg">{regError}</p>}

            <button type="submit" disabled={loading} className={`w-full py-2.5 rounded-xl text-xs font-bold shadow transition-all flex items-center justify-center gap-1 border ${
              loading ? 'opacity-60 cursor-not-allowed' : ''
            } ${
              isDark ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 border-amber-400' : 'bg-amber-500 hover:bg-amber-600 text-white border-amber-500'
            }`}>
              <UserPlus size={14} /> {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>
        )}
      </div>

    </div>
  );
};
