
import React from 'react';
import Icon from './Icon';
import ThemeToggle from './ThemeToggle';
import Breadcrumbs from './Breadcrumbs';
import { SavedDesign, StylePreset, DesignSet } from '../types';

interface AppHeaderProps {
  onReset: () => void;
  isResetVisible: boolean;
  onToggleAgent: () => void;
  isAgentActive: boolean;
  designs: SavedDesign[];
  presets: StylePreset[];
  sets: DesignSet[];
  onLoadDesign: (design: SavedDesign) => void;
  onApplyPreset: (preset: StylePreset) => void;
  onLoadSet: (set: DesignSet) => void;
  currentView: 'editor' | 'library' | 'help';
  onViewChange: (view: 'editor' | 'library' | 'help') => void;
  onHelpClick?: () => void;
}

const AppHeader: React.FC<AppHeaderProps> = ({ 
  onReset, 
  isResetVisible, 
  onToggleAgent, 
  isAgentActive,
  designs,
  presets,
  sets,
  onLoadDesign,
  onApplyPreset,
  onLoadSet,
  currentView,
  onViewChange,
  onHelpClick
}) => {
  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 h-14">
      <div className="max-w-full h-full px-4 flex items-center justify-between">
        {/* Left Side: Logo & Breadcrumbs */}
        <div className="flex items-center gap-4 flex-1">
          <div 
            className="flex items-center gap-2 group cursor-pointer"
            onClick={() => onViewChange('editor')}
          >
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-blue-500/30 group-hover:scale-105 transition-transform">
              <Icon name="Sparkles" size={18} />
            </div>
          </div>
          
          <span className="text-slate-300 dark:text-slate-700 font-light" aria-hidden="true">/</span>
          
          <Breadcrumbs 
            onReset={onReset} 
            isResetVisible={isResetVisible}
            designs={designs}
            presets={presets}
            sets={sets}
            onLoadDesign={onLoadDesign}
            onApplyPreset={onApplyPreset}
            onLoadSet={onLoadSet}
            currentView={currentView === 'help' ? 'library' : currentView}
            onViewChange={onViewChange as any}
          />
        </div>

        {/* Right Side: Search, Feedback, Toggle, User */}
        <div className="flex items-center gap-3">
          <div className="hidden lg:flex items-center mr-4">
            <span className="text-[12px] font-medium text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 transition-colors cursor-pointer mr-6">
              Feedback
            </span>
            <div className="relative group">
              <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                <Icon name="Search" size={14} className="text-slate-400" />
              </div>
              <input 
                type="text" 
                placeholder="Search..." 
                className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg pl-9 pr-12 py-1.5 text-xs focus:ring-1 focus:ring-blue-500 outline-none w-48 transition-all focus:w-64"
                readOnly
              />
              <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                <span className="text-[10px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-1 rounded text-slate-400">⌘K</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 border-l border-slate-200 dark:border-slate-800 pl-4 ml-2">
            <button 
              onClick={onHelpClick}
              className={`p-2 transition-colors rounded-lg ${currentView === 'help' ? 'bg-blue-600/10 text-blue-600' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'}`} 
              aria-label="Help"
            >
              <Icon name="CircleHelp" size={18} />
            </button>
            <ThemeToggle />
            
            {/* Toggle Agent Panel Button */}
            <div className="relative group/tooltip">
              <button 
                onClick={onToggleAgent}
                className={`p-2 rounded-lg transition-all duration-200 active:scale-90 ${
                  isAgentActive 
                    ? 'bg-blue-600/10 text-blue-600 dark:text-blue-400 border border-blue-600/20' 
                    : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
                }`} 
                aria-label="Toggle Agent Panel"
                aria-expanded={isAgentActive}
                title="View Agent"
              >
                <Icon name="Terminal" size={18} />
              </button>
              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-slate-900 text-white text-[10px] font-bold uppercase tracking-widest rounded opacity-0 group-hover/tooltip:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-[100] shadow-xl border border-white/10">
                View Agent
              </div>
            </div>

            <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 flex items-center justify-center overflow-hidden cursor-pointer hover:ring-2 hover:ring-blue-500 transition-all">
              <Icon name="User" size={18} className="text-slate-400" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AppHeader;
