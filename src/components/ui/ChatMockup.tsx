import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCheck, RotateCcw } from 'lucide-react';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot' | 'alert';
  text: string;
  time: string;
}

interface ChatMockupProps {
  title: string;
  subtitle?: string;
  messages: ChatMessage[];
  label?: string;
}

/**
 * Auto-playing WhatsApp-style chat mockup for demonstrating bot flows.
 */
export const ChatMockup: React.FC<ChatMockupProps> = ({
  title,
  subtitle = 'Illustrative demo',
  messages,
  label = 'Illustrative demo',
}) => {
  const [visibleCount, setVisibleCount] = useState(1);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setVisibleCount((prev) => (prev >= messages.length ? 1 : prev + 1));
    }, 2400);
    return () => window.clearInterval(timer);
  }, [messages.length]);

  return (
    <div className="rounded-2xl border border-glass-border bg-[#071422] overflow-hidden shadow-card">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#0c1f35] border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-[#04131c] font-display font-bold text-xs">
            {title.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <p className="text-xs font-semibold text-white leading-tight">{title}</p>
            <p className="text-[10px] text-emerald-300/80">{subtitle}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-400/25">
            {label}
          </span>
          <button
            type="button"
            onClick={() => setVisibleCount(1)}
            aria-label="Replay chat demo"
            className="text-slate-400 hover:text-white transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Chat Body */}
      <div className="p-3.5 space-y-2.5 min-h-[210px] bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.06),transparent_55%)]">
        <AnimatePresence initial={false}>
          {messages.slice(0, visibleCount).map((msg) => {
            const isUser = msg.sender === 'user';
            const isAlert = msg.sender === 'alert';
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-xl px-3 py-2 text-xs leading-relaxed ${
                    isUser
                      ? 'bg-[#124b43] text-emerald-50 rounded-tr-sm'
                      : isAlert
                      ? 'bg-amber-500/15 border border-amber-400/40 text-amber-100 rounded-tl-sm'
                      : 'bg-white/10 border border-white/10 text-slate-100 rounded-tl-sm'
                  }`}
                >
                  <p>{msg.text}</p>
                  <span className="mt-1 flex items-center justify-end gap-1 text-[9px] text-slate-300/70">
                    {msg.time}
                    {isUser && <CheckCheck className="w-3 h-3 text-cyan-300" />}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};
