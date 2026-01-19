
import React, { useState, useRef, useEffect } from 'react';
import Icon from './Icon';

interface ProjectSelectorPopoverProps {
  currentView: 'editor' | 'library';
  onViewChange: (view: 'editor' | 'library') => void;
}

const ProjectSelectorPopover: React.FC<ProjectSelectorPopoverProps> = ({ currentView, onViewChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const options = [
    { id: 'editor', name: 'Design Builder', badge: 'FREE', icon: 'Sparkles' as const },
    { id: 'library', name: 'Design Library', badge: 'v1', icon: 'Database' as const },
  ];

  const currentOption = options.find(o => o.id === currentView) || options[0];

  return (
    <div className="relative" ref={popoverRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-2 py-1 rounded-md transition-all ${
          isOpen ? 'bg-slate-100 dark:bg-slate-800' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
        }`}
        aria-label="Select feature"
        aria-expanded={isOpen}
      >
        <Icon name={currentOption.icon} size={16} className="text-slate-400" />
        <span className="text-slate-900 dark:text-slate-100 font-semibold whitespace-nowrap hidden sm:inline">{currentOption.name}</span>
        <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-tighter border transition-colors ${
          currentOption.id === 'editor' 
            ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border-blue-200/50' 
            : 'bg-slate-100 dark:bg-slate-800 text-slate-500 border-slate-200 dark:border-slate-700'
        }`}>
          {currentOption.badge}
        </span>
        <Icon name="ChevronsUpDown" size={14} className="text-slate-400" />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-56 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl z-[60] overflow-hidden animate-in fade-in zoom-in-95 duration-200 origin-top-left">
          <div className="p-1.5 bg-slate-50/50 dark:bg-slate-800/30 border-b border-slate-100 dark:border-slate-800">
             <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2">Switch View</span>
          </div>
          <div className="p-1">
            {options.map((option) => (
              <button
                key={option.id}
                onClick={() => {
                  onViewChange(option.id as any);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 text-left rounded-lg transition-all group ${
                  currentView === option.id 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
                    : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon 
                    name={option.icon} 
                    size={14} 
                    className={currentView === option.id ? 'text-white' : 'text-slate-400 group-hover:text-blue-500'} 
                  />
                  <span className="text-xs font-bold">{option.name}</span>
                </div>
                <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold border uppercase tracking-tighter ${
                  currentView === option.id 
                    ? 'bg-white/20 border-white/30 text-white' 
                    : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500'
                }`}>
                  {option.badge}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectSelectorPopover;
