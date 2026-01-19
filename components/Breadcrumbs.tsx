
import React from 'react';
import Icon from './Icon';

interface BreadcrumbsProps {
  onReset?: () => void;
  isResetVisible: boolean;
}

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ onReset, isResetVisible }) => {
  return (
    <nav className="flex items-center text-sm font-medium" aria-label="Breadcrumb">
      <ol className="flex items-center space-x-2 md:space-x-4">
        {/* Project Segment */}
        <li className="flex items-center">
          <div className="flex items-center gap-2 px-2 py-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 cursor-default transition-colors">
            <Icon name="Database" size={16} className="text-slate-400" />
            <span className="text-slate-900 dark:text-slate-100 font-semibold whitespace-nowrap">Lumina Design</span>
            <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-500 border border-slate-200 dark:border-slate-700 uppercase tracking-tighter">FREE</span>
            <Icon name="ChevronsUpDown" size={14} className="text-slate-400" />
          </div>
        </li>

        <li className="text-slate-300 dark:text-slate-700 font-light" aria-hidden="true">/</li>

        {/* Workspace Segment */}
        <li className="flex items-center">
          <div className="flex items-center gap-2 px-2 py-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 cursor-default transition-colors">
            <Icon name="Box" size={16} className="text-slate-400" />
            <span className="text-slate-900 dark:text-slate-100 font-semibold whitespace-nowrap">Workspace</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-500 border border-amber-200 dark:border-amber-800/50 uppercase tracking-tighter">PRODUCTION</span>
            <Icon name="ChevronsUpDown" size={14} className="text-slate-400" />
          </div>
        </li>

        {isResetVisible && (
          <>
            <li className="text-slate-300 dark:text-slate-700 font-light" aria-hidden="true">/</li>
            <li className="flex items-center">
              <button 
                onClick={onReset}
                className="flex items-center gap-2 px-3 py-1 rounded-md bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-800/50 hover:bg-blue-100 dark:hover:bg-blue-800 transition-all font-bold active:scale-95"
                aria-label="Reset workspace"
              >
                <Icon name="Plug" size={14} />
                Connect / Reset
              </button>
            </li>
          </>
        )}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
