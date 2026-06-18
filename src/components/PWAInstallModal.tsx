import React from 'react';
import { Theme } from '../types';
import { X, Smartphone, ArrowDown, Share2, PlusSquare, CheckCircle2 } from 'lucide-react';

interface PWAInstallModalProps {
  onClose: () => void;
  theme: Theme;
}

export const PWAInstallModal: React.FC<PWAInstallModalProps> = ({ onClose, theme }) => {
  const isDark = theme === 'dark';

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className={`w-full max-w-md rounded-2xl shadow-2xl overflow-hidden flex flex-col border transition-colors ${
        isDark ? 'bg-slate-900 border-blue-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
      }`}>
        {/* Header */}
        <div className={`p-4 flex justify-between items-center shadow-md border-b ${
          isDark ? 'bg-blue-950 border-blue-800 text-white' : 'bg-emerald-800 border-emerald-700 text-white'
        }`}>
          <div className="flex items-center space-x-2">
            <Smartphone size={22} className={isDark ? 'text-emerald-400' : 'text-amber-300'} />
            <div>
              <h2 className="font-black text-sm uppercase tracking-wider text-white">Install Android Shortcut</h2>
              <p className={`text-[10px] font-medium ${isDark ? 'text-amber-300' : 'text-emerald-200'}`}>Get the Native Mobile App Experience</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className={`p-1 rounded-full transition-colors border ${
              isDark ? 'bg-blue-900 hover:bg-blue-800 text-slate-300 border-blue-700' : 'bg-emerald-700 hover:bg-emerald-600 text-white border-emerald-600'
            }`}
          >
            <X size={18} />
          </button>
        </div>

        {/* Content Body */}
        <div className={`p-5 space-y-5 ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
          <div className="text-center space-y-2">
            <div className={`w-16 h-16 font-black text-3xl rounded-2xl flex items-center justify-center mx-auto shadow-lg border ${
              isDark ? 'bg-amber-400 text-slate-950 border-amber-200' : 'bg-amber-400 text-emerald-950 border-emerald-800'
            }`}>
              OW
            </div>
            <h3 className={`font-black text-base ${isDark ? 'text-white' : 'text-slate-900'}`}>OgaWork Naija App</h3>
            <p className={`text-xs max-w-xs mx-auto leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              Add OgaWork to your Android or iOS Home Screen for instant access, offline caching, and full-screen mobile performance.
            </p>
          </div>

          {/* Android Instructions */}
          <div className={`p-4 rounded-xl space-y-3 ${
            isDark ? 'bg-blue-950/60 border-blue-800/80 shadow-inner' : 'bg-slate-50 border border-slate-200'
          }`}>
            <h4 className={`text-xs font-bold uppercase flex items-center gap-1 border-b pb-2 ${isDark ? 'text-emerald-400 border-blue-800' : 'text-emerald-900 border-slate-200'}`}>
              <ArrowDown size={16} /> Android Installation Guide (Chrome)
            </h4>
            <ol className={`text-xs space-y-2.5 list-decimal list-inside ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              <li>Tap the <strong className={isDark ? 'text-white' : 'text-slate-900'}>3-dots menu</strong> (⋮) in the top-right corner of your Chrome browser.</li>
              <li>Select <strong className={`px-1.5 py-0.5 rounded shadow inline-flex items-center gap-1 font-bold ${isDark ? 'text-slate-950 bg-emerald-400' : 'text-slate-900 bg-white border border-slate-200'}`}><PlusSquare size={12} /> Add to Home screen</strong> or <strong className={isDark ? 'text-white font-bold' : 'text-slate-900 font-bold'}>Install App</strong>.</li>
              <li>Confirm the prompt by tapping <strong className={isDark ? 'text-white font-bold' : 'text-slate-900 font-bold'}>Add</strong>.</li>
              <li>An app shortcut will appear on your Android desktop instantly!</li>
            </ol>
          </div>

          {/* iOS Instructions */}
          <div className={`p-4 rounded-xl space-y-3 ${
            isDark ? 'bg-blue-950/60 border-blue-800/80 shadow-inner' : 'bg-slate-50 border border-slate-200'
          }`}>
            <h4 className={`text-xs font-bold uppercase flex items-center gap-1 border-b pb-2 ${isDark ? 'text-amber-400 border-blue-800' : 'text-blue-900 border-slate-200'}`}>
              <Share2 size={16} /> iOS Installation Guide (Safari)
            </h4>
            <ol className={`text-xs space-y-2.5 list-decimal list-inside ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              <li>Tap the <strong className={isDark ? 'text-white' : 'text-slate-900'}>Share button</strong> <span className={`inline-block p-0.5 rounded ${isDark ? 'border border-blue-700 bg-blue-900 text-white' : 'border border-slate-300 bg-white text-slate-800'}`}>⇡</span> at the bottom of Safari.</li>
              <li>Scroll down and select <strong className={`px-1.5 py-0.5 rounded shadow inline-flex items-center gap-1 font-bold ${isDark ? 'text-slate-950 bg-amber-400' : 'text-slate-900 bg-white border border-slate-200'}`}><PlusSquare size={12} /> Add to Home Screen</strong>.</li>
              <li>Tap <strong className={isDark ? 'text-white font-bold' : 'text-slate-900 font-bold'}>Add</strong> in the top right corner.</li>
            </ol>
          </div>

          {/* PWA Benefits */}
          <div className={`p-3 rounded-xl flex items-center justify-between text-xs border ${
            isDark ? 'bg-emerald-950 border-emerald-800 text-slate-200 shadow-inner' : 'bg-emerald-50 border-emerald-200 text-emerald-900'
          }`}>
            <div className="flex items-center space-x-2">
              <CheckCircle2 size={18} className={isDark ? 'text-emerald-400 shrink-0' : 'text-emerald-700 shrink-0'} />
              <span className={`font-bold ${isDark ? 'text-white' : 'text-emerald-950'}`}>Uses zero storage & updates automatically!</span>
            </div>
            <button
              onClick={onClose}
              className={`px-4 py-1.5 rounded-lg font-bold shadow border ${
                isDark ? 'bg-emerald-600 hover:bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-emerald-700 hover:bg-emerald-800 text-white border-emerald-700'
              }`}
            >
              Got it
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
