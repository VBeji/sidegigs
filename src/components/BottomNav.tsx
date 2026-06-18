import React from 'react';
import { Theme } from '../types';
import { Compass, PlusCircle, UserCircle, Shield } from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  pendingJobsCount: number;
  theme: Theme;
  isAdmin?: boolean;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab, pendingJobsCount, theme, isAdmin }) => {
  const isDark = theme === 'dark';
  const navItems = [
    { id: 'explore', label: 'Find Work', icon: Compass },
    { id: 'post', label: 'Post Task', icon: PlusCircle },
    { id: 'profile', label: 'Profile', icon: UserCircle, badge: pendingJobsCount },
    ...(isAdmin ? [{ id: 'admin', label: 'Admin', icon: Shield }] : []),
  ];

  return (
    <nav className={`fixed bottom-0 left-0 right-0 z-40 shadow-2xl backdrop-blur-md bg-opacity-95 border-t transition-colors ${
      isDark ? 'bg-slate-950 border-blue-900/60' : 'bg-white border-slate-200'
    }`}>
      <div className="max-w-md mx-auto px-2 flex justify-around items-center py-2">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center py-1 px-3 rounded-lg transition-all relative ${
                isActive 
                  ? (isDark ? 'text-emerald-400 font-bold bg-blue-900/50 scale-105 border border-blue-800/60' : 'text-emerald-700 font-bold bg-emerald-50/80 scale-105 border border-emerald-200') 
                  : (isDark ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900')
              }`}
            >
              <div className="relative">
                <IconComponent size={22} className={isActive ? (isDark ? 'text-emerald-400 stroke-[2.5]' : 'text-emerald-700 stroke-[2.5]') : ''} />
                {item.badge && item.badge > 0 ? (
                  <span className={`absolute -top-1.5 -right-2 text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow border ${
                    isDark ? 'bg-amber-400 text-slate-950 border-amber-200' : 'bg-amber-500 text-emerald-950 border-amber-300'
                  }`}>
                    {item.badge}
                  </span>
                ) : null}
              </div>
              <span className={`text-[10px] mt-1 ${isActive ? (isDark ? 'font-bold text-white' : 'font-bold text-slate-900') : 'font-medium'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
