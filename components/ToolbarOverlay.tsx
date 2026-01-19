
import React, { useState, useRef, useEffect } from 'react';
import IconButton from './IconButton';
import Icon from './Icon';
import { StylePreset } from '../types';

interface ToolbarOverlayProps {
  onSave: () => void;
  onToggleOrientation: () => void;
  onViewFiles: () => void;
  onShare: () => void;
  onResetStyle: () => void;
  onResetAll: () => void;
  isVertical: boolean;
  afterImage?: string; 
  stylePresets: StylePreset[];
  onApplyPreset: (preset: StylePreset) => void;
  onSavePreset: (name: string) => void;
  onDeletePreset: (id: string) => void;
}

const ToolbarOverlay: React.FC<ToolbarOverlayProps> = ({
  onSave,
  onToggleOrientation,
  onViewFiles,
  onShare,
  onResetStyle,
  onResetAll,
  isVertical,
  afterImage,
  stylePresets,
  onApplyPreset,
  onSavePreset,
  onDeletePreset
}) => {
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [showResetMenu, setShowResetMenu] = useState(false);
  const [showSaveMenu, setShowSaveMenu] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState(false);
  const [isAddingPreset, setIsAddingPreset] = useState(false);
  const [newPresetName, setNewPresetName] = useState('');
  
  const shareMenuRef = useRef<HTMLDivElement>(null);
  const resetMenuRef = useRef<HTMLDivElement>(null);
  const saveMenuRef = useRef<HTMLDivElement>(null);

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (shareMenuRef.current && !shareMenuRef.current.contains(event.target as Node)) {
        setShowShareMenu(false);
      }
      if (resetMenuRef.current && !resetMenuRef.current.contains(event.target as Node)) {
        setShowResetMenu(false);
      }
      if (saveMenuRef.current && !saveMenuRef.current.contains(event.target as Node)) {
        setShowSaveMenu(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCopyLink = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(window.location.href);
    setCopyFeedback(true);
    setTimeout(() => {
      setCopyFeedback(false);
      setShowShareMenu(false);
    }, 2000);
  };

  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (afterImage) {
      const link = document.createElement('a');
      link.href = afterImage;
      link.download = `lumina-reimagined-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
    setShowShareMenu(false);
  };

  const handleSavePreset = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (newPresetName.trim()) {
      onSavePreset(newPresetName.trim());
      setNewPresetName('');
      setIsAddingPreset(false);
    }
  };

  return (
    <div className="absolute bottom-4 right-4 z-40 flex items-center gap-1 p-1.5 bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl ring-1 ring-black/20 animate-in fade-in slide-in-from-bottom-2 duration-500">
      
      {/* Save Button with Popover */}
      <div className="relative" ref={saveMenuRef}>
        <IconButton 
          name="Heart" 
          onClick={(e) => { 
            e.stopPropagation(); 
            setShowSaveMenu(!showSaveMenu);
            setShowShareMenu(false);
            setShowResetMenu(false);
          }} 
          label="Save & Presets" 
          isActive={showSaveMenu}
        />
        
        {showSaveMenu && (
          <div className="absolute bottom-full left-0 mb-3 w-64 bg-slate-900/95 backdrop-blur-2xl border border-white/10 rounded-xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-200 z-50">
            <div className="p-2.5 space-y-3">
              {/* Save current design action */}
              <button
                onClick={(e) => { e.stopPropagation(); onSave(); setShowSaveMenu(false); }}
                className="flex items-center gap-3 w-full px-3 py-2.5 text-left text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors shadow-lg shadow-blue-500/20 group"
              >
                <Icon name="Heart" size={14} className="fill-white group-hover:scale-110 transition-transform" />
                <span>Save to My Designs</span>
              </button>

              <div className="h-px bg-white/10 mx-1" />

              {/* Style Presets Header */}
              <div className="px-1 flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Style Presets</span>
                <button 
                  onClick={(e) => { e.stopPropagation(); setIsAddingPreset(!isAddingPreset); }}
                  className="text-[10px] font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1 uppercase tracking-wider"
                >
                  {isAddingPreset ? 'Cancel' : 'New Preset'}
                </button>
              </div>

              {/* Add New Preset Input */}
              {isAddingPreset && (
                <div className="flex gap-2 animate-in slide-in-from-top-2 duration-200" onClick={e => e.stopPropagation()}>
                  <input 
                    type="text" 
                    value={newPresetName}
                    onChange={(e) => setNewPresetName(e.target.value)}
                    placeholder="Preset Name"
                    className="flex-1 px-3 py-2 text-xs bg-white/5 border border-white/10 rounded-lg outline-none focus:ring-1 focus:ring-blue-500 text-white"
                    autoFocus
                  />
                  <button 
                    onClick={handleSavePreset}
                    className="px-3 py-2 bg-blue-600 text-white rounded-lg text-[10px] font-bold hover:bg-blue-500 transition-colors"
                  >
                    Save
                  </button>
                </div>
              )}

              {/* Presets List */}
              <div className="space-y-1.5 max-h-48 overflow-y-auto scrollbar-hide">
                {stylePresets.length === 0 && !isAddingPreset && (
                  <p className="px-3 py-4 text-[10px] text-slate-500 italic text-center">No presets saved yet.</p>
                )}
                {stylePresets.map((preset) => (
                  <div key={preset.id} className="group relative flex items-center">
                    <button
                      onClick={(e) => { e.stopPropagation(); onApplyPreset(preset); setShowSaveMenu(false); }}
                      className="flex-1 flex items-center gap-3 px-3 py-2 text-left text-xs font-bold text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-all"
                    >
                      <Icon name="Bookmark" size={12} className="text-blue-400" />
                      <span className="truncate">{preset.name}</span>
                    </button>
                    <button 
                      onClick={(e) => { e.stopPropagation(); onDeletePreset(preset.id); }}
                      className="p-2 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Icon name="X" size={12} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute top-full left-5 -mt-1 w-2 h-2 bg-slate-900 border-r border-b border-white/10 rotate-45" />
          </div>
        )}
      </div>

      <IconButton 
        name={isVertical ? "Columns2" : "Rows2"} 
        onClick={(e) => { e.stopPropagation(); onToggleOrientation(); }} 
        label={isVertical ? "Horizontal View" : "Vertical View"} 
      />
      <IconButton 
        name="Folder" 
        onClick={(e) => { e.stopPropagation(); onViewFiles(); }} 
        label="View Saved" 
      />
      
      {/* Share Button with Popover */}
      <div className="relative" ref={shareMenuRef}>
        <IconButton 
          name="Share2" 
          onClick={(e) => { 
            e.stopPropagation(); 
            setShowShareMenu(!showShareMenu); 
            setShowResetMenu(false);
            setShowSaveMenu(false);
            onShare(); 
          }} 
          label="Share" 
          isActive={showShareMenu}
        />
        
        {showShareMenu && (
          <div className="absolute bottom-full right-0 mb-3 w-48 bg-slate-900/95 backdrop-blur-2xl border border-white/10 rounded-xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-200 z-50">
            <div className="p-1.5 flex flex-col gap-1">
              <button
                onClick={handleDownload}
                className="flex items-center gap-3 w-full px-3 py-2 text-left text-xs font-bold text-white/90 hover:bg-white/10 rounded-lg transition-colors group"
              >
                <Icon name="Download" size={14} className="text-blue-400 group-hover:scale-110 transition-transform" />
                <span>Download Image</span>
              </button>
              
              <button
                onClick={handleCopyLink}
                className="flex items-center gap-3 w-full px-3 py-2 text-left text-xs font-bold text-white/90 hover:bg-white/10 rounded-lg transition-colors group"
              >
                <Icon 
                  name={copyFeedback ? "Check" : "Link"} 
                  size={14} 
                  className={`${copyFeedback ? "text-green-400" : "text-blue-400"} group-hover:scale-110 transition-transform`} 
                />
                <span>{copyFeedback ? "Link Copied!" : "Copy Link"}</span>
              </button>
            </div>
            <div className="absolute top-full right-5 -mt-1 w-2 h-2 bg-slate-900 border-r border-b border-white/10 rotate-45" />
          </div>
        )}
      </div>
      
      <div className="w-px h-6 bg-white/10 mx-1" />
      
      {/* Reset/Restart Button with Popover */}
      <div className="relative" ref={resetMenuRef}>
        <IconButton 
          name="RotateCcw" 
          onClick={(e) => { 
            e.stopPropagation(); 
            setShowResetMenu(!showResetMenu);
            setShowShareMenu(false);
            setShowSaveMenu(false);
          }} 
          label="Reset or Restart"
          isActive={showResetMenu}
          className={showResetMenu ? "bg-red-600 !text-white" : "text-red-400 hover:text-red-300 hover:bg-red-500/10"}
        />

        {showResetMenu && (
          <div className="absolute bottom-full right-0 mb-3 w-52 bg-slate-900/95 backdrop-blur-2xl border border-white/10 rounded-xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-200 z-50">
            <div className="p-1.5 flex flex-col gap-1">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onResetStyle();
                  setShowResetMenu(false);
                }}
                className="flex items-center gap-3 w-full px-3 py-2 text-left text-xs font-bold text-white/90 hover:bg-white/10 rounded-lg transition-colors group"
              >
                <Icon name="Undo2" size={14} className="text-amber-400 group-hover:rotate-[-45deg] transition-transform" />
                <span>Reset Style Changes</span>
              </button>
              
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onResetAll();
                  setShowResetMenu(false);
                }}
                className="flex items-center gap-3 w-full px-3 py-2 text-left text-xs font-bold text-red-400 hover:bg-red-500/10 rounded-lg transition-colors group"
              >
                <Icon name="Upload" size={14} className="group-hover:-translate-y-0.5 transition-transform" />
                <span>Re-upload Image</span>
              </button>
            </div>
            <div className="absolute top-full right-5 -mt-1 w-2 h-2 bg-slate-900 border-r border-b border-white/10 rotate-45" />
          </div>
        )}
      </div>
    </div>
  );
};

export default ToolbarOverlay;
