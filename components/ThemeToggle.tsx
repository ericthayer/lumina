
import React, { useEffect, useState } from 'react';
import Icon from './Icon';

type ThemeMode = 'light' | 'dark';

const ThemeToggle: React.FC = () => {
  const [mode, setMode] = useState<ThemeMode>('light');

  // Function to apply the theme to the DOM and persist to localStorage
  const applyTheme = (targetMode: ThemeMode) => {
    const root = window.document.documentElement;
    if (targetMode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', targetMode);
    setMode(targetMode);
  };

  useEffect(() => {
    // 1. Check for manual user override in localStorage
    const savedTheme = localStorage.getItem('theme') as ThemeMode | null;
    
    // 2. Fall back to system preference if no manual setting exists
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    const initialMode: ThemeMode = savedTheme || (systemPrefersDark ? 'dark' : 'light');
    applyTheme(initialMode);

    // Watch for system preference changes (only if user hasn't set a manual override)
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      if (!localStorage.getItem('theme')) {
        applyTheme(e.matches ? 'dark' : 'light');
      }
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const handleToggle = () => {
    const nextMode = mode === 'light' ? 'dark' : 'light';
    applyTheme(nextMode);
  };

  return (
    <button
      onClick={handleToggle}
      className={`
        group relative flex items-center gap-3 px-4 py-2 rounded-full border transition-all duration-300 shadow-sm active:scale-95
        ${mode === 'light' 
          ? 'bg-white border-slate-200 text-slate-900 hover:border-blue-600 hover:shadow-md' 
          : 'bg-slate-900 border-slate-700 text-white hover:border-blue-400 hover:shadow-lg'}
      `}
      aria-label={`Toggle dark mode. Current theme: ${mode}. Click to switch to ${mode === 'light' ? 'dark' : 'light'} mode.`}
      title={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}
    >
      <div className="flex items-center justify-center w-5 h-5 overflow-hidden">
        {mode === 'light' ? (
          <Icon 
            name="Moon" 
            size={18} 
            className="text-slate-700 group-hover:text-blue-600 transition-colors animate-in slide-in-from-bottom-2 duration-300" 
          />
        ) : (
          <Icon 
            name="Sun" 
            size={18} 
            className="text-amber-400 group-hover:text-amber-300 transition-colors animate-in slide-in-from-top-2 duration-300" 
          />
        )}
      </div>
      <span className="text-[11px] font-bold uppercase tracking-widest">
        {mode === 'light' ? 'Light' : 'Dark'}
      </span>
      {/* Visual Indicator of active state */}
      <div className={`
        absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full transition-all duration-300
        ${mode === 'light' ? 'bg-blue-600 scale-x-0 group-hover:scale-x-100' : 'bg-amber-400 scale-x-0 group-hover:scale-x-100'}
      `} />
    </button>
  );
};

export default ThemeToggle;
