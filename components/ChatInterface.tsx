
import React, { useState, useRef, useEffect, useMemo } from 'react';
import Icon from './Icon';
import { ChatMessage, DesignStyle } from '../types';

interface ChatInterfaceProps {
  onSendMessage: (msg: string) => void;
  messages: ChatMessage[];
  isTyping: boolean;
  onClearChat: () => void;
  currentStyle: DesignStyle;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ onSendMessage, messages, isTyping, onClearChat, currentStyle }) => {
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      const newHeight = Math.min(textareaRef.current.scrollHeight, 150);
      textareaRef.current.style.height = `${newHeight}px`;
    }
  }, [input]);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isTyping) return;
    onSendMessage(input.trim());
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const suggestions = useMemo(() => {
    const base = [
      `Tell me more about ${currentStyle}`,
      "Keep layout but make the rug blue",
      "Suggest accent colors",
    ];
    
    const styleSpecific: Record<string, string[]> = {
      'Mid-Century Modern': ["Suggest teak furniture", "Modern lighting ideas"],
      'Scandinavian': ["Hygge decor tips", "Light wood accent ideas"],
      'Industrial': ["Exposed brick decor", "Metal furniture tips"],
      'Bohemian': ["Plant arrangement ideas", "Layered rug suggestions"],
      'Minimalist': ["Decluttering tips", "Neutral palette ideas"],
      'Japandi': ["Zen garden accents", "Natural material focus"],
    };

    return [...base, ...(styleSpecific[currentStyle] || [])];
  }, [currentStyle]);

  return (
    <div className="flex flex-col h-[600px] bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden transition-colors">
      {/* Header */}
      <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400">
              <Icon name="Bot" size={20} />
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-green-500 border-2 border-white dark:border-slate-900" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm">Lumina Design Bot</h3>
            <span className="text-[10px] font-bold text-green-600 uppercase tracking-widest">Active Now</span>
          </div>
        </div>
        <button 
          onClick={onClearChat}
          className="p-2 text-slate-400 hover:text-red-500 transition-colors"
          title="Clear Chat History"
          aria-label="Clear chat history"
        >
          <Icon name="Trash2" size={18} />
        </button>
      </div>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-5 space-y-6 scroll-smooth bg-slate-50/30 dark:bg-slate-900/30"
      >
        {messages.map((msg, idx) => (
          <div 
            key={idx} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[90%] px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm transition-all ${
              msg.role === 'user' 
                ? 'bg-blue-600 text-white rounded-tr-none font-medium' 
                : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-tl-none border border-slate-100 dark:border-slate-700'
            }`}>
              <div className="whitespace-pre-wrap">{msg.text}</div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white dark:bg-slate-800 px-4 py-3 rounded-2xl rounded-tl-none shadow-sm border border-slate-100 dark:border-slate-700">
              <div className="flex gap-1.5 items-center h-4">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-600/40 animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-1.5 h-1.5 rounded-full bg-blue-600/60 animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Suggestions */}
      <div className="px-5 py-2 overflow-x-auto bg-white dark:bg-slate-900 border-t border-slate-50 dark:border-slate-800 scrollbar-hide">
        <div className="flex gap-2 whitespace-nowrap">
          {suggestions.map((s, i) => (
            <button
              key={i}
              onClick={() => onSendMessage(s)}
              disabled={isTyping}
              className="px-3 py-1.5 text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full border border-slate-200 dark:border-slate-700 hover:border-blue-500 hover:text-blue-600 transition-all active:scale-95 disabled:opacity-50"
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="p-5 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
        <div className="relative flex items-end gap-2 group">
          <textarea
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask for changes or design tips..."
            className="w-full pl-4 pr-12 py-3.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl focus:ring-2 focus:ring-blue-600 focus:border-transparent focus:bg-white dark:focus:bg-slate-800 outline-none text-slate-900 dark:text-slate-100 transition-all shadow-inner resize-none min-h-[52px] max-h-[150px] leading-relaxed text-sm"
          />
          <button 
            onClick={() => handleSubmit()}
            disabled={!input.trim() || isTyping}
            className="absolute right-2 bottom-2 p-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-30 text-white rounded-xl transition-all shadow-lg active:scale-95 disabled:scale-100"
            aria-label="Send message"
          >
            <Icon name="Send" size={18} />
          </button>
        </div>
        <div className="mt-3 flex justify-between items-center px-1">
          <span className="text-[9px] text-slate-400 uppercase tracking-widest font-bold">
            Enter to send • Shift + Enter for new line
          </span>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
