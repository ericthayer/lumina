
import React, { useState, useMemo } from 'react';
import Icon from './Icon';
import { SavedDesign } from '../types';

interface SavedDesignsModalProps {
  isOpen: boolean;
  onClose: () => void;
  designs: SavedDesign[];
  onLoadDesign: (design: SavedDesign) => void;
  onDeleteDesign: (id: string) => void;
}

const SavedDesignsModal: React.FC<SavedDesignsModalProps> = ({ 
  isOpen, 
  onClose, 
  designs, 
  onLoadDesign,
  onDeleteDesign 
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  
  const filteredDesigns = useMemo(() => {
    if (!searchQuery.trim()) return designs;
    const lower = searchQuery.toLowerCase();
    return designs.filter(d => 
      d.name.toLowerCase().includes(lower) || 
      d.style.toLowerCase().includes(lower)
    );
  }, [designs, searchQuery]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-slate-50 dark:bg-slate-900 w-full max-w-6xl max-h-full rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col border border-white/10 ring-1 ring-black/50">
        
        {/* Header Section */}
        <div className="relative px-8 py-8 md:px-12 md:py-10 flex flex-col md:flex-row md:items-end justify-between gap-6 bg-white dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
                  <Icon name="Database" size={20} />
               </div>
               <h2 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Design Library</h2>
            </div>
            <p className="text-slate-500 dark:text-slate-400 font-medium ml-1">
              Manage your collection of reimagined spaces and transformations.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="relative group w-full sm:w-64">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <Icon name="Search" size={16} className="text-slate-400 group-focus-within:text-blue-500 transition-colors" />
              </div>
              <input 
                type="text" 
                placeholder="Search designs..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-blue-500 focus:bg-white dark:focus:bg-slate-800 py-3 pl-11 pr-4 rounded-2xl text-sm outline-none transition-all shadow-inner"
              />
            </div>
            
            <button 
              onClick={onClose}
              className="p-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 rounded-2xl transition-all active:scale-95"
              aria-label="Close library"
            >
              <Icon name="X" size={24} />
            </button>
          </div>
        </div>
        
        {/* Gallery Content */}
        <div className="flex-1 overflow-y-auto px-8 py-8 md:px-12 scroll-smooth bg-slate-50/50 dark:bg-slate-900/50">
          {filteredDesigns.length === 0 ? (
            <div className="h-[50vh] flex flex-col items-center justify-center text-center space-y-6">
              <div className="w-24 h-24 rounded-[2rem] bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-300 dark:text-slate-700 shadow-inner">
                <Icon name="FolderOpen" size={48} />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {searchQuery ? "No matching results" : "Your library is empty"}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                  {searchQuery ? "Try a different search term or clear the filter." : "Start transforming your rooms to see them saved here for future reference."}
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredDesigns.sort((a,b) => b.timestamp - a.timestamp).map((design) => (
                <div 
                  key={design.id} 
                  className="group relative flex flex-col bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-[2rem] overflow-hidden hover:shadow-2xl hover:border-blue-500/50 hover:-translate-y-1 transition-all duration-500 shadow-sm"
                >
                  {/* Image Container */}
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <img 
                      src={design.generatedImage} 
                      alt={design.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                    />
                    
                    {/* Tags Overlays */}
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="px-3 py-1 bg-blue-600/90 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest rounded-full shadow-lg">
                        {design.style}
                      </span>
                    </div>

                    {/* Quick Actions Overlay */}
                    <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                        <button 
                          onClick={() => onLoadDesign(design)}
                          className="flex items-center gap-2 px-6 py-3 bg-white text-slate-900 rounded-2xl font-bold shadow-xl hover:bg-blue-600 hover:text-white transition-all active:scale-95"
                        >
                          <Icon name="ExternalLink" size={18} />
                          Load Design
                        </button>
                    </div>
                  </div>

                  {/* Metadata Content */}
                  <div className="p-6 space-y-4">
                    <div className="flex justify-between items-start gap-4">
                      <div className="space-y-1 min-w-0">
                        <h3 className="font-bold text-lg text-slate-900 dark:text-white truncate" title={design.name}>
                          {design.name}
                        </h3>
                        <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs">
                           <Icon name="Calendar" size={12} />
                           <span>{new Date(design.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                        </div>
                      </div>
                      
                      <button 
                        onClick={() => onDeleteDesign(design.id)}
                        className="p-3 bg-slate-50 dark:bg-slate-700/50 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all shrink-0"
                        title="Delete Design"
                      >
                        <Icon name="Trash2" size={18} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-700">
                      <div className="flex -space-x-2">
                         <div className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-800 overflow-hidden bg-slate-200">
                           <img src={design.originalImage} alt="Original" className="w-full h-full object-cover" />
                         </div>
                         <div className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-800 overflow-hidden bg-slate-200">
                           <img src={design.generatedImage} alt="Transformed" className="w-full h-full object-cover" />
                         </div>
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        Before & After
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Stats */}
        <div className="px-12 py-6 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-widest">
           <div className="flex items-center gap-4">
              <span>Total Transformations: {designs.length}</span>
              <span className="w-1 h-1 bg-slate-300 dark:bg-slate-700 rounded-full" />
              <span>Free Account</span>
           </div>
           <p className="hidden md:block">Design your dream space with Lumina AI</p>
        </div>
      </div>
    </div>
  );
};

export default SavedDesignsModal;
