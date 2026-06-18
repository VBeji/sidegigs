import React from 'react';
import { Theme } from '../types';
import { ArrowLeft } from 'lucide-react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  theme: Theme;
  onBack: () => void;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle, theme, onBack }) => {
  const isDark = theme === 'dark';
  return (
    <div className={`flex items-center gap-2 mb-4 pb-3 border-b ${isDark ? 'border-blue-800' : 'border-slate-100'}`}>
      <button onClick={onBack} className={`p-1.5 rounded-lg transition-all ${
        isDark ? 'hover:bg-blue-900 text-slate-300' : 'hover:bg-slate-100 text-slate-500'
      }`}>
        <ArrowLeft size={18} />
      </button>
      <div>
        <h2 className={`font-black text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>{title}</h2>
        {subtitle && <p className={`text-[10px] ${isDark ? 'text-amber-300' : 'text-slate-500'}`}>{subtitle}</p>}
      </div>
    </div>
  );
};
