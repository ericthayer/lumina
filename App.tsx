
import React, { useState, useCallback, useEffect, useRef } from 'react';
import Icon from './components/Icon';
import ThemeToggle from './components/ThemeToggle';
import CompareSlider from './components/CompareSlider';
import ChatInterface from './components/ChatInterface';
import StyleInfoCard from './components/StyleInfoCard';
import { DESIGN_STYLES, DEFAULT_EXAMPLES } from './constants';
import { DesignStyle, ChatMessage, DesignHistory } from './types';
import { reimagineRoom, editDesign, chatWithGemini } from './services/geminiService';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<DesignStyle>('Mid-Century Modern');
  const [isProcessing, setIsProcessing] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [isChatTyping, setIsChatTyping] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  const currentStyleData = DESIGN_STYLES.find(s => s.id === selectedStyle) || DESIGN_STYLES[0];

  const resetChat = useCallback(() => {
    setChatMessages([{
      role: 'model',
      text: "Hi! I'm Lumina, your AI Interior Consultant. Upload a photo of your room or pick an example below to get started!",
      timestamp: Date.now()
    }]);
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

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setOriginalImage(event.target?.result as string);
        setGeneratedImage(null);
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
      const aiResponseText = `Processing your request: "${text}"... One moment while I update the visualization.`;
      setChatMessages(prev => [...prev, { role: 'model', text: aiResponseText, timestamp: Date.now() }]);
      
      const imageToEdit = generatedImage || originalImage;
      if (imageToEdit) {
        const edited = await editDesign(imageToEdit, text);
        if (edited) {
          setGeneratedImage(edited);
          const successMsg = "I've updated the design! How does it look now? I've also found some matching items you might like.";
          setChatMessages(prev => [...prev, { role: 'model', text: successMsg, timestamp: Date.now() }]);
        } else {
          setChatMessages(prev => [...prev, { role: 'model', text: "I couldn't quite make that change. Could you try phrasing it differently?", timestamp: Date.now() }]);
        }
      }
    } else {
      const response = await chatWithGemini(text, []);
      setChatMessages(prev => [...prev, { role: 'model', text: response || "I'm not sure, let's talk about design!", timestamp: Date.now() }]);
    }
    
    setIsChatTyping(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      <header className="sticky top-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg border-b border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
              <Icon name="Sparkles" />
            </div>
            <h1 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">Lumina AI</h1>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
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
            <div className="space-y-8 animate-fade-in">
              <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => { setOriginalImage(null); setGeneratedImage(null); }}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-slate-900 dark:text-slate-100 hover:text-red-600 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl transition-all shadow-sm active:scale-95"
                    aria-label="Reset workspace and upload a new photo"
                  >
                    <Icon name="ArrowLeft" size={16} />
                    Reset
                  </button>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">Workspace</h2>
                </div>
                {isProcessing && (
                  <div className="flex items-center gap-2 text-blue-600 font-bold text-sm animate-pulse" role="status" aria-live="polite">
                    <Icon name="Loader2" className="animate-spin" size={16} />
                    AI Working...
                  </div>
                )}
              </div>

              {generatedImage ? (
                <div className="shadow-2xl rounded-3xl overflow-hidden ring-1 ring-slate-200 dark:ring-slate-800">
                  <CompareSlider before={originalImage} after={generatedImage} />
                </div>
              ) : (
                <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl bg-slate-200 dark:bg-slate-800 ring-1 ring-slate-200 dark:ring-slate-800">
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

              <div className="space-y-6">
                <div className="space-y-4">
                  <div className="relative flex items-center justify-between pb-2">
                    <h3 className="font-bold text-xs uppercase tracking-[0.2em] text-slate-500">Choose Design Style</h3>
                    <StyleInfoCard style={currentStyleData} />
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

        <div className="lg:col-span-4 space-y-6">
          <div className="sticky top-24 space-y-6">
            <ChatInterface 
              messages={chatMessages} 
              onSendMessage={handleChatMessage} 
              isTyping={isChatTyping} 
              onClearChat={resetChat}
              currentStyle={selectedStyle}
            />
            
            <div className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <h4 className="font-bold flex items-center gap-2 mb-4 text-slate-900 dark:text-slate-100">
                <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center text-blue-600" aria-hidden="true">
                  <Icon name="Lightbulb" size={18} />
                </div>
                Quick Tips
              </h4>
              <ul className="text-sm space-y-3">
                <li className="flex gap-2">
                  <span className="text-blue-600 font-bold" aria-hidden="true">•</span>
                  <p className="text-slate-800 dark:text-slate-400">Try saying <span className="text-slate-900 dark:text-slate-200 font-medium italic">"Make the walls sage green"</span></p>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-600 font-bold" aria-hidden="true">•</span>
                  <p className="text-slate-800 dark:text-slate-400">Ask <span className="text-slate-900 dark:text-slate-200 font-medium italic">"What furniture goes with {selectedStyle}?"</span></p>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-600 font-bold" aria-hidden="true">•</span>
                  <p className="text-slate-800 dark:text-slate-400">Use the slider to compare original vs AI designs.</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>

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
