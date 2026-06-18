import React, { useState } from 'react';
import { Theme } from '../types';
import { Lightbulb, CheckCircle2, TrendingUp, ShieldAlert, Scale, DollarSign, Users, Award } from 'lucide-react';

interface BusinessModelTabProps {
  theme: Theme;
}

export const BusinessModelTab: React.FC<BusinessModelTabProps> = ({ theme }) => {
  const [monthlyTasks, setMonthlyTasks] = useState<number>(5000);
  const avgTaskValue = 5000;
  const posterFeeRate = 0.05; // 5%
  const artisanCommitmentFee = 300; // Flat ₦300 per selection

  const monthlyGrossRevenue = monthlyTasks * ((avgTaskValue * posterFeeRate) + artisanCommitmentFee);
  const annualGrossRevenue = monthlyGrossRevenue * 12;
  const isDark = theme === 'dark';

  return (
    <div className={`rounded-2xl shadow-2xl border p-4 max-w-md mx-auto mb-20 animate-fade-in space-y-6 transition-colors ${
      isDark ? 'bg-slate-900 border-blue-900/60 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
    }`}>
      {/* Header Banner */}
      <div className={`p-5 rounded-2xl shadow-lg relative overflow-hidden border ${
        isDark ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 border-amber-400' : 'bg-gradient-to-r from-amber-500 to-amber-600 text-emerald-950 border-amber-300'
      }`}>
        <div className="flex items-center space-x-2 mb-2">
          <Lightbulb size={24} className="animate-bounce" />
          <h2 className={`font-black text-lg leading-tight ${isDark ? 'text-slate-950' : 'text-emerald-950'}`}>Business Model & Feasibility</h2>
        </div>
        <p className={`text-xs font-bold leading-relaxed ${isDark ? 'text-slate-900' : 'text-emerald-900'}`}>
          Detailed analysis of the OgaWork Naija concept, dual-commission structure, and why it is highly viable in Nigeria.
        </p>
      </div>

      {/* Possibility & Feasibility */}
      <div className="space-y-3">
        <div className={`flex items-center space-x-1.5 border-b pb-2 ${isDark ? 'border-blue-800' : 'border-slate-100'}`}>
          <Scale className={isDark ? 'text-emerald-400' : 'text-emerald-700'} size={18} />
          <h3 className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-white' : 'text-slate-900'}`}>1. Feasibility (Is it possible?)</h3>
        </div>

        <div className={`grid grid-cols-1 gap-2.5 text-xs ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
          <div className={`p-3 rounded-xl border space-y-1 ${
            isDark ? 'bg-blue-950/60 border-blue-800/80 shadow-inner' : 'bg-emerald-50/50 border-emerald-100'
          }`}>
            <p className={`font-bold flex items-center gap-1 ${isDark ? 'text-emerald-400' : 'text-emerald-900'}`}>
              <CheckCircle2 size={14} className={isDark ? 'text-emerald-400' : 'text-emerald-600'} /> Market Gap in Nigeria
            </p>
            <p className={`text-[11px] leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              Nigeria has a massive informal services sector (artisans, cleaners, errand runners). Existing classifieds (Jiji, Olist) lack escrow and KYC verification, creating a massive trust deficit that OgaWork solves.
            </p>
          </div>

          <div className={`p-3 rounded-xl border space-y-1 ${
            isDark ? 'bg-blue-950/60 border-blue-800/80 shadow-inner' : 'bg-emerald-50/50 border-emerald-100'
          }`}>
            <p className={`font-bold flex items-center gap-1 ${isDark ? 'text-emerald-400' : 'text-emerald-900'}`}>
              <CheckCircle2 size={14} className={isDark ? 'text-emerald-400' : 'text-emerald-600'} /> Technical & Payment Infrastructure
            </p>
            <p className={`text-[11px] leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              Using Paystack, Flutterwave, or Monnify virtual accounts allows seamless wallet top-up and escrow holding. Geolocation APIs easily match tasks within 5–20km radius.
            </p>
          </div>

          <div className={`p-3 rounded-xl border space-y-1 ${
            isDark ? 'bg-blue-950/60 border-blue-800/80 shadow-inner' : 'bg-emerald-50/50 border-emerald-100'
          }`}>
            <p className={`font-bold flex items-center gap-1 ${isDark ? 'text-emerald-400' : 'text-emerald-900'}`}>
              <CheckCircle2 size={14} className={isDark ? 'text-emerald-400' : 'text-emerald-600'} /> Regulatory & Trust (NIN/BVN)
            </p>
            <p className={`text-[11px] leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              Integrating NIMC/NIBSS verification APIs ensures every user is traceable. Compliance with NDPR builds consumer confidence.
            </p>
          </div>
        </div>
      </div>

      {/* Profitability & Dual-Commission Model */}
      <div className="space-y-3">
        <div className={`flex items-center space-x-1.5 border-b pb-2 ${isDark ? 'border-blue-800' : 'border-slate-100'}`}>
          <TrendingUp className={isDark ? 'text-amber-400' : 'text-amber-600'} size={18} />
          <h3 className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-white' : 'text-slate-900'}`}>2. Profitability (Will it pay well?)</h3>
        </div>
        <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
          The platform generates revenue through a <strong>Dual-Commission Model</strong>, capturing value from both task posters and artisans while solving the "ghost worker" problem.
        </p>

        <div className="grid grid-cols-2 gap-2.5">
          <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-950 border-blue-900/80 shadow-inner' : 'bg-slate-50 border-slate-200'}`}>
            <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">From Task Poster</p>
            <p className={`text-base font-black ${isDark ? 'text-emerald-400' : 'text-emerald-800'}`}>5% - 10%</p>
            <p className="text-[10px] text-slate-500 mt-0.5">Charged on escrow lock or final release</p>
          </div>

          <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-950 border-blue-900/80 shadow-inner' : 'bg-slate-50 border-slate-200'}`}>
            <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">From Artisan (Selection)</p>
            <p className={`text-base font-black ${isDark ? 'text-amber-400' : 'text-amber-700'}`}>₦200 - ₦500</p>
            <p className="text-[10px] text-slate-500 mt-0.5">Instant commitment fee on job selection</p>
          </div>
        </div>

        {/* Interactive Revenue Calculator */}
        <div className={`p-4 rounded-2xl shadow-xl space-y-4 ${
          isDark ? 'bg-blue-950 border border-blue-800 text-white shadow-inner' : 'bg-emerald-950 text-white'
        }`}>
          <div className="flex justify-between items-center">
            <h4 className="text-xs font-bold uppercase text-amber-400 flex items-center gap-1">
              <DollarSign size={14} /> Interactive Revenue Calculator
            </h4>
            <span className={`text-[10px] px-2 py-0.5 rounded font-bold border ${isDark ? 'bg-slate-900 border-blue-800 text-emerald-400' : 'bg-emerald-800 text-emerald-200'}`}>Avg Task: ₦5,000</span>
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className={isDark ? 'text-slate-300' : 'text-slate-200'}>Monthly Completed Tasks:</span>
              <span className="font-bold text-amber-400">{monthlyTasks.toLocaleString()} tasks</span>
            </div>
            <input
              type="range"
              min="500"
              max="20000"
              step="500"
              value={monthlyTasks}
              onChange={(e) => setMonthlyTasks(parseInt(e.target.value))}
              className={`w-full accent-amber-400 h-2 rounded-lg appearance-none cursor-pointer ${isDark ? 'bg-slate-900' : 'bg-emerald-800'}`}
            />
            <div className="flex justify-between text-[10px] text-emerald-400 mt-1 font-bold">
              <span>500 (Early Traction)</span>
              <span>20,000 (Multi-City Scale)</span>
            </div>
          </div>

          <div className={`grid grid-cols-2 gap-2 pt-2 border-t text-center ${isDark ? 'border-blue-900' : 'border-emerald-800'}`}>
            <div className={`p-2.5 rounded-xl border ${isDark ? 'bg-slate-900 border-blue-800' : 'bg-emerald-900/60 border-emerald-700/50'}`}>
              <p className={`text-[10px] uppercase font-bold ${isDark ? 'text-emerald-400' : 'text-emerald-300'}`}>Est. Monthly Revenue</p>
              <p className="text-lg font-black text-white mt-0.5">₦{monthlyGrossRevenue.toLocaleString()}</p>
            </div>
            <div className={`p-2.5 rounded-xl border ${isDark ? 'bg-slate-900 border-blue-800' : 'bg-emerald-900/60 border-emerald-700/50'}`}>
              <p className={`text-[10px] uppercase font-bold ${isDark ? 'text-amber-400' : 'text-amber-300'}`}>Est. Annual Revenue</p>
              <p className="text-lg font-black text-amber-400 mt-0.5">₦{annualGrossRevenue.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Sunk-Cost Deterrent Mechanism */}
      <div className="space-y-3">
        <div className={`flex items-center space-x-1.5 border-b pb-2 ${isDark ? 'border-blue-800' : 'border-slate-100'}`}>
          <ShieldAlert className={isDark ? 'text-amber-400' : 'text-red-600'} size={18} />
          <h3 className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-white' : 'text-slate-900'}`}>3. Sunk-Cost Deterrent (Preventing Ghosting)</h3>
        </div>
        <div className={`border rounded-xl p-3.5 space-y-2 text-xs ${
          isDark ? 'bg-amber-950/40 border-amber-500/30 text-amber-300 shadow-inner' : 'bg-amber-50 border-amber-200 text-amber-950'
        }`}>
          <p className={`font-bold ${isDark ? 'text-white' : ''}`}>Why charge artisans upon selection?</p>
          <p className={`text-[11px] leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            A common flaw in gig marketplaces is artisans clicking "Select Job" on multiple tasks without showing up, leaving posters stranded. By deducting a non-refundable commitment fee (e.g. ₦300) immediately from the artisan's wallet upon selection:
          </p>
          <ul className={`list-disc list-inside text-[11px] space-y-1 pt-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            <li>It creates an instant financial stake (sunk cost) for the artisan.</li>
            <li>It prevents frivolous hoarding of active jobs.</li>
            <li>The job becomes inactive/reserved for them, giving them exclusive time to complete it.</li>
          </ul>
        </div>
      </div>

      {/* Bargaining Edge */}
      <div className="space-y-3">
        <div className={`flex items-center space-x-1.5 border-b pb-2 ${isDark ? 'border-blue-800' : 'border-slate-100'}`}>
          <Users className={isDark ? 'text-emerald-400' : 'text-blue-600'} size={18} />
          <h3 className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-white' : 'text-slate-900'}`}>4. Built-in Bargaining Advantage</h3>
        </div>
        <p className={`text-xs leading-relaxed p-3 rounded-xl border ${
          isDark ? 'bg-slate-950 text-slate-300 border-blue-900 shadow-inner' : 'bg-slate-50 text-slate-600 border-slate-100'
        }`}>
          In Nigeria, pricing is highly dynamic (e.g. fluctuating fuel queues, traffic, distance). Allowing artisans to submit a counter-offer instead of walking away ensures high liquidity of tasks. Posters get real market feedback on their budget instantly.
        </p>
      </div>

      {/* Summary Verdict */}
      <div className={`border rounded-2xl p-4 text-center space-y-2 ${
        isDark ? 'bg-blue-950/80 border-blue-800 shadow-inner' : 'bg-emerald-50 border-emerald-200'
      }`}>
        <div className={`inline-flex p-2 rounded-full shadow-md mb-1 border ${
          isDark ? 'bg-emerald-600 text-slate-950 border-emerald-400' : 'bg-emerald-600 text-white border-emerald-700'
        }`}>
          <Award size={24} />
        </div>
        <h4 className={`font-black text-sm uppercase tracking-wider ${isDark ? 'text-white' : 'text-slate-900'}`}>Final Verdict</h4>
        <p className={`text-xs leading-relaxed max-w-sm mx-auto ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
          The concept is exceptionally viable and profitable. By combining strict NIN/BVN KYC, escrow pre-funding, and the commitment fee deterrent, OgaWork Naija establishes the ultimate trust moat in Nigeria's gig economy.
        </p>
      </div>
    </div>
  );
};
