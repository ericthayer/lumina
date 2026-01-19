
import React, { useState, useRef, useEffect } from 'react';
import IconButton from './IconButton';
import Icon from './Icon';

interface ToolbarOverlayProps {
  onSave: () => void;
  onToggleOrientation: () => void;
  onViewFiles: () => void;
  onShare: () => void;
  onReset: () => void;
  isVertical: boolean;
  afterImage?: string; // Passed to handle download internally or via callback
}

const ToolbarOverlay: React.FC<ToolbarOverlayProps> = ({
  onSave,
  onToggleOrientation,
  onViewFiles,
  onShare,
  onReset,
  isVertical,
  afterImage
}) => {
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowShareMenu(false);
      }
    };
    if (showShareMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showShareMenu]);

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

  return (
    <div className="absolute bottom-4 right-4 z-40 flex items-center gap-1 p-1.5 bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl ring-1 ring-black/20 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <IconButton 
        name="Heart" 
        onClick={(e) => { e.stopPropagation(); onSave(); }} 
        label="Save Design" 
      />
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
      <div className="relative" ref={menuRef}>
        <IconButton 
          name="Share2" 
          onClick={(e) => { 
            e.stopPropagation(); 
            setShowShareMenu(!showShareMenu); 
            onShare(); // Still trigger callback if parent needs tracking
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
            
            {/* Pointer arrow */}
            <div className="absolute top-full right-5 -mt-1 w-2 h-2 bg-slate-900 border-r border-b border-white/10 rotate-45" />
          </div>
        )}
      </div>
      
      <div className="w-px h-6 bg-white/10 mx-1" />
      
      <IconButton 
        name="RotateCcw" 
        onClick={(e) => { e.stopPropagation(); onReset(); }} 
        label="Reset Style"
        className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
      />
    </div>
  );
};

export default ToolbarOverlay;
