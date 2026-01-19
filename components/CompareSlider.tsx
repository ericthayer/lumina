
import React, { useState, useRef, useEffect } from 'react';
import Icon from './Icon';
import ToolbarOverlay from './ToolbarOverlay';

interface CompareSliderProps {
  before: string;
  after: string;
}

const CompareSlider: React.FC<CompareSliderProps> = ({ before, after }) => {
  const [sliderPos, setSliderPos] = useState(50);
  const [orientation, setOrientation] = useState<'horizontal' | 'vertical'>('horizontal');
  const [isSwitching, setIsSwitching] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current || (!isDragging.current && e.type === 'mousemove')) return;
    const rect = containerRef.current.getBoundingClientRect();
    
    if (orientation === 'horizontal') {
      const x = 'touches' in e ? (e as React.TouchEvent).touches[0].clientX : (e as React.MouseEvent).clientX;
      const pos = ((x - rect.left) / rect.width) * 100;
      setSliderPos(Math.max(0, Math.min(pos, 100)));
    } else {
      const y = 'touches' in e ? (e as React.TouchEvent).touches[0].clientY : (e as React.MouseEvent).clientY;
      const pos = ((y - rect.top) / rect.height) * 100;
      setSliderPos(Math.max(0, Math.min(pos, 100)));
    }
  };

  const handleMouseDown = () => {
    isDragging.current = true;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  useEffect(() => {
    window.addEventListener('mouseup', handleMouseUp);
    return () => window.removeEventListener('mouseup', handleMouseUp);
  }, []);

  const toggleOrientation = () => {
    // Suppress transitions during the jump
    setIsSwitching(true);
    setOrientation(prev => prev === 'horizontal' ? 'vertical' : 'horizontal');
    setSliderPos(50);
    
    // Briefly wait before re-enabling transitions for normal use
    setTimeout(() => {
      setIsSwitching(false);
    }, 50);
  };

  // Helper to determine if we should transition
  const transitionStyle = (isDragging.current || isSwitching) ? 'none' : 'all 0.5s ease-out';

  return (
    <div 
      ref={containerRef}
      className={`relative w-full aspect-video rounded-2xl overflow-hidden select-none shadow-2xl group transition-colors duration-300 ${
        orientation === 'horizontal' ? 'cursor-ew-resize' : 'cursor-ns-resize'
      }`}
      onMouseMove={handleMove}
      onMouseDown={handleMouseDown}
      onTouchMove={handleMove}
    >
      {/* After Image (Full width background) */}
      <img 
        src={after} 
        alt="After" 
        className="absolute inset-0 w-full h-full object-cover"
        draggable={false}
      />

      {/* Before Image (Clipped) */}
      <div 
        className="absolute inset-0 w-full h-full overflow-hidden z-10"
        style={{ 
          width: orientation === 'horizontal' ? `${sliderPos}%` : '100%',
          height: orientation === 'vertical' ? `${sliderPos}%` : '100%',
          transition: transitionStyle
        }}
      >
        <img 
          src={before} 
          alt="Before" 
          className="absolute inset-0 w-full h-full object-cover max-w-none"
          style={{ 
            width: containerRef.current?.offsetWidth || '100%',
            height: containerRef.current?.offsetHeight || '100%'
          }}
          draggable={false}
        />
        <div className="absolute top-4 left-4 px-3 py-1 bg-black/50 backdrop-blur-md text-white text-[10px] font-bold rounded-full uppercase tracking-widest z-20">
          Original
        </div>
      </div>

      <div className={`absolute px-3 py-1 bg-blue-600 text-white text-[10px] font-bold rounded-full uppercase tracking-widest z-20 ${
        orientation === 'horizontal' ? 'top-4 right-4' : 'bottom-4 left-4'
      }`}>
        AI Reimagined
      </div>

      {/* Slider Bar */}
      <div 
        className={`absolute bg-white shadow-[0_0_15px_rgba(0,0,0,0.5)] z-30 ${
          orientation === 'horizontal' ? 'top-0 bottom-0 w-1' : 'left-0 right-0 h-1'
        }`}
        style={{ 
          left: orientation === 'horizontal' ? `${sliderPos}%` : '0',
          top: orientation === 'vertical' ? `${sliderPos}%` : '0',
          transition: transitionStyle
        }}
      >
        <div className={`absolute bg-white dark:bg-slate-900 rounded-full shadow-lg flex items-center justify-center border-2 border-slate-200 dark:border-slate-700 hover:scale-110 active:scale-90 transition-transform cursor-pointer ${
          orientation === 'horizontal' 
            ? 'top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10' 
            : 'left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10'
        }`}>
          <Icon 
            name={orientation === 'horizontal' ? 'ChevronsLeftRight' : 'ChevronsUpDown'} 
            size={18} 
            className="text-blue-600" 
          />
        </div>
      </div>

      {/* Interaction Hint */}
      <div className={`absolute left-6 bottom-6 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20 pointer-events-none ${orientation === 'vertical' ? 'translate-y-[-40px]' : ''}`}>
        <div className="bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold px-4 py-2 rounded-full uppercase tracking-[0.2em]">
          Drag handle to compare
        </div>
      </div>

      {/* Toolbar Overlay */}
      <ToolbarOverlay 
        onSave={() => console.log('Save triggered')}
        onToggleOrientation={toggleOrientation}
        onViewFiles={() => console.log('View files triggered')}
        onShare={() => console.log('Share triggered')}
        onReset={() => console.log('Reset triggered')}
        isVertical={orientation === 'vertical'}
      />
    </div>
  );
};

export default CompareSlider;
