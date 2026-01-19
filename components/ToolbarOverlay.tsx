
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
  const [showSaveMenu, setShowSaveMenu] = useState(false); // Heart menu (Presets)
  const [showFolderMenu, setShowFolderMenu] = useState(false); // Folder menu (Designs)
  const [copyFeedback, setCopyFeedback] = useState(false);
  const [isAddingPreset, setIsAddingPreset] = useState(false);
  const [newPresetName, setNewPresetName] = useState('');
  
  const shareMenuRef = useRef<HTMLDivElement>(null);
  const resetMenuRef = useRef<HTMLDivElement>(null);
  const saveMenuRef = useRef<HTMLDivElement>(null);
  const folderMenuRef = useRef<HTMLDivElement>(null);

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (shareMenuRef.current && !shareMenuRef.current.contains(target)) setShowShareMenu(false);
      if (resetMenuRef.current && !resetMenuRef.current.contains(target)) setShowResetMenu(false);
      if (saveMenuRef.current && !saveMenuRef.current.contains(target)) setShowSaveMenu(false);
      if (folderMenuRef.current && !folderMenuRef.current.contains(target)) setShowFolderMenu(false);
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
      
      {/* Folder Button with Popover (Library & Saving) */}
      <div className="relative" ref={folderMenuRef}>
        <IconButton 
          name="Folder" 
          onClick={(e) => { 
            e.stopPropagation(); 
            setShowFolderMenu(!showFolderMenu);
            setShowSaveMenu(false);
            setShowShareMenu(false);
            setShowResetMenu(false);
          }} 
          label="Library & Save" 
          isActive={showFolderMenu}
        />
        
        {showFolderMenu && (
          <div className="absolute bottom-full left-0 mb-3 w-64 bg-slate-900/95 backdrop-blur-2xl border border-white/10 rounded-xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-200 z-50">
            <div className="p-2.5 space-y-3">
              {/* Primary Action: Save current design */}
              <button
                onClick={(e) => { e.stopPropagation(); onSave(); setShowFolderMenu(false); }}
                className="flex items-center gap-3 w-full px-3 py-3 text-left text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-all shadow-lg shadow-blue-500/20 group active:scale-95"
              >
                <div className="w-8 h-8 rounded-md bg-white/20 flex items-center justify-center">
                   <Icon name="Heart" size={14} className="fill-white group-hover:scale-110 transition-transform" />
                </div>
                <div className="flex flex-col">
                  <span>Save to My Designs</span>
                  <span className="text-[9px] text-white/60 font-medium">Add to your permanent gallery</span>
                </div>
              </button>

              <div className="h-px bg-white/10 mx-1" />

              {/* View Files Action */}
              <button
                onClick={(e) => { e.stopPropagation(); onViewFiles(); setShowFolderMenu(false); }}
                className="flex items-center gap-3 w-full px-3 py-2.5 text-left text-xs font-bold text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-all"
              >
                <Icon name="Layers" size={14} className="text-blue-400" />
                <span>Manage Design Library</span>
              </button>
            </div>
            <div className="absolute top-full left-5 -mt-1 w-2 h-2 bg-slate-900 border-r border-b border-white/10 rotate-45" />
          </div>
        )}
      </div>

      {/* Heart Button Popover (Style Presets Only) */}
      <div className="relative" ref={saveMenuRef}>
        <IconButton 
          name="Bookmark" 
          onClick={(e) => { 
            e.stopPropagation(); 
            setShowSaveMenu(!showSaveMenu);
            setShowShareMenu(false);
            setShowResetMenu(false);
            setShowFolderMenu(false);
          }} 
          label="Style Presets" 
          isActive={showSaveMenu}
        />
        
        {showSaveMenu && (
          <div className="absolute bottom-full left-0 mb-3 w-60 bg-slate-900/95 backdrop-blur-2xl border border-white/10 rounded-xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-200 z-50">
            <div className="p-2.5 space-y-3">
              <div className="px-1 flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Style Presets</span>
                <button 
                  onClick={(e) => { e.stopPropagation(); setIsAddingPreset(!isAddingPreset); }}
                  className="text-[10px] font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1 uppercase tracking-wider"
                >
                  {isAddingPreset ? 'Cancel' : 'New Preset'}
                </button>
              </div>

              {isAddingPreset && (
                <div className="flex gap-2 animate-in slide-in-from-top-2 duration-200" onClick={e => e.stopPropagation()}>
                  <input 
                    type="text" 
                    value={newPresetName}
                    // Fixed: Renamed setNewName to setNewPresetName to correctly update the state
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

              <div className="space-y-1 max-h-48 overflow-y-auto scrollbar-hide">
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
      
      {/* Share Button with Popover */}
      <div className="relative" ref={shareMenuRef}>
        <IconButton 
          name="Share2" 
          onClick={(e) => { 
            e.stopPropagation(); 
            setShowShareMenu(!showShareMenu); 
            setShowResetMenu(false);
            setShowSaveMenu(false);
            setShowFolderMenu(false);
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
            setShowFolderMenu(false);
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
