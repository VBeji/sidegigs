import React, { useState } from 'react';
import { Task, Theme } from '../types';
import { X, MessageSquare, DollarSign, Send } from 'lucide-react';

interface BargainModalProps {
  task: Task | null;
  onClose: () => void;
  onSubmitBargain: (taskId: string, proposedAmount: number, note: string) => void;
  theme: Theme;
}

export const BargainModal: React.FC<BargainModalProps> = ({ task, onClose, onSubmitBargain, theme }) => {
  if (!task) return null;

  const [proposedAmountStr, setProposedAmountStr] = useState((task.budget + 1000).toString());
  const [note, setNote] = useState('');

  const proposedAmount = parseFloat(proposedAmountStr) || 0;
  const isDark = theme === 'dark';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!proposedAmount || proposedAmount <= task.budget) {
      alert('Proposed amount should be higher than the initial budget if you are bargaining.');
      return;
    }
    if (!note.trim()) {
      alert('Please provide a reason for the bargain (e.g. transport cost, queue time).');
      return;
    }

    onSubmitBargain(task.id, proposedAmount, note);
    onClose();
    alert('Bargain offer submitted successfully! The poster will review your counter-offer.');
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className={`w-full max-w-md rounded-2xl shadow-2xl overflow-hidden flex flex-col border transition-colors ${
        isDark ? 'bg-slate-900 border-blue-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
      }`}>
        {/* Header */}
        <div className={`p-4 flex justify-between items-center border-b ${
          isDark ? 'bg-amber-500 text-slate-950 border-amber-400' : 'bg-amber-500 text-emerald-950 border-amber-600'
        }`}>
          <div className="flex items-center space-x-2">
            <MessageSquare size={20} />
            <div>
              <h2 className="font-black text-sm uppercase tracking-wider">Bargain / Counter-Offer</h2>
              <p className="text-[10px] font-medium opacity-90">Negotiate price with the job poster</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          {/* Current Budget Summary */}
          <div className={`border rounded-xl p-3 flex justify-between items-center text-xs ${
            isDark ? 'bg-blue-950/60 border-blue-800 shadow-inner' : 'bg-slate-50 border-slate-200'
          }`}>
            <span className={isDark ? 'text-slate-300' : 'text-slate-700'}>Initial Task Budget:</span>
            <span className={`font-black text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>₦{task.budget.toLocaleString()}</span>
          </div>

          {/* Proposed Amount Input */}
          <div>
            <label className={`block text-xs font-bold uppercase mb-1 flex items-center gap-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              <DollarSign size={14} className={isDark ? 'text-amber-400' : 'text-amber-600'} /> Your Proposed Amount (₦)
            </label>
            <input
              type="number"
              value={proposedAmountStr}
              onChange={(e) => setProposedAmountStr(e.target.value)}
              placeholder="E.g. 7000"
              min={task.budget + 500}
              step="500"
              className={`w-full p-2.5 text-xs rounded-xl focus:outline-none focus:ring-2 font-black ${
                isDark ? 'bg-slate-950 border border-blue-800 focus:ring-emerald-400 text-amber-400 shadow-inner' : 'bg-white border border-slate-300 focus:ring-amber-500 text-slate-900'
              }`}
              required
            />
            <p className="text-[10px] text-slate-400 mt-1">Must be higher than initial budget. State why below.</p>
          </div>

          {/* Note / Justification */}
          <div>
            <label className={`block text-xs font-bold uppercase mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Reason for Bargain</label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="E.g. Bros, fuel queue is very long today at NNPC. Add ₦2,000 make I rush go get am now now."
              className={`w-full p-2.5 text-xs rounded-xl focus:outline-none focus:ring-2 font-medium ${
                isDark ? 'bg-slate-950 border border-blue-800 focus:ring-emerald-400 text-white shadow-inner' : 'bg-white border border-slate-300 focus:ring-amber-500 text-slate-900'
              }`}
              rows={3}
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className={`w-full py-3 rounded-xl text-xs font-bold shadow-lg transition-all flex items-center justify-center gap-1.5 border ${
              isDark ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 border-amber-300' : 'bg-amber-500 hover:bg-amber-600 text-emerald-950 border-amber-600'
            }`}
          >
            <Send size={16} /> Submit Counter-Offer
          </button>
        </form>
      </div>
    </div>
  );
};
