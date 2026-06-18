import React, { useState } from 'react';
import { User, Theme } from '../types';
import { ShieldCheck, ShieldAlert, CheckCircle2, AlertCircle } from 'lucide-react';

interface KYCVerificationProps {
  currentUser: User;
  onVerifyNIN: (nin: string) => void;
  onVerifyBVN: (bvn: string) => void;
  theme: Theme;
}

export const KYCVerification: React.FC<KYCVerificationProps> = ({ currentUser, onVerifyNIN, onVerifyBVN, theme }) => {
  const [ninInput, setNinInput] = useState('');
  const [bvnInput, setBvnInput] = useState('');
  const [selfieUploaded, setSelfieUploaded] = useState(false);
  const isDark = theme === 'dark';

  const handleNINSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (ninInput.length !== 11) {
      alert('NIN must be exactly 11 digits');
      return;
    }
    if (!selfieUploaded) {
      alert('Please upload/take a selfie match before submitting NIN verification.');
      return;
    }

    onVerifyNIN(ninInput);
    setNinInput('');
    alert('NIN Verified successfully via NIMC simulated API! Your trust badge is now active.');
  };

  const handleBVNSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (bvnInput.length !== 11) {
      alert('BVN must be exactly 11 digits');
      return;
    }

    onVerifyBVN(bvnInput);
    setBvnInput('');
    alert('BVN Verified successfully via NIBSS simulated API! Escrow limits increased.');
  };

  return (
    <div className={`rounded-2xl shadow-2xl border p-4 max-w-md mx-auto mb-20 animate-fade-in space-y-6 transition-colors ${
      isDark ? 'bg-slate-900 border-blue-900/60 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
    }`}>
      {/* Profile Header */}
      <div className={`flex items-center space-x-3 pb-4 border-b ${isDark ? 'border-blue-800' : 'border-slate-100'}`}>
        <img src={currentUser.avatar} alt={currentUser.name} className={`w-14 h-14 rounded-full object-cover border-2 shadow-lg ${isDark ? 'border-emerald-400' : 'border-emerald-600'}`} />
        <div>
          <h2 className={`font-black text-lg ${isDark ? 'text-white' : 'text-slate-900'}`}>{currentUser.name}</h2>
          <p className={`text-xs capitalize font-medium ${isDark ? 'text-amber-300' : 'text-slate-500'}`}>Role: {currentUser.role} • {currentUser.location}</p>
          <div className="flex items-center gap-2 mt-1">
            {currentUser.ninVerified ? (
              <span className={`flex items-center text-[10px] px-2 py-0.5 rounded-full font-bold shadow border ${
                isDark ? 'bg-emerald-950 text-emerald-400 border-emerald-800' : 'bg-emerald-100 text-emerald-800 border-emerald-200'
              }`}>
                <CheckCircle2 size={12} className={`mr-1 ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`} /> NIN Verified
              </span>
            ) : (
              <span className={`flex items-center text-[10px] px-2 py-0.5 rounded-full font-bold shadow border ${
                isDark ? 'bg-amber-950 text-amber-400 border-amber-800' : 'bg-amber-100 text-amber-800 border-amber-200'
              }`}>
                <AlertCircle size={12} className={`mr-1 ${isDark ? 'text-amber-400' : 'text-amber-600'}`} /> NIN Required
              </span>
            )}

            {currentUser.bvnVerified ? (
              <span className={`flex items-center text-[10px] px-2 py-0.5 rounded-full font-bold shadow border ${
                isDark ? 'bg-emerald-950 text-emerald-400 border-emerald-800' : 'bg-emerald-100 text-emerald-800 border-emerald-200'
              }`}>
                <CheckCircle2 size={12} className={`mr-1 ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`} /> BVN Verified
              </span>
            ) : (
              <span className={`flex items-center text-[10px] px-2 py-0.5 rounded-full font-medium border ${
                isDark ? 'bg-slate-950 text-slate-400 border-blue-900' : 'bg-slate-100 text-slate-700 border-slate-200'
              }`}>
                BVN Optional
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Explanation Banner */}
      <div className={`border rounded-xl p-3 flex items-start space-x-2.5 ${
        isDark ? 'bg-amber-950/40 border-amber-500/30 text-amber-300 shadow-inner' : 'bg-amber-50 border-amber-200 text-amber-950'
      }`}>
        <ShieldAlert size={20} className="text-amber-400 shrink-0 mt-0.5" />
        <div className="text-xs">
          <p className={`font-bold mb-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>Why do we require NIN or BVN in Nigeria?</p>
          <p className={`text-[11px] leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            To build absolute trust and prevent scams or ghost artisans. Your data is encrypted and strictly complies with the NDPR data protection policy.
          </p>
        </div>
      </div>

      {/* NIN Verification Form */}
      <div className={`border rounded-xl p-4 space-y-3 ${
        isDark ? 'bg-blue-950/60 border-blue-800/80 shadow-inner' : 'bg-slate-50 border-slate-200'
      }`}>
        <div className={`flex justify-between items-center border-b pb-2 ${isDark ? 'border-blue-800' : 'border-slate-200'}`}>
          <div className="flex items-center space-x-1.5">
            <ShieldCheck className={isDark ? 'text-emerald-400' : 'text-emerald-700'} size={18} />
            <h3 className={`text-xs font-bold uppercase ${isDark ? 'text-white' : 'text-slate-900'}`}>National Identity Number (NIN)</h3>
          </div>
          {currentUser.ninVerified && (
            <span className={`text-[10px] font-black px-2 py-0.5 rounded border ${
              isDark ? 'bg-emerald-600 text-slate-950 border-emerald-400' : 'bg-emerald-600 text-white border-emerald-700'
            }`}>Verified</span>
          )}
        </div>

        {currentUser.ninVerified ? (
          <div className={`text-xs p-3 rounded-lg border space-y-1 ${
            isDark ? 'bg-slate-950 text-slate-300 border-blue-900 shadow-inner' : 'bg-white text-slate-600 border-slate-200'
          }`}>
            <p className={`font-bold flex items-center gap-1 ${isDark ? 'text-emerald-400' : 'text-emerald-800'}`}>
              <CheckCircle2 size={14} /> Identity Successfully Matched
            </p>
            <p className="text-[11px]">NIM Number: {currentUser.ninNumber || '21345678901'}</p>
            <p className="text-[10px] text-slate-400">Selfie biometric verification passed.</p>
          </div>
        ) : (
          <form onSubmit={handleNINSubmit} className="space-y-3">
            <div>
              <label className={`block text-[11px] font-bold mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Enter 11-digit NIN</label>
              <input
                type="text"
                value={ninInput}
                onChange={(e) => setNinInput(e.target.value.replace(/\D/g, '').slice(0, 11))}
                placeholder="E.g. 21345678901"
                maxLength={11}
                className={`w-full p-2.5 text-xs rounded-xl focus:outline-none focus:ring-2 font-bold ${
                  isDark ? 'bg-slate-950 border border-blue-800 focus:ring-emerald-400 text-white shadow-inner' : 'bg-white border border-slate-300 focus:ring-emerald-500 text-slate-900'
                }`}
                required
              />
              <p className="text-[10px] text-slate-400 mt-1">Dial *346# on your mobile phone to check your NIN.</p>
            </div>

            {/* Simulated Selfie Upload */}
            <div className={`p-3 rounded-xl border flex items-center justify-between ${
              isDark ? 'bg-slate-950 border-blue-800 shadow-inner' : 'bg-white border-slate-200'
            }`}>
              <div>
                <p className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>Selfie Match</p>
                <p className="text-[10px] text-slate-400">{selfieUploaded ? 'Selfie captured successfully' : 'Take a real-time photo to match NIN'}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelfieUploaded(true)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                  selfieUploaded 
                    ? (isDark ? 'bg-emerald-950 text-emerald-300 border-emerald-700' : 'bg-emerald-100 text-emerald-800 border-emerald-300') 
                    : (isDark ? 'bg-blue-900 hover:bg-blue-800 text-emerald-400 border-blue-700' : 'bg-slate-200 hover:bg-slate-300 text-slate-800 border-slate-300')
                }`}
              >
                {selfieUploaded ? 'Captured ✓' : 'Take Selfie'}
              </button>
            </div>

            <button
              type="submit"
              className={`w-full py-2.5 rounded-xl text-xs font-bold shadow transition-all border ${
                isDark ? 'bg-emerald-600 hover:bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-emerald-700 hover:bg-emerald-800 text-white border-emerald-800'
              }`}
            >
              Verify NIN & Unlock Artisan Access
            </button>
          </form>
        )}
      </div>

      {/* BVN Verification Form */}
      <div className={`border rounded-xl p-4 space-y-3 ${
        isDark ? 'bg-blue-950/60 border-blue-800/80 shadow-inner' : 'bg-slate-50 border-slate-200'
      }`}>
        <div className={`flex justify-between items-center border-b pb-2 ${isDark ? 'border-blue-800' : 'border-slate-200'}`}>
          <div className="flex items-center space-x-1.5">
            <ShieldCheck className={isDark ? 'text-amber-400' : 'text-blue-700'} size={18} />
            <h3 className={`text-xs font-bold uppercase ${isDark ? 'text-white' : 'text-slate-900'}`}>Bank Verification Number (BVN)</h3>
          </div>
          {currentUser.bvnVerified && (
            <span className={`text-[10px] font-black px-2 py-0.5 rounded border ${
              isDark ? 'bg-emerald-600 text-slate-950 border-emerald-400' : 'bg-blue-600 text-white border-blue-700'
            }`}>Verified</span>
          )}
        </div>

        {currentUser.bvnVerified ? (
          <div className={`text-xs p-3 rounded-lg border space-y-1 ${
            isDark ? 'bg-slate-950 text-slate-300 border-blue-900 shadow-inner' : 'bg-white text-slate-600 border-slate-200'
          }`}>
            <p className={`font-bold flex items-center gap-1 ${isDark ? 'text-emerald-400' : 'text-blue-800'}`}>
              <CheckCircle2 size={14} /> Bank Account Linked & Secured
            </p>
            <p className="text-[11px]">BVN Number: {currentUser.bvnNumber || '22345678901'}</p>
            <p className="text-[10px] text-slate-400">Escrow tier 2 enabled.</p>
          </div>
        ) : (
          <form onSubmit={handleBVNSubmit} className="space-y-3">
            <div>
              <label className={`block text-[11px] font-bold mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Enter 11-digit BVN</label>
              <input
                type="text"
                value={bvnInput}
                onChange={(e) => setBvnInput(e.target.value.replace(/\D/g, '').slice(0, 11))}
                placeholder="E.g. 22345678901"
                maxLength={11}
                className={`w-full p-2.5 text-xs rounded-xl focus:outline-none focus:ring-2 font-bold ${
                  isDark ? 'bg-slate-950 border border-blue-800 focus:ring-emerald-400 text-white shadow-inner' : 'bg-white border border-slate-300 focus:ring-blue-500 text-slate-900'
                }`}
                required
              />
              <p className="text-[10px] text-slate-400 mt-1">Used strictly for automated escrow payout validation.</p>
            </div>

            <button
              type="submit"
              className={`w-full py-2.5 rounded-xl text-xs font-bold shadow transition-all border ${
                isDark ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 border-amber-300' : 'bg-blue-700 hover:bg-blue-800 text-white border-blue-800'
              }`}
            >
              Verify BVN
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
