
import React, { useEffect, useState } from 'react';
import Icon from './Icon';

type ThemeMode = 'light' | 'dark';

const ThemeToggle: React.FC = () => {
  const [mode, setMode] = useState<ThemeMode>('light');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as ThemeMode | null;
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    const initialMode: ThemeMode = savedTheme || (systemPrefersDark ? 'dark' : 'light');
    applyTheme(initialMode);
    setMode(initialMode);
  }, []);

  const applyTheme = (targetMode: ThemeMode) => {
    const root = window.document.documentElement;
    root.classList.remove('dark');
    
    if (targetMode === 'dark') {
      root.classList.add('dark');
    }
    
    localStorage.setItem('theme', targetMode);
  };

  const toggleTheme = () => {
    const nextMode = mode === 'light' ? 'dark' : 'light';
    applyTheme(nextMode);
    setMode(nextMode);
  };

  return (
    <button
      onClick={toggleTheme}
      className="flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all border border-slate-200 dark:border-slate-700 shadow-sm active:scale-95 group"
      aria-label={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}
    >
      <Icon 
        name={mode === 'light' ? 'Moon' : 'Sun'} 
        size={18} 
        className={mode === 'light' ? 'text-slate-600' : 'text-amber-400'} 
      />
      <span className="text-xs font-bold uppercase tracking-wider hidden md:inline text-slate-700 dark:text-slate-200">
        {mode === 'light' ? 'Dark' : 'Light'} Mode
      </span>
    </button>
  );
};

export default ThemeToggle;
