
import React, { useState } from 'react';
import Icon from './Icon';
import { StylePreset, DesignStyle } from '../types';

interface StylePresetsBarProps {
  presets: StylePreset[];
  onApplyPreset: (preset: StylePreset) => void;
  onSavePreset: (name: string) => void;
  onDeletePreset: (id: string) => void;
}

const StylePresetsBar: React.FC<StylePresetsBarProps> = ({
  presets,
  onApplyPreset,
  onSavePreset,
  onDeletePreset
}) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newName, setNewName] = useState('');

  const handleSave = () => {
    if (newName.trim()) {
      onSavePreset(newName.trim());
      setNewName('');
      setIsAdding(false);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">My Style Presets</h3>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="text-[10px] font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 uppercase tracking-wider"
        >
          {isAdding ? <><Icon name="X" size={12} /> Cancel</> : <><Icon name="Plus" size={12} /> New Preset</>}
        </button>
      </div>

      {isAdding && (
        <div className="flex gap-2 animate-in slide-in-from-top-2 duration-200">
          <input 
            type="text" 
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Preset Name (e.g., 'Modern Blue')"
            className="flex-1 px-3 py-2 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-1 focus:ring-blue-500"
            autoFocus
          />
          <button 
            onClick={handleSave}
            className="px-3 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold hover:bg-blue-700 transition-colors"
          >
            Save
          </button>
        </div>
      )}

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {presets.length === 0 && !isAdding && (
          <p className="text-[10px] text-slate-400 italic">No custom presets saved.</p>
        )}
        {presets.map((preset) => (
          <div key={preset.id} className="relative group shrink-0">
            <button
              onClick={() => onApplyPreset(preset)}
              className="px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full text-[10px] font-bold hover:border-blue-500 hover:text-blue-600 transition-all flex items-center gap-2 shadow-sm"
            >
              <Icon name="Bookmark" size={10} className="text-blue-500" />
              {preset.name}
            </button>
            <button 
              onClick={() => onDeletePreset(preset.id)}
              className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
            >
              <Icon name="X" size={8} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StylePresetsBar;
