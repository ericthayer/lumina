
import React, { useState, useMemo } from 'react';
import Icon from './Icon';
import { SavedDesign } from '../types';

interface LibraryDashboardProps {
  designs: SavedDesign[];
  onLoadDesign: (design: SavedDesign) => void;
  onArchiveDesign: (id: string) => void;
  onClose: () => void;
  onNewTransformation: () => void;
}

const LibraryDashboard: React.FC<LibraryDashboardProps> = ({
  designs,
  onLoadDesign,
  onArchiveDesign,
  onClose,
  onNewTransformation
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showArchived, setShowArchived] = useState(false);

  const filteredDesigns = useMemo(() => {
    // First filter by archive status
    const visibleByStatus = designs.filter(d => showArchived ? d.isArchived : !d.isArchived);
    
    if (!searchQuery.trim()) return visibleByStatus;
    
    const lower = searchQuery.toLowerCase();
    return visibleByStatus.filter(d => 
      d.name.toLowerCase().includes(lower) || 
      d.style.toLowerCase().includes(lower)
    );
  }, [designs, searchQuery, showArchived]);

  return (
    <div className="min-h-[calc(100vh-3.5rem)] bg-slate-950 text-slate-100 flex flex-col animate-in fade-in zoom-in-95 duration-300">
      <div className="max-w-7xl mx-auto w-full px-8 py-10 flex-1 flex flex-col gap-8">
        <h1 className="text-3xl font-medium tracking-tight">Design Library</h1>
        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex gap-4">
             {/* Search Bar */}
            <div className="relative group w-full sm:w-80">
              <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                <Icon name="Search" size={16} className="text-slate-500" />
              </div>
              <input 
                type="text" 
                placeholder="Search for a project" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#1e1e1e] border border-transparent focus:border-slate-700 py-2.5 pl-10 pr-4 rounded-lg text-sm outline-none transition-all placeholder:text-slate-600"
              />
              <button className="absolute inset-y-0 right-2 flex items-center px-1 text-slate-500 hover:text-slate-300">
                <Icon name="Filter" size={16} />
              </button>
            </div>
            
             {/* Toggle Filters */}
            <div className="flex bg-[#1e1e1e] p-1 rounded-lg border border-slate-800">
              <button 
                onClick={() => setShowArchived(false)}
                className={`px-2 py-1 rounded text-[10px] font-bold tracking-widest uppercase transition-all ${!showArchived ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300 pl-1'}`}
              >
                Active
              </button>
              <button 
                onClick={() => setShowArchived(true)}
                className={`px-2 py-1 rounded text-[10px] font-bold tracking-widest uppercase transition-all ${showArchived ? 'bg-amber-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300 pr-1'}`}
              >
                Archived
              </button>
            </div>           
          </div>
          
          <div className="flex items-center gap-4">
            {/* Layout Toggles */}
            <div className="flex items-center bg-[#1e1e1e] p-1 rounded-lg border border-slate-800">
              <button 
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-[#2e2e2e] text-white shadow-sm' : 'text-slate-500 hover:text-slate-300'}`}
              >
                <Icon name="LayoutGrid" size={16} />
              </button>
              <button 
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-md transition-colors ${viewMode === 'list' ? 'bg-[#2e2e2e] text-white shadow-sm' : 'text-slate-500 hover:text-slate-300'}`}
              >
                <Icon name="List" size={16} />
              </button>
            </div>

            {/* New Project Button */}
            <button 
              onClick={onNewTransformation}
              className="flex items-center gap-2 px-4 py-2 bg-[#00703c] hover:bg-[#008f4c] text-white font-medium rounded-lg transition-all active:scale-95 shadow-sm"
            >
              <Icon name="Plus" size={18} />
              New project
            </button>
            
            <button 
              onClick={onClose}
              className="hidden p-2 text-slate-400 hover:text-white"
              title="Return to Editor"
            >
              <Icon name="X" size={24} />
            </button>
          </div>
        </div>

        {/* Project Grid */}
        <div className="flex-1">
          {filteredDesigns.length === 0 ? (
            <div className="h-64 flex flex-col items-center justify-center text-slate-500 border border-dashed border-slate-800 rounded-2xl">
              <Icon name="FolderArchive" size={40} className="mb-4 opacity-20" />
              <p>No {showArchived ? 'archived' : 'active'} projects found.</p>
            </div>
          ) : (
            <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
              {filteredDesigns.sort((a,b) => b.timestamp - a.timestamp).map((design) => (
                <div 
                  key={design.id} 
                  onClick={() => !showArchived && onLoadDesign(design)}
                  className={`group relative flex flex-col bg-[#111111] border border-[#222222] rounded-xl overflow-hidden hover:border-slate-600 transition-all shadow-sm ${showArchived ? 'cursor-default opacity-70' : 'cursor-pointer'}`}
                >
                  <div className="aspect-[16/10] relative overflow-hidden">
                    <img 
                      src={design.generatedImage} 
                      alt={design.name} 
                      className={`w-full h-full object-cover transition-transform duration-700 opacity-80 ${!showArchived ? 'group-hover:scale-105 group-hover:opacity-100' : ''}`} 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  </div>
                  
                  <div className="p-5 flex flex-col gap-4">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <h3 className="font-medium text-lg tracking-tight group-hover:text-white transition-colors">
                          {design.name}
                        </h3>
                        <p className="text-slate-500 text-xs font-medium uppercase tracking-wider">
                          {design.style} | GEMINI
                        </p>
                      </div>
                      {!showArchived && <Icon name="ChevronRight" size={20} className="text-slate-600 group-hover:text-slate-300 transition-all group-hover:translate-x-1" />}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-[#222222]">
                      <div className="px-2 py-0.5 rounded bg-[#1a1a1a] text-[10px] font-bold text-slate-400 border border-slate-800 tracking-tighter uppercase">
                        GEN AI
                      </div>
                      {!showArchived && (
                        <button 
                          onClick={(e) => { e.stopPropagation(); onArchiveDesign(design.id); }}
                          className="flex items-center gap-2 px-3 py-1.5 text-[10px] font-bold text-slate-500 hover:text-amber-400 opacity-0 group-hover:opacity-100 transition-all uppercase tracking-widest"
                          title="Archive Project"
                        >
                          <Icon name="Archive" size={14} />
                          Archive
                        </button>
                      )}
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

export default LibraryDashboard;
