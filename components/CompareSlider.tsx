
import React, { useState, useRef, useEffect } from 'react';
import Icon from './Icon';

interface CompareSliderProps {
  before: string;
  after: string;
}

const CompareSlider: React.FC<CompareSliderProps> = ({ before, after }) => {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current || (!isDragging.current && e.type === 'mousemove')) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const pos = ((x - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(0, Math.min(pos, 100)));
  };

  const handleMouseDown = () => {
    isDragging.current = true;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleClick = (e: React.MouseEvent) => {
    // If we were just dragging, don't trigger toggle
    if (isDragging.current) return;
    
    // Simple toggle between original and result for quick check
    // If the slider is closer to 0, jump to 100, and vice versa.
    if (sliderPos > 50) {
      setSliderPos(0);
    } else {
      setSliderPos(100);
    }
  };

  useEffect(() => {
    window.addEventListener('mouseup', handleMouseUp);
    return () => window.removeEventListener('mouseup', handleMouseUp);
  }, []);

  return (
    <div 
      ref={containerRef}
      className="relative w-full aspect-video rounded-2xl overflow-hidden cursor-ew-resize select-none shadow-2xl group transition-all duration-300"
      onMouseMove={handleMove}
      onMouseDown={handleMouseDown}
      onTouchMove={handleMove}
      onClick={handleClick}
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
        className="absolute inset-0 w-full h-full overflow-hidden transition-[width] duration-500 ease-out"
        style={{ 
          width: `${sliderPos}%`,
          transition: isDragging.current ? 'none' : 'width 0.5s ease-out'
        }}
      >
        <img 
          src={before} 
          alt="Before" 
          className="absolute inset-0 w-full h-full object-cover max-w-none"
          style={{ width: containerRef.current?.offsetWidth || '100%' }}
          draggable={false}
        />
        <div className="absolute top-4 left-4 px-3 py-1 bg-black/50 backdrop-blur-md text-white text-[10px] font-bold rounded-full uppercase tracking-widest z-20">
          Original
        </div>
      </div>

      <div className="absolute top-4 right-4 px-3 py-1 bg-blue-600 text-white text-[10px] font-bold rounded-full uppercase tracking-widest z-20">
        AI Reimagined
      </div>

      {/* Slider Bar */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] z-30 transition-[left] duration-500 ease-out"
        style={{ 
          left: `${sliderPos}%`,
          transition: isDragging.current ? 'none' : 'left 0.5s ease-out'
        }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 bg-white dark:bg-slate-900 rounded-full shadow-lg flex items-center justify-center border-2 border-slate-200 dark:border-slate-700 hover:scale-110 active:scale-90 transition-transform cursor-pointer">
          <Icon name="ChevronsLeftRight" size={16} className="text-blue-600" />
        </div>
      </div>
      
      {/* Interaction Hint */}
      <div className="absolute inset-x-0 bottom-6 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20 pointer-events-none">
        <div className="bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold px-4 py-2 rounded-full uppercase tracking-[0.2em]">
          Drag handle or click to toggle
        </div>
      </div>
    </div>
  );
};

export default CompareSlider;
