import React, { useState } from 'react';
import { Category, User, Theme } from '../types';
import { Wallet, PlusCircle } from 'lucide-react';

interface PostTaskModalProps {
  categories: Category[];
  currentUser: User;
  onPostTask: (taskData: { title: string; category: string; description: string; location: string; budget: number }) => void;
  onGoToWallet: () => void;
  theme: Theme;
}

export const PostTaskModal: React.FC<PostTaskModalProps> = ({ categories, currentUser, onPostTask, onGoToWallet, theme }) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(categories[0]?.id || 'errands');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState(currentUser.location || '');
  const [budgetStr, setBudgetStr] = useState('');
  const [confirmLocation, setConfirmLocation] = useState(false);
  const [detectingLocation, setDetectingLocation] = useState(false);

  // Auto-detect location on mount
  React.useEffect(() => {
    if (!location && navigator.geolocation) {
      setDetectingLocation(true);
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          try {
            const res = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${pos.coords.latitude}&lon=${pos.coords.longitude}&format=json`);
            const data = await res.json();
            const city = data.address?.city || data.address?.town || data.address?.state || '';
            const area = data.address?.suburb || data.address?.neighbourhood || data.address?.county || '';
            const detected = area ? `${area}, ${city}` : city;
            if (detected) setLocation(detected);
          } catch { /* fallback to user profile location */ }
          setDetectingLocation(false);
        },
        () => { setDetectingLocation(false); },
        { timeout: 5000 }
      );
    }
  }, []);

  const budget = parseFloat(budgetStr) || 0;
  const platformCommission = Math.round(budget * 0.05); // 5% poster escrow fee
  const totalRequired = budget + platformCommission;
  const hasEnoughBalance = currentUser.walletBalance >= totalRequired;
  const isDark = theme === 'dark';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim() || !location.trim() || budget <= 0) {
      alert('Please fill out all fields and enter a valid budget.');
      return;
    }
    if (!confirmLocation) {
      alert('Please check the box to confirm your task location before posting.');
      return;
    }

    if (!hasEnoughBalance) {
      alert('Insufficient wallet balance to secure escrow for this job. Please fund your wallet.');
      return;
    }

    onPostTask({
      title,
      category,
      description,
      location,
      budget
    });

    // Reset form
    setTitle('');
    setDescription('');
    setBudgetStr('');
    setConfirmLocation(false);
  };

  return (
    <div className={`rounded-2xl shadow-2xl border p-4 max-w-md mx-auto mb-20 animate-fade-in transition-colors ${
      isDark ? 'bg-slate-900 border-blue-900/60 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
    }`}>
      <div className={`flex items-center space-x-2 pb-3 mb-4 border-b ${isDark ? 'border-blue-800' : 'border-slate-100'}`}>
        <PlusCircle className={isDark ? 'text-emerald-400' : 'text-emerald-700'} size={22} />
        <div>
          <h2 className={`font-black text-base ${isDark ? 'text-white' : 'text-slate-900'}`}>Post a New Task / Job</h2>
          <p className={`text-xs font-medium ${isDark ? 'text-amber-300' : 'text-slate-500'}`}>Escrow secured to attract top verified artisans</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Title */}
        <div>
          <label className={`block text-xs font-bold uppercase mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Task Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="E.g. Clean 2-bedroom flat / Get 10L fuel at NNPC"
            className={`w-full p-2.5 text-xs rounded-xl focus:outline-none focus:ring-2 font-medium ${
              isDark ? 'bg-slate-950 border border-blue-800 focus:ring-emerald-400 text-white shadow-inner' : 'bg-slate-50 border border-slate-200 focus:ring-emerald-500 text-slate-900'
            }`}
            required
          />
        </div>

        {/* Category Selection Dropdown */}
        <div>
          <label className={`block text-xs font-bold uppercase mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Select Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={`w-full p-2.5 text-xs rounded-xl focus:outline-none focus:ring-2 font-bold cursor-pointer ${
              isDark ? 'bg-slate-950 border border-blue-800 focus:ring-emerald-400 text-white shadow-inner' : 'bg-slate-50 border border-slate-200 focus:ring-emerald-500 text-slate-900'
            }`}
          >
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id} className={isDark ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* Description */}
        <div>
          <label className={`block text-xs font-bold uppercase mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Task Description & Requirements</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Provide clear details, address directions, or specific tools needed by the artisan..."
            className={`w-full p-2.5 text-xs rounded-xl focus:outline-none focus:ring-2 font-medium ${
              isDark ? 'bg-slate-950 border border-blue-800 focus:ring-emerald-400 text-white shadow-inner' : 'bg-slate-50 border border-slate-200 focus:ring-emerald-500 text-slate-900'
            }`}
            rows={3}
            required
          />
        </div>

        {/* Location */}
        <div>
          <label className={`block text-xs font-bold uppercase mb-1 flex items-center gap-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Task Location / Area {detectingLocation && <span className="text-[9px] text-amber-500 font-normal animate-pulse">📍 Detecting...</span>}
          </label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="E.g. Lekki Phase 1, Lagos / Ikeja GRA"
            className={`w-full p-2.5 text-xs rounded-xl focus:outline-none focus:ring-2 font-medium ${
              isDark ? 'bg-slate-950 border border-blue-800 focus:ring-emerald-400 text-white shadow-inner' : 'bg-slate-50 border border-slate-200 focus:ring-emerald-500 text-slate-900'
            }`}
            required
          />
        </div>

        {/* Location Confirmation Checkbox */}
        <div className={`flex items-start space-x-2 p-2.5 rounded-xl border ${
          isDark ? 'bg-blue-950/60 border-blue-800/80' : 'bg-amber-50 border-amber-200'
        }`}>
          <input
            type="checkbox"
            id="confirm-post-loc"
            checked={confirmLocation}
            onChange={(e) => setConfirmLocation(e.target.checked)}
            className={`mt-0.5 rounded cursor-pointer ${isDark ? 'border-slate-700 text-emerald-500 focus:ring-emerald-400' : 'border-slate-300 text-amber-600 focus:ring-amber-500'} w-4 h-4`}
          />
          <label htmlFor="confirm-post-loc" className={`text-xs cursor-pointer select-none ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            I confirm that this is the correct, verifiable physical location (<strong className={isDark ? 'text-amber-400' : 'text-slate-900'}>{location || 'Lekki Phase 1, Lagos'}</strong>) where the professional will meet me or complete the task.
          </label>
        </div>

        {/* Budget */}
        <div>
          <label className={`block text-xs font-bold uppercase mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Budget Amount (₦)</label>
          <div className="relative">
            <span className={`absolute left-3 top-2.5 text-xs font-extrabold ${isDark ? 'text-amber-400' : 'text-slate-400'}`}>₦</span>
            <input
              type="number"
              value={budgetStr}
              onChange={(e) => setBudgetStr(e.target.value)}
              placeholder="5000"
              min="500"
              step="500"
              className={`w-full p-2.5 pl-8 text-xs rounded-xl focus:outline-none focus:ring-2 font-black ${
                isDark ? 'bg-slate-950 border border-blue-800 focus:ring-emerald-400 text-amber-400 shadow-inner' : 'bg-slate-50 border border-slate-200 focus:ring-emerald-500 text-slate-900'
              }`}
              required
            />
          </div>
          <p className="text-[10px] text-slate-400 mt-1">Artisans can bargain if they feel this amount is low.</p>
        </div>

        {/* Escrow Lock Summary (Commission Hidden) */}
        <div className={`border rounded-xl p-3 space-y-2 ${
          isDark ? 'bg-blue-950 border-blue-800 shadow-inner' : 'bg-slate-50 border-slate-200'
        }`}>
          <div className={`flex justify-between text-xs font-bold ${isDark ? 'text-emerald-400' : 'text-emerald-900'}`}>
            <span>Total Escrow Secured Budget:</span>
            <span className={`text-sm font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>₦{totalRequired.toLocaleString()}</span>
          </div>

          {/* Balance check alert */}
          <div className={`p-2.5 rounded-lg border text-xs flex items-center justify-between ${
            hasEnoughBalance 
              ? (isDark ? 'bg-emerald-950/80 border-emerald-800 text-emerald-300' : 'bg-emerald-50 border-emerald-200 text-emerald-800') 
              : (isDark ? 'bg-red-950/80 border-red-800 text-red-300' : 'bg-red-50 border-red-200 text-red-800')
          }`}>
            <div className="flex items-center space-x-1.5">
              <Wallet size={16} className={`shrink-0 ${isDark ? 'text-amber-400' : ''}`} />
              <span>Your Wallet Balance: <strong className={isDark ? 'text-white' : 'text-slate-900'}>₦{currentUser.walletBalance.toLocaleString()}</strong></span>
            </div>
            {!hasEnoughBalance && (
              <button
                type="button"
                onClick={onGoToWallet}
                className={`text-white px-2 py-1 rounded text-[10px] font-bold shadow border ${
                  isDark ? 'bg-red-600 hover:bg-red-500 border-red-400' : 'bg-red-600 hover:bg-red-700 border-red-600'
                }`}
              >
                Fund Wallet
              </button>
            )}
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={!hasEnoughBalance || budget <= 0 || !confirmLocation}
          className={`w-full py-3 rounded-xl text-xs font-bold shadow-lg transition-all flex items-center justify-center gap-1 ${
            hasEnoughBalance && budget > 0 && confirmLocation
              ? (isDark ? 'bg-emerald-600 hover:bg-emerald-500 text-slate-950 cursor-pointer border border-emerald-400' : 'bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer') 
              : (isDark ? 'bg-blue-950 text-slate-500 cursor-not-allowed border border-blue-900' : 'bg-slate-300 text-slate-500 cursor-not-allowed')
          }`}
        >
          <PlusCircle size={16} /> Secure Escrow & Post Task
        </button>
      </form>
    </div>
  );
};
