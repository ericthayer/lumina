
import React, { useState, useRef, useEffect, useMemo } from 'react';
import Icon from './Icon';
import { SavedDesign, StylePreset, DesignSet } from '../types';

type ViewMode = 'DESIGNS' | 'PRESETS' | 'SETS';

interface QuickViewPopoverProps {
  designs: SavedDesign[];
  presets: StylePreset[];
  sets: DesignSet[];
  onLoadDesign: (design: SavedDesign) => void;
  onApplyPreset: (preset: StylePreset) => void;
  onLoadSet: (set: DesignSet) => void;
  currentView: 'editor' | 'library';
}

const QuickViewPopover: React.FC<QuickViewPopoverProps> = ({
  designs,
  presets,
  sets,
  onLoadDesign,
  onApplyPreset,
  onLoadSet,
  currentView
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<ViewMode>('DESIGNS');
  const popoverRef = useRef<HTMLDivElement>(null);

  // Available modes based on current view
  const availableModes = useMemo(() => {
    const base: ViewMode[] = ['DESIGNS', 'PRESETS'];
    if (currentView === 'library') {
      base.push('SETS');
    }
    return base;
  }, [currentView]);

  // Ensure current mode is valid when view changes
  useEffect(() => {
    if (!availableModes.includes(mode)) {
      setMode('DESIGNS');
    }
  }, [availableModes, mode]);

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

  const toggleMode = (e: React.MouseEvent) => {
    e.stopPropagation();
    const currentIndex = availableModes.indexOf(mode);
    const nextIndex = (currentIndex + 1) % availableModes.length;
    setMode(availableModes[nextIndex]);
  };

  const getActiveList = () => {
    switch (mode) {
      case 'DESIGNS': return designs;
      case 'PRESETS': return presets;
      case 'SETS': return sets;
      default: return [];
    }
  };

  const activeList = getActiveList();

  return (
    <div className="relative" ref={popoverRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-2 py-1 rounded-md transition-all ${
          isOpen ? 'bg-slate-100 dark:bg-slate-800' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
        }`}
        aria-label="Toggle saved items view"
        aria-expanded={isOpen}
      >
        <Icon name="Box" size={16} className="text-slate-400" />
        <span className="text-slate-900 dark:text-slate-100 font-semibold whitespace-nowrap hidden sm:inline">Saved</span>
        
        {/* Mode Switching Tag */}
        <span 
          onClick={toggleMode}
          className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-500 border border-amber-200 dark:border-amber-800/50 uppercase tracking-tighter cursor-pointer hover:bg-amber-200 dark:hover:bg-amber-800 transition-colors"
          title={`Click to cycle between ${availableModes.join(', ')}`}
        >
          {mode}
        </span>
        
        <Icon name="ChevronsUpDown" size={14} className="text-slate-400" />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-64 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl z-[60] overflow-hidden animate-in fade-in zoom-in-95 duration-200 origin-top-left">
          <div className="p-3 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Quick View: {mode}</span>
            <span className="text-[10px] font-bold text-slate-500">{activeList.length} Items</span>
          </div>
          
          <div className="max-h-80 overflow-y-auto scrollbar-hide py-1">
            {activeList.length === 0 ? (
              <div className="px-4 py-8 text-center space-y-2">
                <Icon name="Inbox" size={24} className="mx-auto text-slate-300 dark:text-slate-700" />
                <p className="text-[11px] text-slate-400 italic">No {mode.toLowerCase()} found.</p>
              </div>
            ) : (
              activeList.map((item: any) => (
                <button
                  key={item.id}
                  onClick={() => {
                    if (mode === 'DESIGNS') onLoadDesign(item);
                    else if (mode === 'PRESETS') onApplyPreset(item);
                    else if (mode === 'SETS') onLoadSet(item);
                    setIsOpen(false);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group border-b border-slate-50 dark:border-slate-800 last:border-0"
                >
                  <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 overflow-hidden flex-shrink-0 flex items-center justify-center border border-slate-200 dark:border-slate-700">
                    {mode === 'DESIGNS' ? (
                      <img src={item.generatedImage} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                    ) : mode === 'PRESETS' ? (
                      <Icon name="Bookmark" size={16} className="text-blue-500" />
                    ) : (
                      <Icon name="Layers" size={16} className="text-amber-500" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">{item.name}</p>
                    <p className="text-[10px] text-slate-400 truncate">
                      {mode === 'DESIGNS' ? item.style : mode === 'PRESETS' ? `Refined ${item.style}` : `${item.designIds?.length || 0} Images`}
                    </p>
                  </div>
                  <Icon name="ChevronRight" size={14} className="text-slate-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
                </button>
              ))
            )}
          </div>

          <div className="p-2 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
            <button 
              className="w-full py-2 text-[10px] font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 uppercase tracking-widest text-center"
              onClick={() => setIsOpen(false)}
            >
              Close Menu
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuickViewPopover;
