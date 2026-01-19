
import React from 'react';
import Icon from './Icon';
import QuickViewPopover from './QuickViewPopover';
import ProjectSelectorPopover from './ProjectSelectorPopover';
import { SavedDesign, StylePreset, DesignSet } from '../types';

interface BreadcrumbsProps {
  onReset?: () => void;
  isResetVisible: boolean;
  designs: SavedDesign[];
  presets: StylePreset[];
  sets: DesignSet[];
  onLoadDesign: (design: SavedDesign) => void;
  onApplyPreset: (preset: StylePreset) => void;
  onLoadSet: (set: DesignSet) => void;
  currentView: 'editor' | 'library';
  onViewChange: (view: 'editor' | 'library') => void;
}

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ 
  onReset, 
  isResetVisible,
  designs,
  presets,
  sets,
  onLoadDesign,
  onApplyPreset,
  onLoadSet,
  currentView,
  onViewChange
}) => {
  return (
    <nav className="flex items-center text-sm font-medium" aria-label="Breadcrumb">
      <ol className="flex items-center space-x-2 md:space-x-4">
        {/* Project Segment - With Selector Popover */}
        <li className="flex items-center">
          <ProjectSelectorPopover 
            currentView={currentView} 
            onViewChange={onViewChange} 
          />
        </li>

        <li className="text-slate-300 dark:text-slate-700 font-light" aria-hidden="true">/</li>

        {/* Workspace Segment - Uses QuickViewPopover */}
        <li className="flex items-center">
          <QuickViewPopover 
            designs={designs}
            presets={presets}
            sets={sets}
            onLoadDesign={onLoadDesign}
            onApplyPreset={onApplyPreset}
            onLoadSet={onLoadSet}
            currentView={currentView}
          />
        </li>

        {isResetVisible && currentView === 'editor' && (
          <>
            <li className="text-slate-300 dark:text-slate-700 font-light" aria-hidden="true">/</li>
            <li className="flex items-center">
              <button 
                onClick={onReset}
                className="flex items-center gap-2 px-3 py-1 rounded-md bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-800/50 hover:bg-blue-100 dark:hover:bg-blue-800 transition-all font-bold active:scale-95"
                aria-label="Reset workspace"
              >
                <Icon name="Plug" size={14} />
                Reset
              </button>
            </li>
          </>
        )}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
