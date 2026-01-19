
import React, { useState } from 'react';
import Icon from './Icon';
import { StyleOption } from '../types';

interface StyleInfoCardProps {
  style: StyleOption;
}

const StyleInfoCard: React.FC<StyleInfoCardProps> = ({ style }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="inline-flex flex-col flex-1">
      {/* Trigger / Header Area */}
      <button 
        onClick={() => setIsExpanded(!isExpanded)}
        className="group flex items-center gap-3 px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full hover:border-blue-500 dark:hover:border-blue-500 transition-all shadow-sm"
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
          name={isExpanded ? 'ChevronUp' : 'ChevronDown'} 
          size={16} 
          className={`text-slate-400 group-hover:text-blue-500 transition-transform ${isExpanded ? 'rotate-0' : 'rotate-0'}`}
        />
      </button>
      
      {/* Collapsible Content */}
      {isExpanded && (
        <div className="absolute left-0 right-0 mt-2 z-20 animate-in fade-in zoom-in-95 duration-200">
          <div className="mx-4 md:mx-0 p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl ring-1 ring-black/5 dark:ring-white/5">
            <div className="flex items-start gap-4">
              <div className="hidden sm:flex w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 items-center justify-center text-blue-600 shrink-0">
                <Icon name="Sparkles" size={24} />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-blue-600 uppercase tracking-wider">About {style.label}</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {style.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StyleInfoCard;
