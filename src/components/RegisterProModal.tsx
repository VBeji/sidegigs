import React, { useState } from 'react';
import { User, Theme } from '../types';
import { X, UserPlus, FileText, Briefcase } from 'lucide-react';
import { NIGERIA_STATES } from '../data/nigeriaStates';

interface RegisterProModalProps {
  currentUser: User;
  onClose: () => void;
  onRegisterSuccess: (data: { name: string; phone: string; email: string; role: 'artisan' | 'both' | 'poster'; location: string }) => void;
  theme: Theme;
}

export const RegisterProModal: React.FC<RegisterProModalProps> = ({ currentUser, onClose, onRegisterSuccess, theme }) => {
  const [name, setName] = useState(currentUser.name || '');
  const [phone, setPhone] = useState(currentUser.phone || '');
  const [email, setEmail] = useState(currentUser.email || '');
  const [selectedState, setSelectedState] = useState('Lagos');
  const [selectedLga, setSelectedLga] = useState('Ikeja');
  const [location, setLocation] = useState(currentUser.location || '');
  const [role, setRole] = useState<'artisan' | 'both' | 'poster'>('artisan');

  const currentStateLgas = NIGERIA_STATES.find(s => s.state === selectedState)?.lgas || [];
  
  // T&C states
  const [agreeProTerms, setAgreeProTerms] = useState(false);
  const [agreeUserTerms, setAgreeUserTerms] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState<'pro' | 'user' | null>(null);
  const isDark = theme === 'dark';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim() || !location.trim()) {
      alert('Please fill out all required fields.');
      return;
    }
    if (!agreeUserTerms) {
      alert('You must read and agree to the General User Terms & Conditions.');
      return;
    }
    if ((role === 'artisan' || role === 'both') && !agreeProTerms) {
      alert('You must read and agree to the Professional / Artisan Terms & Conditions.');
      return;
    }

    onRegisterSuccess({ name, phone, email, role, location });
    onClose();
    alert('Registration successful! You are now fully registered on OgaWork Naija.');
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className={`w-full max-w-md rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] border transition-colors ${
        isDark ? 'bg-slate-900 border-blue-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
      }`}>
        {/* Header */}
        <div className={`p-4 flex justify-between items-center sticky top-0 z-10 border-b ${
          isDark ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 border-amber-400' : 'bg-gradient-to-r from-amber-500 to-amber-600 text-emerald-950 border-amber-300'
        }`}>
          <div className="flex items-center space-x-2">
            <Briefcase size={22} className={isDark ? 'text-slate-950' : 'text-emerald-950'} />
            <div>
              <h2 className={`font-black text-sm uppercase tracking-wider ${isDark ? 'text-slate-950' : 'text-emerald-950'}`}>Professional & User Registration</h2>
              <p className={`text-[10px] font-medium ${isDark ? 'text-amber-950' : 'text-emerald-900'}`}>Join OgaWork Naija as a verified Artisan or Poster</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className={`p-1 rounded-full transition-colors ${isDark ? 'bg-amber-400 hover:bg-amber-300 text-slate-950' : 'bg-amber-400 hover:bg-amber-300 text-emerald-950'}`}
          >
            <X size={18} />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 overflow-y-auto flex-1 space-y-4">
          <div className={`rounded-xl p-3 text-xs leading-relaxed border ${
            isDark ? 'bg-blue-950/60 border-blue-800 text-slate-300 shadow-inner' : 'bg-slate-50 border-slate-200 text-slate-700'
          }`}>
            Registering as a Professional allows you to browse and select available tasks/jobs, submit counter-offers, and earn money directly to your virtual or bank account. Both professionals and regular users can post jobs!
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className={`block text-xs font-bold uppercase mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Full Name</label>
              <input 
                type="text" 
                value={name} 
                onChange={e => setName(e.target.value)} 
                placeholder="E.g. Babajide Owolabi"
                className={`w-full p-2.5 text-xs rounded-xl focus:outline-none focus:ring-2 font-medium ${
                  isDark ? 'bg-slate-950 border border-blue-800 focus:ring-amber-400 text-white shadow-inner' : 'bg-white border border-slate-300 focus:ring-amber-500 text-slate-900'
                }`}
                required 
              />
            </div>

            <div>
              <label className={`block text-xs font-bold uppercase mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Phone Number</label>
              <input 
                type="text" 
                value={phone} 
                onChange={e => setPhone(e.target.value)} 
                placeholder="E.g. +234 814 555 7788"
                className={`w-full p-2.5 text-xs rounded-xl focus:outline-none focus:ring-2 font-medium ${
                  isDark ? 'bg-slate-950 border border-blue-800 focus:ring-amber-400 text-white shadow-inner' : 'bg-white border border-slate-300 focus:ring-amber-500 text-slate-900'
                }`}
                required 
              />
            </div>

            <div>
              <label className={`block text-xs font-bold uppercase mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Email Address</label>
              <input 
                type="email" 
                value={email} 
                onChange={e => setEmail(e.target.value)} 
                placeholder="E.g. jide@example.com"
                className={`w-full p-2.5 text-xs rounded-xl focus:outline-none focus:ring-2 font-medium ${
                  isDark ? 'bg-slate-950 border border-blue-800 focus:ring-amber-400 text-white shadow-inner' : 'bg-white border border-slate-300 focus:ring-amber-500 text-slate-900'
                }`}
                required 
              />
            </div>

            <div>
              <label className={`block text-xs font-bold uppercase mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>State</label>
              <select value={selectedState} onChange={e => { setSelectedState(e.target.value); setSelectedLga(NIGERIA_STATES.find(s => s.state === e.target.value)?.lgas[0] || ''); setLocation(`${NIGERIA_STATES.find(s => s.state === e.target.value)?.lgas[0] || ''}, ${e.target.value}`); }}
                className={`w-full p-2.5 text-xs rounded-xl focus:outline-none focus:ring-2 font-bold cursor-pointer ${
                  isDark ? 'bg-slate-950 border border-blue-800 focus:ring-amber-400 text-white' : 'bg-white border border-slate-300 focus:ring-amber-500 text-slate-900'
                }`}>
                {NIGERIA_STATES.map(s => <option key={s.state} value={s.state}>{s.state}</option>)}
              </select>
            </div>
            <div>
              <label className={`block text-xs font-bold uppercase mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>LGA / Town</label>
              <select value={selectedLga} onChange={e => { setSelectedLga(e.target.value); setLocation(`${e.target.value}, ${selectedState}`); }}
                className={`w-full p-2.5 text-xs rounded-xl focus:outline-none focus:ring-2 font-bold cursor-pointer ${
                  isDark ? 'bg-slate-950 border border-blue-800 focus:ring-amber-400 text-white' : 'bg-white border border-slate-300 focus:ring-amber-500 text-slate-900'
                }`}>
                {currentStateLgas.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
              <input type="hidden" value={location} />
            </div>

            <div>
              <label className={`block text-xs font-bold uppercase mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Account Role</label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setRole('artisan')}
                  className={`p-2 rounded-xl border text-xs font-bold transition-all ${
                    role === 'artisan' 
                      ? (isDark ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-sm' : 'bg-amber-500 text-emerald-950 border-amber-600 shadow-sm') 
                      : (isDark ? 'bg-slate-950 text-slate-400 border-blue-800' : 'bg-slate-50 text-slate-600 border-slate-200')
                  }`}
                >
                  Professional / Artisan
                </button>
                <button
                  type="button"
                  onClick={() => setRole('poster')}
                  className={`p-2 rounded-xl border text-xs font-bold transition-all ${
                    role === 'poster' 
                      ? (isDark ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-sm' : 'bg-amber-500 text-emerald-950 border-amber-600 shadow-sm') 
                      : (isDark ? 'bg-slate-950 text-slate-400 border-blue-800' : 'bg-slate-50 text-slate-600 border-slate-200')
                  }`}
                >
                  Task Poster Only
                </button>
                <button
                  type="button"
                  onClick={() => setRole('both')}
                  className={`p-2 rounded-xl border text-xs font-bold transition-all ${
                    role === 'both' 
                      ? (isDark ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-sm' : 'bg-amber-500 text-emerald-950 border-amber-600 shadow-sm') 
                      : (isDark ? 'bg-slate-950 text-slate-400 border-blue-800' : 'bg-slate-50 text-slate-600 border-slate-200')
                  }`}
                >
                  Both Roles
                </button>
              </div>
            </div>

            {/* Terms & Conditions Checkboxes */}
            <div className={`rounded-xl p-3 space-y-3 mt-2 border ${
              isDark ? 'bg-blue-950/60 border-blue-800 shadow-inner' : 'bg-slate-50 border-slate-200'
            }`}>
              <p className={`text-xs font-bold uppercase flex items-center gap-1 ${isDark ? 'text-white' : 'text-slate-800'}`}>
                <FileText size={14} className={isDark ? 'text-amber-400' : 'text-amber-600'} /> Mandatory Terms & Conditions
              </p>

              {/* User T&C */}
              <div className="flex items-start space-x-2">
                <input 
                  type="checkbox" 
                  id="user-tc" 
                  checked={agreeUserTerms} 
                  onChange={e => setAgreeUserTerms(e.target.checked)} 
                  className={`mt-0.5 rounded cursor-pointer ${isDark ? 'border-slate-700 text-amber-500 focus:ring-amber-400' : 'border-slate-300 text-amber-500 focus:ring-amber-400'} w-4 h-4`}
                />
                <label htmlFor="user-tc" className={`text-xs select-none cursor-pointer ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  I have read and agree to the{' '}
                  <button 
                    type="button" 
                    onClick={(e) => { e.preventDefault(); setShowTermsModal('user'); }} 
                    className={`underline font-bold ${isDark ? 'text-amber-400 hover:text-amber-300' : 'text-amber-600 hover:text-amber-700'}`}
                  >
                    General User Terms & Conditions
                  </button>
                  {' '}governing escrow deposits, dispute resolution, and NDPR data privacy.
                </label>
              </div>

              {/* Pro T&C */}
              {(role === 'artisan' || role === 'both') && (
                <div className={`flex items-start space-x-2 pt-1 border-t ${isDark ? 'border-blue-900/60' : 'border-slate-200'}`}>
                  <input 
                    type="checkbox" 
                    id="pro-tc" 
                    checked={agreeProTerms} 
                    onChange={e => setAgreeProTerms(e.target.checked)} 
                    className={`mt-0.5 rounded cursor-pointer ${isDark ? 'border-slate-700 text-amber-500 focus:ring-amber-400' : 'border-slate-300 text-amber-500 focus:ring-amber-400'} w-4 h-4`}
                  />
                  <label htmlFor="pro-tc" className={`text-xs select-none cursor-pointer ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    I have read and agree to the{' '}
                    <button 
                      type="button" 
                      onClick={(e) => { e.preventDefault(); setShowTermsModal('pro'); }} 
                      className={`underline font-bold ${isDark ? 'text-amber-400 hover:text-amber-300' : 'text-amber-600 hover:text-amber-700'}`}
                    >
                      Professional / Artisan Terms & Conditions
                    </button>
                    {' '}regarding commitment fee deductions, completion proof standards, and commission charges upon job completion.
                  </label>
                </div>
              )}
            </div>

            <button
              type="submit"
              className={`w-full py-3 rounded-xl text-xs font-bold shadow-lg transition-all flex items-center justify-center gap-1.5 mt-4 border ${
                isDark ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 border-amber-300' : 'bg-amber-500 hover:bg-amber-600 text-emerald-950 border-amber-600'
              }`}
            >
              <UserPlus size={16} /> Complete Registration
            </button>
          </form>
        </div>

        {/* T&C Reading Modal */}
        {showTermsModal && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
            <div className={`w-full max-w-md rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh] border transition-colors ${
              isDark ? 'bg-slate-900 border-blue-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
            }`}>
              <div className={`p-4 flex justify-between items-center sticky top-0 z-10 shadow-md border-b ${
                isDark ? 'bg-blue-950 border-blue-800 text-white' : 'bg-emerald-800 border-emerald-700 text-white'
              }`}>
                <h3 className="font-bold text-sm uppercase tracking-wider text-white">
                  {showTermsModal === 'pro' ? 'Professional Terms & Conditions' : 'General User Terms & Conditions'}
                </h3>
                <button onClick={() => setShowTermsModal(null)} className={`p-1 rounded-full border ${isDark ? 'bg-blue-900 hover:bg-blue-800 text-slate-300 border-blue-700' : 'bg-emerald-700 hover:bg-emerald-600 text-white border-emerald-600'}`}>
                  <X size={16} />
                </button>
              </div>

              <div className={`p-5 overflow-y-auto space-y-4 text-xs leading-relaxed flex-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                {showTermsModal === 'pro' ? (
                  <>
                    <h4 className={`font-black text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>1. Commitment Fee & Job Selection</h4>
                    <p>To maintain marketplace integrity and prevent task hoarding, professionals agree to a non-refundable commitment fee (e.g., ₦300) deducted immediately upon clicking "Accept Job". This fee is earned by the platform and guarantees the task is exclusively reserved for you.</p>

                    <h4 className={`font-black text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>2. Commission on Completion</h4>
                    <p>Although platform commissions are not displayed publicly on task listings to ensure clean budget viewing, professionals acknowledge that a standard platform fee is incorporated into the escrow agreement or deducted upon successful job payout.</p>

                    <h4 className={`font-black text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>3. Quality & Dispute Resolution</h4>
                    <p>Professionals must submit verifiable photographic or written proof upon task completion. In the event of a dispute filed by the poster, OgaWork Naija administrators hold sole arbitration authority over escrow fund disbursement.</p>
                  </>
                ) : (
                  <>
                    <h4 className={`font-black text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>1. Escrow Funding Agreement</h4>
                    <p>By posting a task on OgaWork Naija, users agree to pre-fund the full task budget into a secure escrow wallet. Funds are held securely until the task is marked as completed by the assigned professional.</p>

                    <h4 className={`font-black text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>2. Fund Release & Hold Period</h4>
                    <p>Users have 24 to 48 hours to inspect completed work and approve escrow release. If no dispute is filed within this timeframe, the platform reserves the right to automatically disburse funds to the professional.</p>

                    <h4 className={`font-black text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>3. KYC & Data Privacy (NDPR Compliance)</h4>
                    <p>User identity verification (NIN/BVN) is processed securely through accredited verification agencies in Nigeria. Your personal data is encrypted and never shared with unauthorized third parties.</p>
                  </>
                )}
              </div>

              <div className={`p-4 border-t text-right sticky bottom-0 ${isDark ? 'border-blue-800 bg-blue-950' : 'border-slate-200 bg-slate-50'}`}>
                <button
                  type="button"
                  onClick={() => {
                    if (showTermsModal === 'pro') setAgreeProTerms(true);
                    else setAgreeUserTerms(true);
                    setShowTermsModal(null);
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-bold shadow border ${
                    isDark ? 'bg-emerald-600 hover:bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-emerald-700 hover:bg-emerald-800 text-white border-emerald-700'
                  }`}
                >
                  I Agree & Continue
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};