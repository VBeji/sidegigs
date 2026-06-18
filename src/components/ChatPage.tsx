import React, { useState, useRef, useEffect } from 'react';
import { ChatThread, User, Theme } from '../types';
import { ArrowLeft, Send, Phone, MessageCircle } from 'lucide-react';

interface ChatPageProps {
  threads: ChatThread[];
  currentUser: User;
  theme: Theme;
  onSendMessage: (threadId: string, text: string) => void;
  onBack: () => void;
}

export const ChatPage: React.FC<ChatPageProps> = ({ threads, currentUser, theme, onSendMessage, onBack }) => {
  const [activeThreadId, setActiveThreadId] = useState<string | null>(null);
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const isDark = theme === 'dark';

  const activeThread = threads.find(t => t.id === activeThreadId);
  const otherParticipant = activeThread?.participants.find(p => p.id !== currentUser.id);

  const myThreads = threads.filter(t => t.participants.some(p => p.id === currentUser.id));

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeThread?.messages.length]);

  const handleSend = () => {
    if (!inputText.trim() || !activeThreadId) return;
    onSendMessage(activeThreadId, inputText.trim());
    setInputText('');
  };

  // Thread List View
  if (!activeThread) {
    return (
      <div className={`rounded-2xl shadow-2xl border p-4 max-w-md mx-auto mb-20 animate-fade-in space-y-4 transition-colors ${
        isDark ? 'bg-slate-900 border-blue-900/60 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
      }`}>
        {/* Header */}
        <div className={`flex items-center justify-between pb-3 border-b ${isDark ? 'border-blue-800' : 'border-slate-100'}`}>
          <div className="flex items-center space-x-2">
            <button onClick={onBack} className={`p-1 rounded-lg ${isDark ? 'hover:bg-blue-900' : 'hover:bg-slate-100'}`}>
              <ArrowLeft size={20} />
            </button>
            <div>
              <h2 className={`font-black text-base ${isDark ? 'text-white' : 'text-slate-900'}`}>Messages</h2>
              <p className={`text-[10px] ${isDark ? 'text-amber-300' : 'text-slate-500'}`}>{myThreads.length} conversation{myThreads.length !== 1 ? 's' : ''}</p>
            </div>
          </div>
          <MessageCircle size={22} className={isDark ? 'text-emerald-400' : 'text-emerald-700'} />
        </div>

        {/* Thread List */}
        {myThreads.length === 0 ? (
          <div className={`text-center py-12 space-y-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            <MessageCircle size={40} className="mx-auto opacity-30" />
            <p className="text-xs font-bold">No messages yet</p>
            <p className="text-[11px]">Accept a task to start chatting with the poster.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {myThreads.map(thread => {
              const other = thread.participants.find(p => p.id !== currentUser.id);
              return (
                <button
                  key={thread.id}
                  onClick={() => setActiveThreadId(thread.id)}
                  className={`w-full p-3 rounded-xl border flex items-center space-x-3 text-left transition-all ${
                    isDark ? 'bg-blue-950/60 border-blue-800 hover:border-emerald-500/60' : 'bg-slate-50 border-slate-200 hover:border-emerald-400'
                  }`}
                >
                  <div className="relative shrink-0">
                    <img src={other?.avatar || ''} alt={other?.name} className="w-10 h-10 rounded-full object-cover border-2 border-emerald-500" />
                    {thread.unreadCount > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center">{thread.unreadCount}</span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center">
                      <p className={`text-xs font-bold truncate ${isDark ? 'text-white' : 'text-slate-900'}`}>{other?.name}</p>
                      <span className="text-[10px] text-slate-400 shrink-0">{thread.lastMessageTime}</span>
                    </div>
                    <p className={`text-[10px] font-medium truncate ${isDark ? 'text-amber-400' : 'text-emerald-700'}`}>Task: {thread.taskTitle}</p>
                    <p className={`text-[11px] truncate mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      {thread.lastMessage || 'No messages yet'}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // Active Chat View
  return (
    <div className={`rounded-2xl shadow-2xl border max-w-md mx-auto mb-20 animate-fade-in flex flex-col transition-colors overflow-hidden ${
      isDark ? 'bg-slate-900 border-blue-900/60 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
    }`} style={{ height: 'calc(100vh - 160px)' }}>
      {/* Chat Header */}
      <div className={`p-3 border-b flex items-center justify-between shrink-0 ${
        isDark ? 'bg-slate-950 border-blue-800' : 'bg-slate-50 border-slate-200'
      }`}>
        <div className="flex items-center space-x-2">
          <button onClick={() => setActiveThreadId(null)} className={`p-1 rounded-lg ${isDark ? 'hover:bg-blue-900' : 'hover:bg-slate-200'}`}>
            <ArrowLeft size={18} />
          </button>
          <img src={otherParticipant?.avatar || ''} alt={otherParticipant?.name} className="w-8 h-8 rounded-full object-cover border border-emerald-500" />
          <div>
            <p className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{otherParticipant?.name}</p>
            <p className={`text-[10px] truncate max-w-[150px] ${isDark ? 'text-amber-400' : 'text-emerald-700'}`}>{activeThread.taskTitle}</p>
          </div>
        </div>

        {/* Call & WhatsApp buttons */}
        <div className="flex items-center space-x-1.5">
          <a
            href={`tel:${otherParticipant?.phone || ''}`}
            className={`p-2 rounded-lg border transition-all ${
              isDark ? 'bg-blue-900 border-blue-700 text-emerald-400 hover:bg-blue-800' : 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'
            }`}
            title="Call"
          >
            <Phone size={16} />
          </a>
          <a
            href={`https://wa.me/${(otherParticipant?.phone || '').replace(/[^0-9]/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`p-2 rounded-lg border transition-all ${
              isDark ? 'bg-emerald-900 border-emerald-700 text-emerald-400 hover:bg-emerald-800' : 'bg-green-50 border-green-200 text-green-700 hover:bg-green-100'
            }`}
            title="WhatsApp"
          >
            <MessageCircle size={16} />
          </a>
        </div>
      </div>

      {/* Messages */}
      <div className={`flex-1 overflow-y-auto p-3 space-y-2 ${isDark ? 'bg-slate-950/50' : 'bg-slate-50/50'}`}>
        {/* Task Info Banner */}
        <div className={`text-center py-2 px-3 rounded-lg text-[10px] font-medium mx-auto max-w-[85%] ${
          isDark ? 'bg-blue-950 text-slate-400 border border-blue-800' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
        }`}>
          💼 Chat for task: <strong>{activeThread.taskTitle}</strong>
        </div>

        {activeThread.messages.map(msg => {
          const isMe = msg.senderId === currentUser.id;
          return (
            <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex items-end space-x-1.5 max-w-[80%] ${isMe ? 'flex-row-reverse space-x-reverse' : ''}`}>
                {!isMe && (
                  <img src={msg.senderAvatar} alt="" className="w-6 h-6 rounded-full object-cover shrink-0 border border-slate-600" />
                )}
                <div>
                  <div className={`px-3 py-2 rounded-2xl text-xs leading-relaxed ${
                    isMe 
                      ? (isDark ? 'bg-emerald-600 text-slate-950 rounded-br-md' : 'bg-emerald-600 text-white rounded-br-md')
                      : (isDark ? 'bg-blue-900 text-slate-100 rounded-bl-md border border-blue-800' : 'bg-white text-slate-900 rounded-bl-md border border-slate-200 shadow-sm')
                  }`}>
                    {msg.text}
                  </div>
                  <p className={`text-[9px] mt-0.5 ${isMe ? 'text-right' : 'text-left'} text-slate-400`}>{msg.timestamp}</p>
                </div>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Bar */}
      <div className={`p-3 border-t shrink-0 ${isDark ? 'bg-slate-950 border-blue-800' : 'bg-white border-slate-200'}`}>
        <div className="flex items-center space-x-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type a message..."
            className={`flex-1 p-2.5 text-xs rounded-xl focus:outline-none focus:ring-2 font-medium ${
              isDark ? 'bg-blue-950 border border-blue-800 focus:ring-emerald-400 text-white' : 'bg-slate-50 border border-slate-200 focus:ring-emerald-500 text-slate-900'
            }`}
          />
          <button
            onClick={handleSend}
            disabled={!inputText.trim()}
            className={`p-2.5 rounded-xl transition-all border ${
              inputText.trim()
                ? (isDark ? 'bg-emerald-600 hover:bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600')
                : (isDark ? 'bg-slate-800 text-slate-600 border-slate-700 cursor-not-allowed' : 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed')
            }`}
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
