import React, { useState } from 'react';
import { User, Transaction, Theme } from '../types';
import { Wallet, ArrowDownLeft, ArrowUpRight, Lock, CheckCircle2, PlusCircle, CreditCard, Building2, Copy } from 'lucide-react';

interface WalletTabProps {
  currentUser: User;
  transactions: Transaction[];
  showBalance: boolean;
  onDeposit: (amount: number) => void;
  onWithdraw: (amount: number, bank: string, accNo: string) => void;
  theme: Theme;
}

export const WalletTab: React.FC<WalletTabProps> = ({ currentUser, transactions, showBalance, onDeposit, onWithdraw, theme }) => {
  const [depositAmountStr, setDepositAmountStr] = useState('');
  const [showDepositModal, setShowDepositModal] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'paystack' | 'flutterwave' | 'bank'>('paystack');
  
  // Withdrawal states
  const [withdrawAmountStr, setWithdrawAmountStr] = useState('');
  const [withdrawBank, setWithdrawBank] = useState('PalmPay');
  const [withdrawAccNo, setWithdrawAccNo] = useState('');

  const myTransactions = transactions.filter(t => t.userId === currentUser.id);
  const isDark = theme === 'dark';

  const handleDepositSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(depositAmountStr);
    if (!amount || amount < 500) {
      alert('Minimum deposit amount is ₦500');
      return;
    }

    onDeposit(amount);
    setDepositAmountStr('');
    setShowDepositModal(false);
    alert(`Successfully deposited ₦${amount.toLocaleString()} into your wallet via ${paymentMethod.toUpperCase()}!`);
  };

  const getTxIcon = (type: Transaction['type']) => {
    switch (type) {
      case 'deposit': return <ArrowDownLeft size={16} className="text-emerald-600" />;
      case 'withdrawal': return <ArrowUpRight size={16} className="text-blue-600" />;
      case 'escrow_lock': return <Lock size={16} className="text-amber-600" />;
      case 'escrow_release': return <CheckCircle2 size={16} className="text-emerald-600" />;
      case 'commitment_fee': return <ArrowUpRight size={16} className="text-red-600" />;
      case 'commission_cut': return <ArrowUpRight size={16} className="text-purple-600" />;
      case 'refund': return <ArrowDownLeft size={16} className="text-blue-600" />;
      default: return <Wallet size={16} className="text-slate-600" />;
    }
  };

  return (
    <div className={`rounded-2xl shadow-2xl border p-4 max-w-md mx-auto mb-20 animate-fade-in space-y-6 transition-colors ${
      isDark ? 'bg-slate-900 border-blue-900/60 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
    }`}>
      {/* Wallet Cards Header */}
      <div className={`p-5 rounded-2xl shadow-xl relative overflow-hidden border ${
        isDark ? 'bg-gradient-to-br from-blue-950 to-indigo-950 text-white border-blue-800' : 'bg-gradient-to-br from-emerald-900 to-emerald-800 text-white border-emerald-700'
      }`}>
        <div className={`absolute -right-6 -bottom-6 w-28 h-28 rounded-full blur-xl pointer-events-none ${isDark ? 'bg-blue-700/20' : 'bg-emerald-700/30'}`}></div>
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className={`text-[10px] uppercase font-bold tracking-widest ${isDark ? 'text-emerald-400' : 'text-emerald-200'}`}>Available Balance</p>
            <h2 className="text-3xl font-black mt-1 text-white">
              {showBalance ? `₦${currentUser.walletBalance.toLocaleString()}` : '₦••••••'}
            </h2>
          </div>
          <span className={`text-[10px] font-black px-2.5 py-1 rounded-full shadow border ${
            isDark ? 'bg-amber-500 text-slate-950 border-amber-300' : 'bg-amber-400 text-emerald-950 border-amber-200'
          }`}>
            Active Wallet
          </span>
        </div>

        {/* Escrow Locked Sub-card */}
        <div className={`border rounded-xl p-3 flex justify-between items-center text-xs mb-4 shadow-inner ${
          isDark ? 'bg-slate-950/60 border-blue-800/80 text-slate-200' : 'bg-emerald-950/50 border-emerald-700/50 text-emerald-100'
        }`}>
          <div className="flex items-center space-x-2">
            <Lock size={14} className="text-amber-400" />
            <span>Escrow Locked (Active Tasks)</span>
          </div>
          <span className="font-bold text-amber-300">
            {showBalance ? `₦${currentUser.escrowLocked.toLocaleString()}` : '₦••••••'}
          </span>
        </div>

        {/* Deposit Button + Inline Dropdown */}
        <div className="space-y-2">
          <button
            onClick={() => { setShowDepositModal(!showDepositModal); setShowWithdrawModal(false); }}
            className={`w-full py-2.5 rounded-xl text-xs font-bold shadow transition-all flex items-center justify-center gap-1 border ${
              isDark ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 border-amber-300' : 'bg-amber-500 hover:bg-amber-400 text-emerald-950 border-amber-300'
            }`}
          >
            <PlusCircle size={15} /> {showDepositModal ? 'Close' : 'Fund Wallet'}
          </button>

          {/* Deposit form appears directly under the button */}
          {showDepositModal && (
            <div className={`rounded-xl border p-3 space-y-3 animate-fade-in ${
              isDark ? 'bg-slate-950/80 border-blue-800' : 'bg-white border-slate-200'
            }`}>
              <form onSubmit={handleDepositSubmit} className="space-y-3">
                <div>
                  <label className={`block text-[11px] font-bold mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Select Gateway</label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      { key: 'flutterwave', label: 'Flutterwave' },
                      { key: 'paystack', label: 'Paystack' },
                      { key: 'bank', label: 'Bank Transfer' },
                    ].map(gw => (
                      <button key={gw.key} type="button"
                        onClick={() => setPaymentMethod(gw.key as any)}
                        className={`p-1.5 rounded-lg border text-[10px] font-bold transition-all ${
                          paymentMethod === gw.key
                            ? (isDark ? 'bg-emerald-600 text-slate-950 border-emerald-400' : 'bg-emerald-600 text-white border-emerald-700')
                            : (isDark ? 'bg-slate-900 text-slate-300 border-blue-800' : 'bg-slate-50 text-slate-600 border-slate-200')
                        }`}>
                        {gw.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className={`block text-[11px] font-bold mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Amount (₦)</label>
                  <input type="number" value={depositAmountStr} onChange={(e) => setDepositAmountStr(e.target.value)}
                    placeholder="E.g. 10000" min="500" step="500" required
                    className={`w-full p-2 text-xs rounded-xl focus:outline-none focus:ring-2 font-bold border ${
                      isDark ? 'bg-slate-900 border-blue-800 focus:ring-emerald-400 text-white' : 'bg-slate-50 border-slate-200 focus:ring-emerald-500 text-slate-900'
                    }`} />
                </div>
                <button type="submit" className={`w-full py-2 rounded-xl text-xs font-bold shadow border ${
                  isDark ? 'bg-emerald-600 hover:bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-emerald-700 hover:bg-emerald-800 text-white border-emerald-700'
                }`}>
                  Confirm Deposit (₦{parseFloat(depositAmountStr) || 0})
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Withdraw Button + Inline Dropdown */}
        <div className="space-y-2">
          <button
            onClick={() => { setShowWithdrawModal(!showWithdrawModal); setShowDepositModal(false); }}
            className={`w-full py-2.5 rounded-xl text-xs font-bold shadow transition-all flex items-center justify-center gap-1 border ${
              isDark ? 'bg-emerald-600 hover:bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-emerald-700 hover:bg-emerald-600 text-white border-emerald-600'
            }`}
          >
            <CreditCard size={15} /> {showWithdrawModal ? 'Close' : 'Withdraw'}
          </button>

          {/* Withdraw form appears directly under the button */}
          {showWithdrawModal && (
            <div className={`rounded-xl border p-3 space-y-3 animate-fade-in ${
              isDark ? 'bg-slate-950/80 border-blue-800' : 'bg-white border-slate-200'
            }`}>
              <form onSubmit={(e) => {
                e.preventDefault();
                const amt = parseFloat(withdrawAmountStr);
                if (!amt || amt < 500) { alert('Minimum ₦500'); return; }
                if (amt > currentUser.walletBalance) { alert('Insufficient balance'); return; }
                if (!withdrawAccNo || withdrawAccNo.length < 10) { alert('Enter valid 10-digit account'); return; }
                onWithdraw(amt, withdrawBank, withdrawAccNo);
                setWithdrawAmountStr(''); setWithdrawAccNo(''); setShowWithdrawModal(false);
              }} className="space-y-3">
                <div>
                  <label className={`block text-[11px] font-bold mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Bank / Wallet</label>
                  <select value={withdrawBank} onChange={(e) => setWithdrawBank(e.target.value)}
                    className={`w-full p-2 text-xs rounded-xl focus:outline-none focus:ring-2 font-bold cursor-pointer border ${
                      isDark ? 'bg-slate-900 border-blue-800 focus:ring-emerald-400 text-white' : 'bg-slate-50 border-slate-200 focus:ring-emerald-500 text-slate-900'
                    }`}>
                    <option>PalmPay</option><option>OPay</option><option>Moniepoint</option>
                    <option>GTBank</option><option>Access Bank</option><option>Zenith Bank</option><option>UBA</option>
                  </select>
                </div>
                <div>
                  <label className={`block text-[11px] font-bold mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Account Number</label>
                  <input type="text" value={withdrawAccNo} onChange={(e) => setWithdrawAccNo(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="10-digit account" maxLength={10} required
                    className={`w-full p-2 text-xs rounded-xl focus:outline-none focus:ring-2 font-bold border ${
                      isDark ? 'bg-slate-900 border-blue-800 focus:ring-emerald-400 text-white' : 'bg-slate-50 border-slate-200 focus:ring-emerald-500 text-slate-900'
                    }`} />
                </div>
                <div>
                  <label className={`block text-[11px] font-bold mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Amount (₦)</label>
                  <input type="number" value={withdrawAmountStr} onChange={(e) => setWithdrawAmountStr(e.target.value)}
                    placeholder={`Max: ₦${currentUser.walletBalance.toLocaleString()}`} min="500" max={currentUser.walletBalance} step="500" required
                    className={`w-full p-2 text-xs rounded-xl focus:outline-none focus:ring-2 font-bold border ${
                      isDark ? 'bg-slate-900 border-blue-800 focus:ring-emerald-400 text-white' : 'bg-slate-50 border-slate-200 focus:ring-emerald-500 text-slate-900'
                    }`} />
                </div>
                <button type="submit" className={`w-full py-2 rounded-xl text-xs font-bold shadow border ${
                  isDark ? 'bg-emerald-600 hover:bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-emerald-700 hover:bg-emerald-800 text-white border-emerald-700'
                }`}>
                  Confirm Withdrawal (₦{parseFloat(withdrawAmountStr) || 0})
                </button>
              </form>
            </div>
          )}
        </div>
      </div>

      {/* Virtual Account / Bank Transfer Details */}
      {currentUser.virtualAccount && (
        <div className={`border rounded-2xl p-4 space-y-3 ${
          isDark ? 'bg-blue-950/60 border-blue-800/80 shadow-inner' : 'bg-slate-50 border-slate-200'
        }`}>
          <div className={`flex items-center justify-between border-b pb-2 ${isDark ? 'border-blue-800 text-white' : 'border-slate-200 text-slate-800'}`}>
            <div className="flex items-center space-x-1.5">
              <Building2 size={16} className="text-amber-500" />
              <h3 className="text-xs font-bold uppercase">Dedicated Virtual Account</h3>
            </div>
            <span className={`text-[9px] font-bold px-2 py-0.5 rounded border ${
              isDark ? 'bg-emerald-950 text-emerald-400 border-emerald-800' : 'bg-emerald-100 text-emerald-800 border-emerald-200'
            }`}>Auto-Funding</span>
          </div>
          
          <p className={`text-[11px] ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            Transfer funds directly to your permanent virtual account below to instantly credit your OgaWork wallet:
          </p>

          <div className={`p-3 rounded-xl border space-y-1.5 text-xs ${
            isDark ? 'bg-slate-950 border-blue-900/80 shadow-inner' : 'bg-white border-slate-200'
          }`}>
            <div className="flex justify-between">
              <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>Bank Name:</span>
              <span className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{currentUser.virtualAccount.bankName}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>Account Number:</span>
              <div className="flex items-center gap-1">
                <span className={`font-black text-sm tracking-wider ${isDark ? 'text-emerald-400' : 'text-emerald-800'}`}>{currentUser.virtualAccount.accountNumber}</span>
                <button 
                  onClick={() => {
                    navigator.clipboard?.writeText(currentUser.virtualAccount?.accountNumber || '');
                    alert('Account number copied to clipboard!');
                  }}
                  className={`p-1 rounded ${isDark ? 'hover:bg-blue-900 text-slate-400 hover:text-white' : 'hover:bg-slate-100 text-slate-500'}`}
                  title="Copy Account Number"
                >
                  <Copy size={13} />
                </button>
              </div>
            </div>
            <div className={`flex justify-between border-t pt-1.5 mt-1 ${isDark ? 'border-blue-900/60' : 'border-slate-100'}`}>
              <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>Account Name:</span>
              <span className={`font-bold ${isDark ? 'text-amber-300' : 'text-slate-800'}`}>{currentUser.virtualAccount.accountName}</span>
            </div>
          </div>
        </div>
      )}

      {/* Transaction History */}
      <div>
        <h3 className={`text-xs font-bold uppercase mb-3 border-b pb-2 ${isDark ? 'text-slate-300 border-blue-800' : 'text-slate-700 border-slate-100'}`}>
          Transaction History ({myTransactions.length})
        </h3>

        {myTransactions.length === 0 ? (
          <p className={`text-xs text-center py-6 rounded-xl border ${
            isDark ? 'bg-blue-950/60 border-blue-800/80 text-slate-400' : 'bg-slate-50 border-slate-100 text-slate-400'
          }`}>
            No transactions found for this user persona.
          </p>
        ) : (
          <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
            {myTransactions.map((tx) => (
              <div key={tx.id} className={`p-3 rounded-xl border flex items-center justify-between ${
                isDark ? 'bg-blue-950/60 border-blue-800/80 shadow-inner' : 'bg-slate-50 border-slate-100'
              }`}>
                <div className="flex items-center space-x-2.5">
                  <div className={`p-2 rounded-lg border shadow-sm shrink-0 ${isDark ? 'bg-slate-900 border-blue-800' : 'bg-white border-slate-200'}`}>
                    {getTxIcon(tx.type)}
                  </div>
                  <div>
                    <p className={`text-xs font-bold line-clamp-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>{tx.description}</p>
                    <p className="text-[10px] text-slate-400">{tx.date} • Ref: {tx.reference}</p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className={`text-xs font-black ${
                    tx.type === 'deposit' || tx.type === 'escrow_release' || tx.type === 'refund' 
                      ? (isDark ? 'text-emerald-400' : 'text-emerald-700') 
                      : (isDark ? 'text-amber-300' : 'text-slate-800')
                  }`}>
                    {tx.type === 'deposit' || tx.type === 'escrow_release' || tx.type === 'refund' ? '+' : '-'}₦{tx.amount.toLocaleString()}
                  </p>
                  <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase border ${
                    isDark ? 'bg-slate-900 border-blue-800 text-slate-300' : 'bg-slate-200/80 text-slate-700 border-slate-200'
                  }`}>
                    {tx.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Referral Section */}
      {currentUser.referralCode && (
        <div className={`border rounded-2xl p-4 space-y-3 ${
          isDark ? 'bg-blue-950/60 border-blue-800/80 shadow-inner' : 'bg-amber-50 border-amber-200'
        }`}>
          <div className={`flex items-center justify-between border-b pb-2 ${isDark ? 'border-blue-800' : 'border-amber-200'}`}>
            <div className={`flex items-center space-x-1.5 ${isDark ? 'text-white' : 'text-amber-950'}`}>
              <span className="text-base">🎁</span>
              <h3 className="text-xs font-bold uppercase">Referral Program</h3>
            </div>
            <span className={`text-[9px] font-bold px-2 py-0.5 rounded border ${
              isDark ? 'bg-amber-500/20 text-amber-400 border-amber-700' : 'bg-amber-100 text-amber-800 border-amber-300'
            }`}>Earn 1% per deposit</span>
          </div>

          <p className={`text-[11px] leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Share your referral code with friends. When they register and make a deposit, you earn <strong>1% of every deposit</strong> they make — credited instantly to your wallet!
          </p>

          {/* Referral Code */}
          <div className={`p-3 rounded-xl border flex items-center justify-between ${
            isDark ? 'bg-slate-950 border-blue-900/80 shadow-inner' : 'bg-white border-amber-200'
          }`}>
            <div>
              <p className={`text-[10px] font-bold uppercase ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Your Referral Code</p>
              <p className={`text-lg font-black tracking-wider ${isDark ? 'text-amber-400' : 'text-amber-800'}`}>{currentUser.referralCode}</p>
            </div>
            <button
              onClick={() => {
                navigator.clipboard?.writeText(currentUser.referralCode || '');
                alert('Referral code copied to clipboard! Share it with friends.');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                isDark ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 border-amber-400' : 'bg-amber-500 hover:bg-amber-600 text-white border-amber-500'
              }`}
            >
              <Copy size={14} />
            </button>
          </div>

          {/* Referral Earnings */}
          <div className={`p-3 rounded-xl border flex items-center justify-between ${
            isDark ? 'bg-emerald-950/40 border-emerald-800' : 'bg-emerald-50 border-emerald-200'
          }`}>
            <div>
              <p className={`text-[10px] font-bold uppercase ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`}>Total Referral Earnings</p>
              <p className={`text-base font-black ${isDark ? 'text-white' : 'text-emerald-900'}`}>₦{(currentUser.referralEarnings || 0).toLocaleString()}</p>
            </div>
            <span className="text-2xl">💰</span>
          </div>
        </div>
      )}
    </div>
  );
};
