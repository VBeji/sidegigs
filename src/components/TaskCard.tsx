import React, { useState } from 'react';
import { Task, Category, User, Theme } from '../types';
import { MapPin, ShieldCheck, Clock, MessageSquare, AlertCircle, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  categories: Category[];
  currentUser: User;
  onSelectTask: (task: Task) => void;
  onDirectAccept: (task: Task) => void;
  onOpenBargain: (task: Task) => void;
  theme: Theme;
}

export const TaskCard: React.FC<TaskCardProps> = ({ 
  task, 
  categories, 
  currentUser, 
  onSelectTask, 
  onDirectAccept,
  onOpenBargain,
  theme
}) => {
  const [expanded, setExpanded] = useState(false);
  const categoryObj = categories.find(c => c.id === task.category);
  const isPoster = currentUser.id === task.posterId;
  const hasMyBargain = task.bargainOffers.some(b => b.artisanId === currentUser.id);
  const isDark = theme === 'dark';
  const descLong = task.description.length > 80;
  const isMock = (task as any)._isMock === true;
  const isViewOnly = isMock; // Only mock/demo tasks are view-only. DB tasks are REAL and acceptable.

  const getStatusBadge = () => {
    switch (task.status) {
      case 'open':
        return <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 border ${isDark ? 'bg-emerald-950 text-emerald-400 border-emerald-800' : 'bg-emerald-100 text-emerald-800 border-emerald-200'}`}><Clock size={10} /> Open</span>;
      case 'bargaining':
        return <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 border ${isDark ? 'bg-amber-950 text-amber-400 border-amber-800' : 'bg-amber-100 text-amber-800 border-amber-200'}`}><MessageSquare size={10} /> Bargain</span>;
      case 'assigned':
        return <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 border ${isDark ? 'bg-blue-950 text-blue-400 border-blue-800' : 'bg-blue-100 text-blue-800 border-blue-200'}`}><CheckCircle2 size={10} /> In Progress</span>;
      case 'completed':
        return <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 border ${isDark ? 'bg-slate-800 text-slate-400 border-slate-700' : 'bg-slate-100 text-slate-600 border-slate-200'}`}><CheckCircle2 size={10} /> Done</span>;
      case 'disputed':
        return <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 border ${isDark ? 'bg-red-950 text-red-400 border-red-800' : 'bg-red-100 text-red-800 border-red-200'}`}><AlertCircle size={10} /> Disputed</span>;
      default:
        return null;
    }
  };

  return (
    <div className={`rounded-xl shadow-lg border transition-all p-4 mb-3 ${
      isDark ? 'bg-slate-900 border-blue-900/60 hover:border-emerald-500/60 text-slate-100' : 'bg-white border-slate-200 hover:border-emerald-500 text-slate-900'
    }`}>
      {/* Top row: Category & Status & Price */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-1.5 flex-wrap gap-y-1">
          <span className={`text-[10px] font-bold text-white px-2 py-0.5 rounded ${categoryObj?.color || 'bg-slate-500'}`}>
            {categoryObj?.name || task.category}
          </span>
          {getStatusBadge()}
        </div>
        <div className="text-right shrink-0 ml-2">
          <p className={`text-base font-black ${isDark ? 'text-emerald-400' : 'text-emerald-800'}`}>₦{task.budget.toLocaleString()}</p>
        </div>
      </div>

      {/* Title */}
      <h3 className={`font-bold text-sm mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>{task.title}</h3>
      
      {/* Description with See More */}
      <div className={`text-xs mb-3 p-2.5 rounded-lg border leading-relaxed ${
        isDark ? 'bg-blue-950/60 text-slate-300 border-blue-900/80' : 'bg-slate-50 text-slate-600 border-slate-100'
      }`}>
        <p className={!expanded && descLong ? 'line-clamp-2' : ''}>
          {task.description}
        </p>
        {descLong && (
          <button
            onClick={() => setExpanded(!expanded)}
            className={`mt-1 text-[11px] font-bold flex items-center gap-0.5 ${isDark ? 'text-emerald-400 hover:text-emerald-300' : 'text-emerald-700 hover:text-emerald-800'}`}
          >
            {expanded ? <><ChevronUp size={12} /> See less</> : <><ChevronDown size={12} /> See more</>}
          </button>
        )}
      </div>

      {/* Location & Poster Info */}
      <div className={`flex items-center justify-between text-xs mb-3 pt-2 border-t ${
        isDark ? 'text-slate-400 border-blue-900/60' : 'text-slate-500 border-slate-100'
      }`}>
        <div className="flex items-center space-x-1">
          <MapPin size={13} className="text-amber-500 shrink-0" />
          <span className={`truncate max-w-[140px] ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>{task.location}</span>
          {task.distance && <span className="text-[10px] text-slate-400">({task.distance})</span>}
        </div>

        <div className="flex items-center space-x-1">
          <img src={task.posterAvatar} alt={task.posterName} className="w-5 h-5 rounded-full object-cover border border-slate-300" />
          <span className={`text-[11px] font-bold truncate max-w-[70px] ${isDark ? 'text-white' : 'text-slate-900'}`}>{task.posterName.split(' ')[0]}</span>
          {task.posterVerified && (
            <span title="NIN/BVN Verified" className="inline-flex">
              <ShieldCheck size={13} className={isDark ? 'text-emerald-400' : 'text-emerald-600'} />
            </span>
          )}
        </div>
      </div>

      {/* Posted time */}
      <p className="text-[10px] text-slate-400 mb-2">{task.createdAt}</p>

      {/* Action Buttons — ALWAYS visible for open tasks when not poster */}
      <div className="flex items-center space-x-2">
        {/* View Details */}
        <button
          onClick={() => onSelectTask(task)}
          className={`py-2 px-3 rounded-lg text-xs font-bold transition-colors border ${
            isDark ? 'bg-blue-950 hover:bg-blue-800 text-slate-200 border-blue-800' : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
          } ${(task.status === 'open' && !isPoster) ? '' : 'flex-1'}`}
        >
          Details {task.bargainOffers.length > 0 && `(${task.bargainOffers.length})`}
        </button>

        {/* Accept & Bargain for open tasks — NOT for view-only DB/mock tasks */}
        {(task.status === 'open' || task.status === 'bargaining') && !isPoster && !isViewOnly && (
          <>
            <button
              onClick={() => onOpenBargain(task)}
              disabled={hasMyBargain}
              className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-colors border ${
                hasMyBargain 
                  ? (isDark ? 'bg-amber-950 text-amber-500 border-amber-900 cursor-not-allowed' : 'bg-amber-50 text-amber-700 border-amber-200 cursor-not-allowed') 
                  : (isDark ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 border-amber-400' : 'bg-amber-500 hover:bg-amber-400 text-white border-amber-500')
              }`}
            >
              {hasMyBargain ? '✓ Sent' : '💬 Make Offer'}
            </button>
            <button
              onClick={() => onDirectAccept(task)}
              className={`flex-1 py-2 px-3 rounded-lg text-xs font-black transition-colors shadow flex items-center justify-center gap-1 border ${
                isDark ? 'bg-emerald-600 hover:bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600'
              }`}
            >
              ✅ Accept Job
            </button>
          </>
        )}

        {/* View-only badge ONLY for mock/demo fallback tasks */}
        {isMock && (task.status === 'open' || task.status === 'bargaining') && (
          <span className={`flex-1 py-2 px-3 rounded-lg text-[10px] font-bold text-center border ${
            isDark ? 'bg-slate-800 text-slate-400 border-slate-700' : 'bg-slate-100 text-slate-500 border-slate-200'
          }`}>
            📋 Demo Task
          </span>
        )}

        {/* Poster reviewing offers */}
        {isPoster && (task.status === 'open' || task.status === 'bargaining') && task.bargainOffers.length > 0 && (
          <button
            onClick={() => onSelectTask(task)}
            className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-colors shadow ${
              isDark ? 'bg-amber-500 hover:bg-amber-400 text-slate-950' : 'bg-amber-500 hover:bg-amber-600 text-white'
            }`}
          >
            Review {task.bargainOffers.length} Offer(s)
          </button>
        )}

        {/* Artisan: submit proof */}
        {task.status === 'assigned' && task.assignedArtisanId === currentUser.id && (
          <button
            onClick={() => onSelectTask(task)}
            className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-colors shadow border ${
              isDark ? 'bg-blue-600 hover:bg-blue-500 text-white border-blue-400' : 'bg-blue-600 hover:bg-blue-700 text-white border-blue-700'
            }`}
          >
            Submit Proof
          </button>
        )}

        {/* Poster: release escrow */}
        {task.status === 'assigned' && isPoster && (
          <button
            onClick={() => onSelectTask(task)}
            className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-colors shadow border ${
              isDark ? 'bg-emerald-600 hover:bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-emerald-700 hover:bg-emerald-800 text-white border-emerald-800'
            }`}
          >
            Release Escrow
          </button>
        )}
      </div>
    </div>
  );
};
