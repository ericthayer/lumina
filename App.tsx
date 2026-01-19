
import React, { useState, useCallback, useEffect, useRef } from 'react';
import Icon from './components/Icon';
import AppHeader from './components/AppHeader';
import CompareSlider from './components/CompareSlider';
import ChatInterface from './components/ChatInterface';
import StyleInfoCard from './components/StyleInfoCard';
import SavedDesignsModal from './components/SavedDesignsModal';
import { DESIGN_STYLES, DEFAULT_EXAMPLES } from './constants';
import { DesignStyle, ChatMessage, SavedDesign, StylePreset, DesignSet } from './types';
import { reimagineRoom, editDesign, chatWithGemini } from './services/geminiService';

// Fallback UUID generator for non-secure contexts
const generateId = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
};

// Demo Data Constants
const DEMO_DESIGNS: SavedDesign[] = [
  {
    id: 'demo-1',
    name: 'Warm Scandinavian Loft',
    style: 'Scandinavian',
    timestamp: Date.now() - 86400000,
    originalImage: DEFAULT_EXAMPLES[0].url,
    generatedImage: DESIGN_STYLES[1].image,
  },
  {
    id: 'demo-2',
    name: 'Industrial Kitchen Edit',
    style: 'Industrial',
    timestamp: Date.now() - 172800000,
    originalImage: DEFAULT_EXAMPLES[2].url,
    generatedImage: DESIGN_STYLES[2].image,
  }
];

const DEMO_PRESETS: StylePreset[] = [
  {
    id: 'preset-1',
    name: 'Emerald Velvet MCM',
    style: 'Mid-Century Modern',
    refinementPrompt: 'Make the sofa emerald green velvet and add a gold floor lamp'
  },
  {
    id: 'preset-2',
    name: 'Japandi Zen Garden',
    style: 'Japandi',
    refinementPrompt: 'Add more indoor bamboo plants and a minimalist low coffee table'
  }
];

const DEMO_SETS: DesignSet[] = [
  {
    id: 'set-1',
    name: 'Modern Home Refresh',
    designIds: ['demo-1', 'demo-2'],
    timestamp: Date.now()
  }
];

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<DesignStyle>('Mid-Century Modern');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState(0);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [isChatTyping, setIsChatTyping] = useState(false);
  const [isSavedDesignsModalOpen, setIsSavedDesignsModalOpen] = useState(false);
  const [isAgentPanelVisible, setIsAgentPanelVisible] = useState(true);
  
  // Persistence state initialized with demo data or localStorage
  const [savedDesigns, setSavedDesigns] = useState<SavedDesign[]>([]);
  const [stylePresets, setStylePresets] = useState<StylePreset[]>([]);
  const [designSets, setDesignSets] = useState<DesignSet[]>([]);
  const [activePresetName, setActivePresetName] = useState<string | null>(null);

  const carouselRef = useRef<HTMLDivElement>(null);
  const currentStyleData = DESIGN_STYLES.find(s => s.id === selectedStyle) || DESIGN_STYLES[0];

  // Load from LocalStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('lumina_saved_designs');
      setSavedDesigns(saved ? JSON.parse(saved) : DEMO_DESIGNS);
      
      const presets = localStorage.getItem('lumina_style_presets');
      setStylePresets(presets ? JSON.parse(presets) : DEMO_PRESETS);

      const sets = localStorage.getItem('lumina_design_sets');
      setDesignSets(sets ? JSON.parse(sets) : DEMO_SETS);
      
      const panelVisible = localStorage.getItem('lumina_panel_visible');
      if (panelVisible !== null) setIsAgentPanelVisible(panelVisible === 'true');
    } catch (e) {
      console.warn("Failed to load from local storage:", e);
      // Fallback to demo data if parsing fails
      setSavedDesigns(DEMO_DESIGNS);
      setStylePresets(DEMO_PRESETS);
      setDesignSets(DEMO_SETS);
    }
  }, []);

  // Save to LocalStorage with Error Handling
  useEffect(() => {
    try {
      localStorage.setItem('lumina_saved_designs', JSON.stringify(savedDesigns));
    } catch (e) {
      if (e instanceof DOMException && (e.name === 'QuotaExceededError' || e.name === 'NS_ERROR_DOM_QUOTA_REACHED')) {
        console.error("Local storage quota exceeded. Design history will not persist.");
      }
    }
  }, [savedDesigns]);

  useEffect(() => {
    try {
      localStorage.setItem('lumina_style_presets', JSON.stringify(stylePresets));
    } catch (e) {
      console.error("Failed to save presets to local storage:", e);
    }
  }, [stylePresets]);

  useEffect(() => {
    try {
      localStorage.setItem('lumina_design_sets', JSON.stringify(designSets));
    } catch (e) {
      console.error("Failed to save sets to local storage:", e);
    }
  }, [designSets]);

  useEffect(() => {
    localStorage.setItem('lumina_panel_visible', String(isAgentPanelVisible));
  }, [isAgentPanelVisible]);

  const resetChat = useCallback(() => {
    setChatMessages([{
      role: 'model',
      text: "Hi! I'm Lumina, your AI Interior Consultant. Upload a photo of your room or pick an example below to get started!",
      timestamp: Date.now()
    }]);
  }, []);

  const resetWorkspace = useCallback(() => {
    setOriginalImage(null);
    setGeneratedImage(null);
    setActivePresetName(null);
    resetChat();
  }, [resetChat]);

  const resetStyleChange = useCallback(() => {
    setGeneratedImage(null);
    setActivePresetName(null);
  }, []);

  useEffect(() => {
    resetChat();
  }, [resetChat]);

  useEffect(() => {
    const activeBtn = document.getElementById(`style-btn-${selectedStyle.replace(/\s+/g, '-')}`);
    if (activeBtn && carouselRef.current) {
      activeBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }, [selectedStyle]);

  // Simulate multi-step processing for better UX
  useEffect(() => {
    if (isProcessing) {
      setProcessingStep(1);
      const timer1 = setTimeout(() => setProcessingStep(2), 2000);
      const timer2 = setTimeout(() => setProcessingStep(3), 5000);
      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
      };
    } else {
      setProcessingStep(0);
    }
  }, [isProcessing]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setOriginalImage(event.target?.result as string);
        setGeneratedImage(null);
        setActivePresetName(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSelectExample = async (url: string) => {
    setIsProcessing(true);
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const reader = new FileReader();
      reader.onloadend = () => {
        setOriginalImage(reader.result as string);
        setGeneratedImage(null);
        setActivePresetName(null);
        setIsProcessing(false);
      };
      reader.readAsDataURL(blob);
    } catch (error) {
      console.error("Failed to load example image:", error);
      setIsProcessing(false);
    }
  };

  const handleReimagine = async (style: DesignStyle) => {
    if (!originalImage) return;
    
    // Clear active preset when switching styles manually
    if (selectedStyle !== style) {
      setActivePresetName(null);
    }
    
    setSelectedStyle(style);
    setIsProcessing(true);
    
    const result = await reimagineRoom(originalImage, style);
    if (result) {
      setGeneratedImage(result);
    }
    setIsProcessing(false);
  };

  const handleChatMessage = async (text: string) => {
    const userMsg: ChatMessage = { role: 'user', text, timestamp: Date.now() };
    setChatMessages(prev => [...prev, userMsg]);
    setIsChatTyping(true);

    const editKeywords = ['change', 'make', 'add', 'remove', 'replace', 'paint', 'rug', 'wall', 'couch', 'chair', 'blue', 'green', 'red', 'dark', 'light'];
    const looksLikeEdit = editKeywords.some(keyword => text.toLowerCase().includes(keyword)) && (generatedImage || originalImage);

    if (looksLikeEdit) {
      const aiResponseText = `Processing your request: "${text}"... I'm thinking about the best way to integrate that into your ${selectedStyle} layout.`;
      setChatMessages(prev => [...prev, { role: 'model', text: aiResponseText, timestamp: Date.now() }]);
      
      const imageToEdit = generatedImage || originalImage;
      if (imageToEdit) {
        setIsProcessing(true);
        const edited = await editDesign(imageToEdit, text);
        if (edited) {
          setGeneratedImage(edited);
          const successMsg = "I've updated the design! How does it look now? I've also researched some matching items for your updated layout.";
          setChatMessages(prev => [...prev, { role: 'model', text: successMsg, timestamp: Date.now() }]);
        } else {
          setChatMessages(prev => [...prev, { role: 'model', text: "I couldn't quite make that change. Could you try phrasing it differently?", timestamp: Date.now() }]);
        }
        setIsProcessing(false);
      }
    } else {
      // Use the enhanced Gemini Pro thinking for advice
      const response = await chatWithGemini(text, []);
      setChatMessages(prev => [...prev, { role: 'model', text: response || "I'm not sure, let's talk about design!", timestamp: Date.now() }]);
    }
    
    setIsChatTyping(false);
  };

  const handleSaveDesign = () => {
    if (!generatedImage || !originalImage) return;
    
    const newDesign: SavedDesign = {
      id: generateId(),
      timestamp: Date.now(),
      originalImage,
      generatedImage,
      style: selectedStyle,
      name: `Reimagined ${selectedStyle} ${savedDesigns.length + 1}`
    };

    // Check storage size before attempting to update state and save
    try {
      const updatedDesigns = [...savedDesigns, newDesign];
      const testString = JSON.stringify(updatedDesigns);
      // LocalStorage typically has a 5MB limit. Base64 images are large.
      if (testString.length > 5 * 1024 * 1024) {
        alert("Your browser's storage is full. Please delete some old designs from the 'View Saved' folder before saving new ones.");
        return;
      }
      setSavedDesigns(updatedDesigns);
      alert("Design saved to your collection!");
    } catch (e) {
      alert("Could not save design. The images might be too large for browser storage. Try deleting old designs first.");
    }
  };

  const onLoadDesign = (design: SavedDesign) => {
    setOriginalImage(design.originalImage);
    setGeneratedImage(design.generatedImage);
    setSelectedStyle(design.style);
    setActivePresetName(null);
    setIsSavedDesignsModalOpen(false);
    setChatMessages(prev => [...prev, { role: 'model', text: `Loaded saved design: ${design.name}.`, timestamp: Date.now() }]);
  };

  const onDeleteDesign = (id: string) => {
    setSavedDesigns(prev => prev.filter(d => d.id !== id));
  };

  const handleSavePreset = (name: string) => {
    const lastUserMsg = [...chatMessages].reverse().find(m => m.role === 'user');
    const newPreset: StylePreset = {
      id: generateId(),
      name,
      style: selectedStyle,
      refinementPrompt: lastUserMsg?.text || ''
    };
    setStylePresets(prev => [...prev, newPreset]);
  };

  const handleApplyPreset = async (preset: StylePreset) => {
    setActivePresetName(preset.name);
    setSelectedStyle(preset.style);
    if (preset.refinementPrompt && (generatedImage || originalImage)) {
      handleChatMessage(preset.refinementPrompt);
    } else {
      handleReimagine(preset.style);
    }
  };

  const handleDeletePreset = (id: string) => {
    const presetToDelete = stylePresets.find(p => p.id === id);
    if (presetToDelete && presetToDelete.name === activePresetName) {
      setActivePresetName(null);
    }
    setStylePresets(prev => prev.filter(p => p.id !== id));
  };

  const handleLoadSet = (set: DesignSet) => {
    // If set has designs, load the first one by default
    if (set.designIds.length > 0) {
      const firstDesign = savedDesigns.find(d => d.id === set.designIds[0]);
      if (firstDesign) onLoadDesign(firstDesign);
      setChatMessages(prev => [...prev, { role: 'model', text: `Loaded design set: ${set.name}. Exploring ${set.designIds.length} reimagined spaces.`, timestamp: Date.now() }]);
    }
  };

  const getProcessingText = () => {
    switch(processingStep) {
      case 1: return "Analyzing space architecture...";
      case 2: return "Applying style textures and lighting...";
      case 3: return "Finalizing renders...";
      default: return "AI Working...";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      <AppHeader 
        onReset={resetWorkspace} 
        isResetVisible={!!originalImage} 
        onToggleAgent={() => setIsAgentPanelVisible(prev => !prev)}
        isAgentActive={isAgentPanelVisible}
        designs={savedDesigns}
        presets={stylePresets}
        sets={designSets}
        onLoadDesign={onLoadDesign}
        onApplyPreset={handleApplyPreset}
        onLoadSet={handleLoadSet}
      />

      <main className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className={`${isAgentPanelVisible ? 'lg:col-span-8' : 'lg:col-span-12'} space-y-6 transition-all duration-300`}>
          {!originalImage ? (
            <div className="space-y-8 animate-fade-in">
              <div className="group relative flex flex-col items-center justify-center h-[450px] border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-3xl bg-white dark:bg-slate-900 hover:border-blue-500 transition-all overflow-hidden shadow-sm">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-50/50 dark:to-slate-900/50 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="z-10 text-center space-y-6">
                  <div className="w-20 h-20 bg-blue-100 dark:bg-blue-900/40 rounded-3xl flex items-center justify-center mx-auto text-blue-600 shadow-inner">
                    <Icon name="UploadCloud" size={40} />
                  </div>
                  <div className="px-6 space-y-2">
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Start Your Makeover</h2>
                    <p className="text-slate-600 dark:text-slate-400 max-w-sm mx-auto">Upload a photo of your current space to begin your AI-powered design transformation.</p>
                  </div>
                  <label className="inline-block px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl cursor-pointer shadow-xl shadow-blue-500/40 transition-all active:scale-95">
                    Select Photo
                    <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
                  </label>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Or try an example</span>
                  <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {DEFAULT_EXAMPLES.map((ex) => (
                    <button
                      key={ex.id}
                      onClick={() => handleSelectExample(ex.url)}
                      disabled={isProcessing}
                      aria-label={`Select ${ex.name} example room`}
                      className="group relative aspect-video rounded-2xl overflow-hidden border-2 border-transparent hover:border-blue-500 transition-all disabled:opacity-50 shadow-md"
                    >
                      <img src={ex.url} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" aria-hidden="true" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-4">
                        <span className="text-sm font-bold text-white tracking-wide">{ex.name}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6 animate-fade-in">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-slate-200 dark:bg-slate-800 ring-1 ring-slate-200 dark:ring-slate-800 min-h-[400px]">
                {generatedImage ? (
                  <CompareSlider 
                    before={originalImage} 
                    after={generatedImage} 
                    onSave={handleSaveDesign}
                    onResetStyle={resetStyleChange}
                    onResetAll={resetWorkspace}
                    onViewFiles={() => setIsSavedDesignsModalOpen(true)}
                    activePresetName={activePresetName}
                    stylePresets={stylePresets}
                    onApplyPreset={handleApplyPreset}
                    onSavePreset={handleSavePreset}
                    onDeletePreset={handleDeletePreset}
                  />
                ) : (
                  <div className="relative aspect-video">
                    <img src={originalImage} alt="Your uploaded room photo" className="w-full h-full object-cover" />
                    {!isProcessing && (
                      <div className="absolute inset-0 flex items-center justify-center bg-slate-900/40 backdrop-blur-[2px]">
                        <div className="text-center text-white space-y-4 max-w-sm px-8 py-10 bg-slate-900/60 rounded-3xl border border-white/20 shadow-2xl">
                          <h3 className="text-2xl font-bold">Ready to Reimagine?</h3>
                          <p className="text-slate-200 text-sm leading-relaxed">Select your preferred style below and click the button to see the magic happen.</p>
                          <button 
                            onClick={() => handleReimagine(selectedStyle)}
                            className="w-full px-8 py-4 bg-blue-600 rounded-2xl font-bold hover:bg-blue-700 shadow-xl shadow-blue-500/40 transition-all active:scale-95"
                            aria-label={`Generate initial design in ${selectedStyle} style`}
                          >
                            Generate Initial Design
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Loading Overlay */}
                {isProcessing && (
                  <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-900/80 backdrop-blur-md animate-in fade-in duration-300" role="status" aria-live="polite">
                    <div className="text-center space-y-6 max-w-md px-6">
                      <div className="relative inline-flex">
                        <div className="w-20 h-20 rounded-full border-4 border-blue-500/30 animate-pulse" />
                        <Icon name="Loader2" className="absolute inset-0 m-auto animate-spin text-blue-500" size={40} />
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-xl font-bold text-white tracking-tight">{getProcessingText()}</h4>
                        <div className="w-full bg-slate-800 rounded-full h-1 overflow-hidden">
                          <div 
                            className="bg-blue-500 h-full transition-all duration-700 ease-out" 
                            style={{ width: `${(processingStep / 3) * 100}%` }}
                          />
                        </div>
                        <p className="text-slate-400 text-xs font-medium uppercase tracking-[0.2em] pt-2">Powered by Gemini Visual AI</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-6">
                <div className="space-y-6">
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
                    <div className="space-y-1">
                      <h3 className="font-bold text-xs uppercase tracking-[0.2em] text-slate-500">Current Palette & Aesthetic</h3>
                      <h4 className="text-2xl font-bold text-slate-900 dark:text-white">{selectedStyle} Style</h4>
                    </div>
                    <div className="flex justify-start md:justify-end">
                      <StyleInfoCard style={currentStyleData} />
                    </div>
                  </div>

                  <div 
                    ref={carouselRef}
                    className="flex gap-5 overflow-x-auto pb-6 scroll-smooth snap-x scrollbar-hide pt-2"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    role="listbox"
                    aria-label="Interior design styles"
                  >
                    {DESIGN_STYLES.map((style) => (
                      <button
                        key={style.id}
                        id={`style-btn-${style.id.replace(/\s+/g, '-')}`}
                        onClick={() => handleReimagine(style.id)}
                        disabled={isProcessing}
                        role="option"
                        aria-selected={selectedStyle === style.id}
                        aria-label={`Select ${style.label} style${selectedStyle === style.id ? ' (current style)' : ''}`}
                        className={`flex-shrink-0 w-40 snap-start group outline-none transition-all duration-300 ${
                          selectedStyle === style.id ? 'scale-105' : 'scale-100 hover:scale-[1.03]'
                        } ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
                      >
                        <div className={`relative aspect-[4/5] rounded-3xl overflow-hidden mb-3 border-[3px] transition-all duration-500 shadow-md ${
                          selectedStyle === style.id 
                            ? 'border-blue-600 ring-4 ring-blue-600/10 shadow-xl shadow-blue-600/20' 
                            : 'border-white dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-600'
                        }`}>
                          <img 
                            src={style.image} 
                            alt="" 
                            className={`w-full h-full object-cover transition-transform duration-1000 ${
                              selectedStyle === style.id ? 'scale-110' : 'group-hover:scale-110'
                            }`} 
                            aria-hidden="true"
                          />
                          {selectedStyle === style.id && (
                            <div className="absolute top-3 right-3 bg-blue-600 text-white p-1.5 rounded-full shadow-lg animate-in fade-in zoom-in duration-300 z-10 ring-2 ring-white">
                              <Icon name="Check" size={14} aria-hidden="true" />
                            </div>
                          )}
                          <div className={`absolute inset-0 transition-colors duration-500 ${
                            selectedStyle === style.id ? 'bg-transparent' : 'bg-black/20 group-hover:bg-transparent'
                          }`} aria-hidden="true" />
                        </div>
                        <span className={`text-sm font-bold block text-center transition-colors duration-300 ${
                          selectedStyle === style.id ? 'text-blue-600' : 'text-slate-800 dark:text-slate-300'
                        }`}>
                          {style.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {isAgentPanelVisible && (
          <div className="lg:col-span-4 space-y-6 animate-in slide-in-from-right duration-300">
            <div className="sticky top-20 space-y-6">
              <ChatInterface 
                messages={chatMessages} 
                onSendMessage={handleChatMessage} 
                isTyping={isChatTyping} 
                onClearChat={resetChat}
                currentStyle={selectedStyle}
              />
            </div>
          </div>
        )}
      </main>

      {/* Modals */}
      <SavedDesignsModal 
        isOpen={isSavedDesignsModalOpen}
        onClose={() => setIsSavedDesignsModalOpen(false)}
        designs={savedDesigns}
        onLoadDesign={onLoadDesign}
        onDeleteDesign={onDeleteDesign}
      />

      {originalImage && !generatedImage && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 md:hidden z-50 px-4 w-full max-w-xs">
          <button 
            onClick={() => handleReimagine(selectedStyle)}
            disabled={isProcessing}
            className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-2xl shadow-blue-500/50 flex items-center justify-center gap-3 disabled:opacity-50 active:scale-95 transition-all"
            aria-label={`Reimagine room in ${selectedStyle} style`}
          >
            {isProcessing ? <Icon name="Loader2" className="animate-spin" size={20} /> : <Icon name="Wand2" size={20} />}
            Reimagine Now
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
