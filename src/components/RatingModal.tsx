import React, { useState } from 'react';
import { Theme } from '../types';
import { Star, X, Send } from 'lucide-react';

interface RatingModalProps {
  taskTitle: string;
  revieweeName: string;
  revieweeAvatar: string;
  theme: Theme;
  onSubmit: (rating: number, comment: string) => void;
  onClose: () => void;
}

export const RatingModal: React.FC<RatingModalProps> = ({ taskTitle, revieweeName, revieweeAvatar, theme, onSubmit, onClose }) => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState('');
  const isDark = theme === 'dark';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) { alert('Please select a star rating.'); return; }
    onSubmit(rating, comment);
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in" onClick={onClose}>
      <div onClick={e => e.stopPropagation()} className={`w-full max-w-sm rounded-2xl shadow-2xl border p-5 space-y-4 transition-colors ${
        isDark ? 'bg-slate-900 border-blue-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
      }`}>
        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <h3 className={`font-black text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>Rate & Review</h3>
            <p className={`text-[10px] mt-0.5 ${isDark ? 'text-amber-300' : 'text-slate-500'}`}>Task: {taskTitle}</p>
          </div>
          <button onClick={onClose} className={`p-1 rounded-lg ${isDark ? 'hover:bg-blue-900 text-slate-400' : 'hover:bg-slate-100 text-slate-500'}`}>
            <X size={16} />
          </button>
        </div>

        {/* Reviewee */}
        <div className="flex items-center gap-3">
          <img src={revieweeAvatar} alt={revieweeName} className="w-10 h-10 rounded-full border-2 border-emerald-500 object-cover" />
          <div>
            <p className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{revieweeName}</p>
            <p className={`text-[10px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>How was their service?</p>
          </div>
        </div>

        {/* Star Rating */}
        <div className="flex items-center justify-center gap-1 py-2">
          {[1,2,3,4,5].map(star => (
            <button key={star} type="button"
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(0)}
              onClick={() => setRating(star)}
              className="p-1 transition-transform hover:scale-125"
            >
              <Star size={28} className={`transition-colors ${
                star <= (hover || rating) ? 'text-amber-400 fill-amber-400' : (isDark ? 'text-slate-700' : 'text-slate-300')
              }`} />
            </button>
          ))}
        </div>
        <p className={`text-center text-[11px] font-bold ${isDark ? 'text-amber-400' : 'text-amber-700'}`}>
          {rating === 0 ? 'Tap a star' : ['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][rating]}
        </p>

        {/* Comment */}
        <form onSubmit={handleSubmit} className="space-y-3">
          <textarea value={comment} onChange={e => setComment(e.target.value)} rows={3}
            placeholder="Leave a comment about their work (optional)..."
            className={`w-full p-2.5 text-xs rounded-xl focus:outline-none focus:ring-2 font-medium border ${
              isDark ? 'bg-slate-950 border-blue-800 focus:ring-emerald-400 text-white' : 'bg-slate-50 border-slate-200 focus:ring-emerald-500 text-slate-900'
            }`} />
          <button type="submit" disabled={rating === 0}
            className={`w-full py-2.5 rounded-xl text-xs font-bold shadow flex items-center justify-center gap-1 border transition-all ${
              rating > 0
                ? (isDark ? 'bg-emerald-600 hover:bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600')
                : (isDark ? 'bg-slate-800 text-slate-600 border-slate-700 cursor-not-allowed' : 'bg-slate-200 text-slate-400 border-slate-200 cursor-not-allowed')
            }`}>
            <Send size={14} /> Submit Review
          </button>
        </form>
      </div>
    </div>
  );
};
