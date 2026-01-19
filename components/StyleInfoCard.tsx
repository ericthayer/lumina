
import React, { useState, useRef, useEffect } from 'react';
import Icon from './Icon';
import { StyleOption } from '../types';

interface StyleInfoCardProps {
  style: StyleOption;
}

const StyleInfoCard: React.FC<StyleInfoCardProps> = ({ style }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsExpanded(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative inline-flex flex-col" ref={containerRef}>
      {/* Trigger Button - Higher Z-index to stay on top */}
      <button 
        onClick={() => setIsExpanded(!isExpanded)}
        className={`relative z-50 flex items-center gap-3 px-3 py-1.5 bg-white dark:bg-slate-900 border transition-all shadow-sm rounded-full ${
          isExpanded ? 'border-blue-500 ring-2 ring-blue-500/20' : 'border-slate-200 dark:border-slate-800 hover:border-blue-500'
        }`}
        aria-expanded={isExpanded}
      >
        <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center text-blue-600">
          <Icon name="Info" size={14} />
        </div>
        <div className="flex items-center gap-2 text-left">
          <span className="hidden sm:inline text-[10px] font-bold text-blue-600 uppercase tracking-widest whitespace-nowrap">Style Spotlight</span>
          <span className="text-sm font-bold text-slate-900 dark:text-slate-100 whitespace-nowrap">{style.label}</span>
        </div>
        <Icon 
          name={isExpanded ? 'X' : 'ChevronDown'} 
          size={16} 
          className={`text-slate-400 transition-colors ${isExpanded ? 'text-red-500' : ''}`}
        />
      </button>
      
      {/* Expanded Content Panel */}
      {isExpanded && (
        <div className="absolute left-0 top-[120%] z-40 w-80 animate-in fade-in zoom-in-95 duration-200 origin-top-left">
          {/* Arrow */}
          <div className="absolute -top-1.5 left-6 w-3 h-3 bg-white dark:bg-slate-900 border-l border-t border-slate-200 dark:border-slate-800 rotate-45 z-0" />
          
          <div className="relative p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl ring-1 ring-black/5">
            <div className="flex items-start gap-4">
              <div className="hidden sm:flex w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 items-center justify-center text-blue-600 shrink-0">
                <Icon name="Sparkles" size={24} />
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-blue-600 uppercase tracking-wider">About {style.label}</h4>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {style.description}
                </p>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              <button 
                onClick={() => setIsExpanded(false)}
                className="text-xs font-bold text-slate-400 hover:text-slate-600 uppercase tracking-widest px-2 py-1"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StyleInfoCard;
