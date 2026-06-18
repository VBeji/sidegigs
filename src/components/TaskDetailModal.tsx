import React, { useState } from 'react';
import { Task, User, Category, Theme } from '../types';
import { X, MapPin, ShieldCheck, Clock, CheckCircle2, AlertCircle, ArrowRight, Upload, DollarSign } from 'lucide-react';

interface TaskDetailModalProps {
  task: Task | null;
  categories: Category[];
  currentUser: User;
  onClose: () => void;
  onDirectAccept: (task: Task) => void;
  onOpenBargain: (task: Task) => void;
  onAcceptBargainOffer: (taskId: string, offerId: string) => void;
  onSubmitCompletionProof: (taskId: string, note: string) => void;
  onReleaseEscrow: (taskId: string) => void;
  onDisputeTask: (taskId: string, reason: string) => void;
  theme: Theme;
}

export const TaskDetailModal: React.FC<TaskDetailModalProps> = ({
  task,
  categories,
  currentUser,
  onClose,
  onDirectAccept,
  onOpenBargain,
  onAcceptBargainOffer,
  onSubmitCompletionProof,
  onReleaseEscrow,
  onDisputeTask,
  theme
}) => {
  if (!task) return null;

  const [proofNote, setProofNote] = useState('');
  const [disputeReason, setDisputeReason] = useState('');
  const [showDisputeInput, setShowDisputeInput] = useState(false);

  const categoryObj = categories.find(c => c.id === task.category);
  const isPoster = currentUser.id === task.posterId;
  const isAssignedArtisan = currentUser.id === task.assignedArtisanId;
  const hasMyBargain = task.bargainOffers.some(b => b.artisanId === currentUser.id);
  const isDark = theme === 'dark';

  const [confirmLocation, setConfirmLocation] = useState(false);

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className={`w-full max-w-md rounded-t-2xl sm:rounded-2xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col border transition-colors ${
        isDark ? 'bg-slate-900 border-blue-900 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
      }`}>
        {/* Header */}
        <div className={`p-4 border-b flex justify-between items-center sticky top-0 z-10 ${
          isDark ? 'bg-slate-950 border-blue-800' : 'bg-white border-slate-200'
        }`}>
          <div>
            <span className={`text-[10px] font-bold text-white px-2 py-0.5 rounded ${categoryObj?.color || 'bg-slate-500'}`}>
              {categoryObj?.name || task.category}
            </span>
            <h2 className={`text-base font-black mt-1 line-clamp-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>{task.title}</h2>
          </div>
          <button 
            onClick={onClose}
            className={`p-1.5 rounded-full transition-colors border ${
              isDark ? 'bg-blue-950 hover:bg-blue-900 text-slate-300 border-blue-800' : 'bg-slate-100 hover:bg-slate-200 text-slate-600 border-slate-200'
            }`}
          >
            <X size={18} />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 space-y-4 flex-1">
          {/* Budget & Escrow status */}
          <div className={`border rounded-xl p-3 flex justify-between items-center ${
            isDark ? 'bg-blue-950/80 border-blue-800 shadow-inner' : 'bg-emerald-50 border-emerald-200'
          }`}>
            <div>
              <p className={`text-[11px] uppercase font-bold tracking-wider ${isDark ? 'text-emerald-400' : 'text-emerald-800'}`}>Escrow Secured Budget</p>
              <p className={`text-2xl font-black ${isDark ? 'text-white' : 'text-emerald-950'}`}>₦{task.budget.toLocaleString()}</p>
            </div>
            <div className="text-right">
              <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-lg shadow ${
                isDark ? 'bg-emerald-600 text-slate-950' : 'bg-emerald-600 text-white'
              }`}>
                <CheckCircle2 size={12} /> Escrow Locked
              </span>
              <p className="text-[10px] text-slate-400 mt-1">Guaranteed Payout</p>
            </div>
          </div>

          {/* Description */}
          <div>
            <h4 className={`text-xs font-bold uppercase mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Task Description</h4>
            <p className={`text-xs p-3 rounded-lg border leading-relaxed ${
              isDark ? 'bg-slate-950 text-slate-200 border-blue-900/60 shadow-inner' : 'bg-slate-50 text-slate-700 border-slate-100'
            }`}>
              {task.description}
            </p>
          </div>

          {/* Location & Poster Card */}
          <div className="grid grid-cols-2 gap-3">
            <div className={`p-3 rounded-lg border ${
              isDark ? 'bg-slate-950 border-blue-900/60 shadow-inner' : 'bg-slate-50 border-slate-100'
            }`}>
              <p className={`text-[10px] font-bold uppercase flex items-center gap-1 mb-1 ${isDark ? 'text-amber-400' : 'text-slate-500'}`}>
                <MapPin size={12} className="text-amber-500" /> Location
              </p>
              <p className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>{task.location}</p>
              {task.distance && <p className="text-[10px] text-slate-400 mt-0.5">{task.distance}</p>}
            </div>

            <div className={`p-3 rounded-lg border ${
              isDark ? 'bg-slate-950 border-blue-900/60 shadow-inner' : 'bg-slate-50 border-slate-100'
            }`}>
              <p className={`text-[10px] font-bold uppercase flex items-center gap-1 mb-1 ${isDark ? 'text-emerald-400' : 'text-slate-500'}`}>
                <Clock size={12} className={isDark ? 'text-emerald-400' : 'text-blue-600'} /> Posted By
              </p>
              <div className="flex items-center space-x-1.5">
                <img src={task.posterAvatar} alt={task.posterName} className="w-5 h-5 rounded-full object-cover border border-slate-300" />
                <span className={`text-xs font-bold truncate ${isDark ? 'text-white' : 'text-slate-800'}`}>{task.posterName.split(' ')[0]}</span>
                {task.posterVerified && (
                  <span title="NIN/BVN Verified" className="inline-flex">
                    <ShieldCheck size={13} className={isDark ? 'text-emerald-400' : 'text-emerald-600'} />
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Assigned Artisan details if assigned */}
          {task.assignedArtisanId && (
            <div className={`border rounded-xl p-3 shadow-md ${
              isDark ? 'bg-blue-950 border-blue-800' : 'bg-blue-50 border-blue-200'
            }`}>
              <h4 className={`text-xs font-bold uppercase mb-2 flex items-center gap-1 ${isDark ? 'text-white' : 'text-blue-900'}`}>
                <CheckCircle2 size={14} className={isDark ? 'text-emerald-400' : 'text-blue-600'} /> Assigned Artisan / Professional
              </h4>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <img src={task.assignedArtisanAvatar} alt={task.assignedArtisanName} className="w-8 h-8 rounded-full object-cover border border-amber-400" />
                  <div>
                    <p className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{task.assignedArtisanName}</p>
                    <p className={`text-[10px] font-medium ${isDark ? 'text-amber-300' : 'text-blue-700'}`}>Commitment Fee Paid: ₦{task.commitmentFeePaid?.toLocaleString()}</p>
                  </div>
                </div>
                {isPoster && task.assignedArtisanPhone && (
                  <a 
                    href={`tel:${task.assignedArtisanPhone}`}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold shadow transition-colors border ${
                      isDark ? 'bg-emerald-600 hover:bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-blue-600 hover:bg-blue-700 text-white border-blue-600'
                    }`}
                  >
                    Call Artisan
                  </a>
                )}
              </div>
            </div>
          )}

          {/* Completion Proof section */}
          {task.completionProof && (
            <div className={`border rounded-xl p-3 space-y-2 ${
              isDark ? 'bg-blue-950/60 border-blue-800 shadow-inner' : 'bg-slate-50 border-slate-200'
            }`}>
              <h4 className={`text-xs font-bold uppercase flex items-center gap-1 ${isDark ? 'text-white' : 'text-slate-800'}`}>
                <CheckCircle2 size={14} className={isDark ? 'text-emerald-400' : 'text-emerald-600'} /> Completion Proof Submitted
              </h4>
              <p className={`text-xs p-2.5 rounded-lg border italic ${
                isDark ? 'bg-slate-950 text-slate-200 border-blue-900' : 'bg-white text-slate-700 border-slate-100'
              }`}>
                "{task.completionProof.note}"
              </p>
              <img 
                src={task.completionProof.photoUrl} 
                alt="Proof" 
                className={`w-full h-36 object-cover rounded-lg border shadow ${isDark ? 'border-blue-800' : 'border-slate-200'}`}
              />
              <p className={`text-[10px] text-right font-bold ${isDark ? 'text-emerald-400' : 'text-slate-500'}`}>✓ Verified GPS & Submitted {task.completionProof.submittedAt}</p>
            </div>
          )}

          {/* Bargain Offers Section */}
          {task.status === 'open' && task.bargainOffers.length > 0 && (
            <div className={`border rounded-xl p-3 space-y-3 ${
              isDark ? 'border-amber-500/40 bg-amber-950/40 shadow-inner' : 'border-amber-200 bg-amber-50/50'
            }`}>
              <h4 className={`text-xs font-bold uppercase flex items-center gap-1 ${isDark ? 'text-amber-400' : 'text-amber-900'}`}>
                <DollarSign size={14} /> Active Bargain Offers ({task.bargainOffers.length})
              </h4>
              {task.bargainOffers.map(offer => (
                <div key={offer.id} className={`p-3 rounded-lg border shadow-md flex flex-col space-y-2 ${
                  isDark ? 'bg-slate-950 border-amber-500/30' : 'bg-white border-amber-200'
                }`}>
                  <div className="flex justify-between items-start">
                    <div className="flex items-center space-x-2">
                      <img src={offer.artisanAvatar} alt={offer.artisanName} className="w-7 h-7 rounded-full object-cover border border-slate-300" />
                      <div>
                        <p className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{offer.artisanName}</p>
                        <p className={`text-[10px] ${isDark ? 'text-amber-400' : 'text-slate-500'}`}>Rating: ⭐ {offer.artisanRating}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-xs font-black ${isDark ? 'text-amber-400' : 'text-amber-700'}`}>₦{offer.proposedAmount.toLocaleString()}</p>
                      <p className="text-[10px] text-slate-400">{offer.createdAt}</p>
                    </div>
                  </div>
                  <p className={`text-xs p-2 rounded border ${
                    isDark ? 'bg-blue-950/40 text-slate-300 border-blue-900/60' : 'bg-amber-50/40 text-slate-600 border-amber-100'
                  }`}>
                    "{offer.note}"
                  </p>
                  {isPoster && (
                    <button
                      onClick={() => {
                        onAcceptBargainOffer(task.id, offer.id);
                        onClose();
                      }}
                      className={`w-full py-1.5 rounded-lg text-xs font-bold shadow transition-colors flex items-center justify-center gap-1 border ${
                        isDark ? 'bg-emerald-600 hover:bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600'
                      }`}
                    >
                      Accept Counter-Offer (₦{offer.proposedAmount.toLocaleString()})
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Action forms for Artisan submitting proof */}
          {task.status === 'assigned' && isAssignedArtisan && !task.completionProof && (
            <div className={`border rounded-xl p-4 space-y-3 shadow-lg ${
              isDark ? 'bg-blue-950 border-blue-800' : 'bg-blue-50 border-blue-200'
            }`}>
              <h4 className={`text-xs font-bold uppercase flex items-center gap-1 ${isDark ? 'text-white' : 'text-blue-950'}`}>
                <Upload size={14} className={isDark ? 'text-amber-400' : 'text-blue-600'} /> Submit Completion Proof
              </h4>
              <p className={`text-[11px] ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                Upload photo proof or write a detailed note to request escrow release from the poster.
              </p>
              <textarea
                value={proofNote}
                onChange={(e) => setProofNote(e.target.value)}
                placeholder="E.g. I have delivered the 10 litres of fuel to your gate security man. Please confirm."
                className={`w-full p-2.5 text-xs border rounded-xl focus:outline-none focus:ring-2 ${
                  isDark ? 'bg-slate-900 border-blue-800 focus:ring-emerald-400 text-white font-medium' : 'bg-white border-blue-300 focus:ring-blue-500 text-slate-800'
                }`}
                rows={3}
              />

              {/* Location confirmation checkbox */}
              <div className={`flex items-start space-x-2 p-2.5 rounded-xl border ${
                isDark ? 'bg-slate-950 border-blue-900/80' : 'bg-white border-blue-200'
              }`}>
                <input
                  type="checkbox"
                  id="confirm-loc"
                  checked={confirmLocation}
                  onChange={(e) => setConfirmLocation(e.target.checked)}
                  className={`mt-0.5 rounded cursor-pointer ${isDark ? 'border-slate-700 text-emerald-500 focus:ring-emerald-400' : 'border-slate-300 text-blue-600 focus:ring-blue-50'} w-4 h-4`}
                />
                <label htmlFor="confirm-loc" className={`text-xs cursor-pointer select-none ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  I confirm that I am currently at the agreed task location (<strong className={isDark ? 'text-amber-400' : 'text-slate-900'}>{task.location}</strong>) and authorize GPS check-in verification.
                </label>
              </div>

              <button
                onClick={() => {
                  if (!proofNote.trim()) {
                    alert('Please enter a completion note');
                    return;
                  }
                  if (!confirmLocation) {
                    alert('Please confirm your current GPS location before submitting completion proof.');
                    return;
                  }
                  onSubmitCompletionProof(task.id, proofNote);
                  onClose();
                }}
                className={`w-full py-2.5 rounded-xl text-xs font-bold shadow transition-colors border ${
                  isDark ? 'bg-emerald-600 hover:bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-blue-600 hover:bg-blue-700 text-white border-blue-600'
                }`}
              >
                Submit Proof & Request Payout
              </button>
            </div>
          )}

          {/* Action forms for Poster releasing escrow or disputing */}
          {task.status === 'assigned' && isPoster && (
            <div className="space-y-3 pt-2">
              <div className="flex space-x-2">
                <button
                  onClick={() => {
                    onReleaseEscrow(task.id);
                    onClose();
                  }}
                  className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold shadow-lg transition-all flex items-center justify-center gap-1 border ${
                    isDark ? 'bg-emerald-600 hover:bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600'
                  }`}
                >
                  <CheckCircle2 size={16} /> Release Escrow Payout
                </button>
                <button
                  onClick={() => setShowDisputeInput(!showDisputeInput)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 border ${
                    isDark ? 'bg-red-950 hover:bg-red-900 text-red-400 border-red-800' : 'bg-red-100 hover:bg-red-200 text-red-800 border-red-200'
                  }`}
                >
                  <AlertCircle size={16} /> Dispute
                </button>
              </div>

              {showDisputeInput && (
                <div className={`border rounded-xl p-3 space-y-2 animate-fade-in shadow-inner ${
                  isDark ? 'bg-red-950/80 border-red-800' : 'bg-red-50 border-red-200'
                }`}>
                  <p className={`text-xs font-bold ${isDark ? 'text-red-400' : 'text-red-900'}`}>File a Dispute</p>
                  <textarea
                    value={disputeReason}
                    onChange={(e) => setDisputeReason(e.target.value)}
                    placeholder="E.g. Artisan brought wrong fuel quantity / Room was not cleaned properly"
                    className={`w-full p-2.5 text-xs border rounded-xl focus:outline-none focus:ring-2 ${
                      isDark ? 'bg-slate-900 border-red-800 focus:ring-red-400 text-white font-medium' : 'bg-white border-red-300 focus:ring-red-500 text-slate-800'
                    }`}
                    rows={2}
                  />
                  <button
                    onClick={() => {
                      if (!disputeReason.trim()) {
                        alert('Please state a dispute reason');
                        return;
                      }
                      onDisputeTask(task.id, disputeReason);
                      onClose();
                    }}
                    className={`w-full py-2 rounded-xl text-xs font-bold shadow transition-colors border ${
                      isDark ? 'bg-red-600 hover:bg-red-500 text-white border-red-400' : 'bg-red-600 hover:bg-red-700 text-white border-red-600'
                    }`}
                  >
                    Submit Dispute to Admin Escrow Team
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer actions for Open Task */}
        {task.status === 'open' && !isPoster && (
          <div className={`p-4 border-t flex items-center space-x-2 sticky bottom-0 ${
            isDark ? 'border-blue-800 bg-slate-950' : 'border-slate-200 bg-slate-50'
          }`}>
            <button
              onClick={() => {
                onOpenBargain(task);
                onClose();
              }}
              disabled={hasMyBargain}
              className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition-colors border ${
                hasMyBargain 
                  ? (isDark ? 'bg-amber-950 text-amber-500 border-amber-900 cursor-not-allowed' : 'bg-amber-50 text-amber-800 border-amber-200 cursor-not-allowed') 
                  : (isDark ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 border-amber-400 shadow-sm' : 'bg-amber-100 hover:bg-amber-200 text-amber-950 border-amber-300 shadow-sm')
              }`}
            >
              {hasMyBargain ? 'Bargain Offer Sent' : 'Bargain Price'}
            </button>
            <button
              onClick={() => {
                onDirectAccept(task);
                onClose();
              }}
              className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition-colors shadow-lg flex items-center justify-center gap-1 border ${
                isDark ? 'bg-emerald-600 hover:bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600'
              }`}
            >
              Accept Job Now <ArrowRight size={14} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
