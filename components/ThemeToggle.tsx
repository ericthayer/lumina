
import React, { useEffect, useState } from 'react';
import Icon from './Icon';

type ThemeMode = 'light' | 'dark' | 'lumina';

const ThemeToggle: React.FC = () => {
  const [mode, setMode] = useState<ThemeMode>('light');

  useEffect(() => {
    // Initial theme detection
    const savedTheme = localStorage.getItem('theme') as ThemeMode | null;
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    const initialMode: ThemeMode = savedTheme || (systemPrefersDark ? 'dark' : 'light');
    applyTheme(initialMode);
    setMode(initialMode);
  }, []);

  const applyTheme = (targetMode: ThemeMode) => {
    const root = window.document.documentElement;
    
    // Clear existing theme classes
    root.classList.remove('dark', 'theme-lumina');
    
    if (targetMode === 'dark') {
      root.classList.add('dark');
    } else if (targetMode === 'lumina') {
      root.classList.add('theme-lumina');
    }
    
    localStorage.setItem('theme', targetMode);
  };

  const toggleTheme = () => {
    let nextMode: ThemeMode;
    
    if (mode === 'light') {
      nextMode = 'dark';
    } else if (mode === 'dark') {
      nextMode = 'lumina';
    } else {
      nextMode = 'light';
    }
    
    applyTheme(nextMode);
    setMode(nextMode);
  };

  const getThemeDetails = () => {
    switch (mode) {
      case 'dark':
        return { icon: 'Moon' as const, label: 'Dark Mode', colorClass: 'text-slate-400' };
      case 'lumina':
        return { icon: 'Palette' as const, label: 'Lumina Theme', colorClass: 'text-rose-500' };
      default:
        return { icon: 'Sun' as const, label: 'Light Mode', colorClass: 'text-amber-500' };
    }
  };

  const { icon, label, colorClass } = getThemeDetails();

  return (
    <button
      onClick={toggleTheme}
      className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all border border-slate-200 dark:border-slate-700 shadow-sm active:scale-95"
      aria-label={`Current theme: ${label}. Click to switch.`}
    >
      <Icon name={icon} size={18} className={colorClass} />
      <span className="text-xs font-bold uppercase tracking-wider hidden md:inline">{label}</span>
    </button>
  );
};

export default ThemeToggle;
