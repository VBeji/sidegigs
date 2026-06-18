import React, { useState } from 'react';
import { Theme } from '../types';
import { PhoneCall, MessageSquare, Mail, HelpCircle, Send, CheckCircle2, AlertTriangle } from 'lucide-react';

interface ContactUsTabProps {
  theme: Theme;
}

export const ContactUsTab: React.FC<ContactUsTabProps> = ({ theme }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Escrow Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const isDark = theme === 'dark';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      alert('Please fill out your name and message.');
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className={`rounded-2xl shadow-2xl border p-4 max-w-md mx-auto mb-20 animate-fade-in space-y-6 transition-colors ${
      isDark ? 'bg-slate-900 border-blue-900/60 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
    }`}>
      {/* Header Banner */}
      <div className={`p-5 rounded-2xl shadow-lg border relative overflow-hidden ${
        isDark ? 'bg-gradient-to-r from-blue-950 to-indigo-950 border-blue-800' : 'bg-gradient-to-r from-emerald-900 to-emerald-800 border-emerald-700 text-white'
      }`}>
        <div className="flex items-center space-x-2 mb-2">
          <PhoneCall size={24} className={isDark ? 'text-emerald-400 animate-pulse' : 'text-amber-300 animate-pulse'} />
          <h2 className="font-black text-lg leading-tight text-white">Contact OgaWork Support</h2>
        </div>
        <p className={`text-xs font-medium leading-relaxed ${isDark ? 'text-amber-300' : 'text-emerald-100'}`}>
          Need urgent help with escrow verification, dispute resolution, or virtual account funding? We are here 24/7.
        </p>
      </div>

      {/* Emergency Escrow Hotlines */}
      <div className={`border rounded-xl p-4 space-y-3 ${
        isDark ? 'bg-blue-950 border-blue-800 shadow-inner' : 'bg-amber-50 border-amber-200'
      }`}>
        <div className={`flex items-center space-x-1.5 border-b pb-2 ${isDark ? 'border-blue-800/80 text-white' : 'border-amber-200 text-amber-950'}`}>
          <AlertTriangle size={18} className={isDark ? 'text-amber-400' : 'text-red-600'} />
          <h3 className="text-xs font-bold uppercase tracking-wider">Escrow Emergency Lines</h3>
        </div>
        <p className={`text-[11px] ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
          If a professional has abandoned a task or you need an immediate hold on an escrow release, contact our arbitration desk instantly:
        </p>
        
        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <a
            href="https://wa.me/2348000000000"
            target="_blank"
            rel="noopener noreferrer"
            className={`p-3 rounded-xl font-bold text-xs flex flex-col items-center justify-center gap-1 shadow transition-all border ${
              isDark ? 'bg-emerald-600 hover:bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-700'
            }`}
          >
            <MessageSquare size={18} />
            <span>WhatsApp Chat</span>
            <span className={`text-[9px] font-normal ${isDark ? 'text-slate-900' : 'text-emerald-100'}`}>Average reply: 2 mins</span>
          </a>

          <a
            href="tel:+2348001112233"
            className={`p-3 rounded-xl font-bold text-xs flex flex-col items-center justify-center gap-1 shadow transition-all border ${
              isDark ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 border-amber-300' : 'bg-amber-500 hover:bg-amber-600 text-emerald-950 border-amber-600'
            }`}
          >
            <PhoneCall size={18} />
            <span>Call Hotline</span>
            <span className={`text-[9px] font-normal ${isDark ? 'text-slate-900' : 'text-emerald-950'}`}>+234 800 111 2233</span>
          </a>
        </div>
      </div>

      {/* Contact Form */}
      <div className={`border rounded-xl p-4 space-y-3 ${
        isDark ? 'bg-blue-950/60 border-blue-900/80 shadow-inner' : 'bg-slate-50 border-slate-200'
      }`}>
        <div className={`flex items-center space-x-1.5 border-b pb-2 ${isDark ? 'border-blue-800/80 text-white' : 'border-slate-200 text-slate-900'}`}>
          <Mail size={18} className={isDark ? 'text-emerald-400' : 'text-emerald-700'} />
          <h3 className="text-xs font-bold uppercase tracking-wider">Send Support Ticket</h3>
        </div>

        {submitted ? (
          <div className={`border p-4 rounded-xl text-center space-y-2 ${
            isDark ? 'bg-emerald-950 border-emerald-800 text-white' : 'bg-emerald-50 border-emerald-200 text-emerald-950'
          }`}>
            <CheckCircle2 size={28} className={`mx-auto animate-bounce ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`} />
            <p className="text-xs font-bold">Ticket Submitted Successfully!</p>
            <p className={`text-[11px] ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              Our escrow arbitration team has received your message. You will receive an email update within 1 hour.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className={`mt-2 px-4 py-1.5 rounded-lg text-xs font-bold border ${
                isDark ? 'bg-blue-900 hover:bg-blue-800 text-emerald-400 border-blue-700' : 'bg-emerald-700 hover:bg-emerald-800 text-white border-emerald-700'
              }`}
            >
              Send Another Ticket
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className={`block text-xs font-bold uppercase mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Your Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="E.g. Chinedu Okafor"
                className={`w-full p-2.5 text-xs rounded-xl focus:outline-none focus:ring-2 font-medium ${
                  isDark ? 'bg-slate-900 border border-blue-800 focus:ring-emerald-400 text-white shadow-inner' : 'bg-white border border-slate-300 focus:ring-emerald-500 text-slate-900'
                }`}
                required
              />
            </div>

            <div>
              <label className={`block text-xs font-bold uppercase mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="E.g. chinedu@example.com"
                className={`w-full p-2.5 text-xs rounded-xl focus:outline-none focus:ring-2 font-medium ${
                  isDark ? 'bg-slate-900 border border-blue-800 focus:ring-emerald-400 text-white shadow-inner' : 'bg-white border border-slate-300 focus:ring-emerald-500 text-slate-900'
                }`}
                required
              />
            </div>

            <div>
              <label className={`block text-xs font-bold uppercase mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Inquiry Subject</label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className={`w-full p-2.5 text-xs rounded-xl focus:outline-none focus:ring-2 font-bold cursor-pointer ${
                  isDark ? 'bg-slate-900 border border-blue-800 focus:ring-emerald-400 text-white shadow-inner' : 'bg-white border border-slate-300 focus:ring-emerald-500 text-slate-900'
                }`}
              >
                <option value="Escrow Inquiry" className={isDark ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}>Escrow Funding / Hold Inquiry</option>
                <option value="Dispute Follow-up" className={isDark ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}>Dispute Arbitration Follow-up</option>
                <option value="Virtual Account" className={isDark ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}>Virtual Account Auto-Funding Issue</option>
                <option value="NIN/BVN Verification" className={isDark ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}>NIN / BVN Verification Error</option>
                <option value="Artisan Report" className={isDark ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}>Report a Professional / Artisan</option>
                <option value="Other" className={isDark ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}>Other General Support</option>
              </select>
            </div>

            <div>
              <label className={`block text-xs font-bold uppercase mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Detailed Message</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe your issue, task title, or transaction reference..."
                className={`w-full p-2.5 text-xs rounded-xl focus:outline-none focus:ring-2 font-medium ${
                  isDark ? 'bg-slate-900 border border-blue-800 focus:ring-emerald-400 text-white shadow-inner' : 'bg-white border border-slate-300 focus:ring-emerald-500 text-slate-900'
                }`}
                rows={4}
                required
              />
            </div>

            <button
              type="submit"
              className={`w-full py-3 rounded-xl text-xs font-bold shadow-lg transition-all flex items-center justify-center gap-1.5 border ${
                isDark ? 'bg-emerald-600 hover:bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-emerald-700 hover:bg-emerald-800 text-white border-emerald-700'
              }`}
            >
              <Send size={16} /> Submit Support Ticket
            </button>
          </form>
        )}
      </div>

      {/* FAQ Section */}
      <div className={`border rounded-xl p-4 space-y-3 ${
        isDark ? 'bg-blue-950 border-blue-800 shadow-inner' : 'bg-slate-50 border-slate-200'
      }`}>
        <div className={`flex items-center space-x-1.5 border-b pb-2 ${isDark ? 'border-blue-800/80 text-white' : 'border-slate-200 text-slate-900'}`}>
          <HelpCircle size={18} className={isDark ? 'text-amber-400' : 'text-amber-600'} />
          <h3 className="text-xs font-bold uppercase tracking-wider">Frequently Asked Questions</h3>
        </div>

        <div className="space-y-2 text-xs">
          <div className={`p-3 rounded-lg border space-y-1 ${
            isDark ? 'bg-slate-900 border-blue-900/60 shadow-inner' : 'bg-white border-slate-200'
          }`}>
            <p className={`font-bold ${isDark ? 'text-emerald-400' : 'text-emerald-800'}`}>Where is OgaWork Naija located?</p>
            <p className={`text-[11px] leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              Our main headquarters is at Lekki Phase 1, Lagos, Nigeria. We operate nationwide across all 36 states with active location pairing.
            </p>
          </div>

          <div className={`p-3 rounded-lg border space-y-1 ${
            isDark ? 'bg-slate-900 border-blue-900/60 shadow-inner' : 'bg-white border-slate-200'
          }`}>
            <p className={`font-bold ${isDark ? 'text-amber-400' : 'text-amber-800'}`}>How long do escrow disputes take?</p>
            <p className={`text-[11px] leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              Disputes are reviewed by our arbitration team within 24 hours. We examine photographic completion proofs and GPS check-ins before deciding.
            </p>
          </div>

          <div className={`p-3 rounded-lg border space-y-1 ${
            isDark ? 'bg-slate-900 border-blue-900/60 shadow-inner' : 'bg-white border-slate-200'
          }`}>
            <p className={`font-bold ${isDark ? 'text-emerald-400' : 'text-emerald-800'}`}>Is my BVN or NIN stored safely?</p>
            <p className={`text-[11px] leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              Yes. We strictly adhere to NDPR guidelines. Your verification is processed securely via NIMC and NIBSS encrypted gateways.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};