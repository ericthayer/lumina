
import React from 'react';
import Icon from './Icon';
import * as LucideIcons from 'lucide-react';

interface IconButtonProps {
  name: keyof typeof LucideIcons;
  onClick: (e: React.MouseEvent) => void;
  label?: string;
  className?: string;
  size?: number;
  isActive?: boolean;
}

const IconButton: React.FC<IconButtonProps> = ({ 
  name, 
  onClick, 
  label, 
  className = "", 
  size = 20,
  isActive = false
}) => {
  return (
    <button
      onClick={onClick}
      className={`
        relative group/btn p-2.5 rounded-xl transition-all duration-200 active:scale-90
        ${isActive 
          ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
          : 'text-white/70 hover:text-white hover:bg-white/10'}
        ${className}
      `}
      aria-label={label}
    >
      <Icon name={name} size={size} />
      
      {/* Tooltip - Positioned directly above the button */}
      {/* Using group-hover/btn ensures this only triggers on the button hover, not parent container hover */}
      {label && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-slate-950 text-white text-[10px] font-bold uppercase tracking-widest rounded opacity-0 group-hover/btn:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-white/10 z-[70] shadow-xl ring-1 ring-black/50">
          {label}
        </div>
      )}
    </button>
  );
};

export default IconButton;
