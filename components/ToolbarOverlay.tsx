
import React from 'react';
import IconButton from './IconButton';

interface ToolbarOverlayProps {
  onSave: () => void;
  onToggleOrientation: () => void;
  onViewFiles: () => void;
  onShare: () => void;
  onReset: () => void;
  isVertical: boolean;
}

const ToolbarOverlay: React.FC<ToolbarOverlayProps> = ({
  onSave,
  onToggleOrientation,
  onViewFiles,
  onShare,
  onReset,
  isVertical
}) => {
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
      <IconButton 
        name="Share2" 
        onClick={(e) => { e.stopPropagation(); onShare(); }} 
        label="Share" 
      />
      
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
