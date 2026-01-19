
import React from 'react';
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
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 w-full max-w-4xl max-h-[80vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-slate-200 dark:border-slate-800">
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Saved Designs</h2>
            <p className="text-sm text-slate-500">Your collection of reimagined spaces</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
          >
            <Icon name="X" size={24} />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6">
          {designs.length === 0 ? (
            <div className="h-64 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400">
                <Icon name="FolderOpen" size={32} />
              </div>
              <p className="text-slate-500">No designs saved yet. Create a masterpiece first!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {designs.sort((a,b) => b.timestamp - a.timestamp).map((design) => (
                <div key={design.id} className="group relative bg-slate-50 dark:bg-slate-800/50 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 hover:border-blue-500 transition-all shadow-sm">
                  <div className="aspect-video relative">
                    <img src={design.generatedImage} alt={design.name} className="w-full h-full object-cover" />
                    <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => onDeleteDesign(design.id)}
                        className="p-2 bg-red-500 text-white rounded-lg shadow-lg hover:bg-red-600 active:scale-95 transition-all"
                      >
                        <Icon name="Trash2" size={14} />
                      </button>
                    </div>
                  </div>
                  <div className="p-4 space-y-2">
                    <div className="flex justify-between items-start">
                      <h3 className="font-bold text-sm truncate pr-2">{design.name}</h3>
                      <span className="text-[10px] font-bold text-blue-600 uppercase tracking-tighter bg-blue-100 dark:bg-blue-900/30 px-1.5 py-0.5 rounded">
                        {design.style}
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <span className="text-[10px] text-slate-400">
                        {new Date(design.timestamp).toLocaleDateString()}
                      </span>
                      <button 
                        onClick={() => onLoadDesign(design)}
                        className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                      >
                        Load Design <Icon name="ArrowRight" size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SavedDesignsModal;
