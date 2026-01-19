
import React, { useState, useCallback, useEffect } from 'react';
import Icon from './components/Icon';
import ThemeToggle from './components/ThemeToggle';
import CompareSlider from './components/CompareSlider';
import ChatInterface from './components/ChatInterface';
import { DESIGN_STYLES } from './constants';
import { DesignStyle, ChatMessage, DesignHistory } from './types';
import { reimagineRoom, editDesign, chatWithGemini } from './services/geminiService';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<DesignStyle>('Mid-Century Modern');
  const [isProcessing, setIsProcessing] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [isChatTyping, setIsChatTyping] = useState(false);

  // Initialize with welcome message
  useEffect(() => {
    setChatMessages([{
      role: 'model',
      text: "Hi! I'm Lumina, your AI Interior Consultant. Upload a photo of your room, and let's transform it together!",
      timestamp: Date.now()
    }]);
  }, []);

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

    // Heuristic to check if the user is asking for an image edit
    const editKeywords = ['change', 'make', 'add', 'remove', 'replace', 'paint', 'rug', 'wall', 'couch', 'chair'];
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
      // General chat advice
      const response = await chatWithGemini(text, []);
      setChatMessages(prev => [...prev, { role: 'model', text: response || "I'm not sure, let's talk about design!", timestamp: Date.now() }]);
    }
    
    setIsChatTyping(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
              <Icon name="Sparkles" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">Lumina AI</h1>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Visuals */}
        <div className="lg:col-span-8 space-y-8">
          {/* Upload / Hero Section */}
          {!originalImage ? (
            <div className="group relative flex flex-col items-center justify-center h-[500px] border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-3xl bg-white dark:bg-slate-900 hover:border-blue-500 transition-all overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-50/50 dark:to-slate-900/50 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="z-10 text-center space-y-4">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mx-auto text-blue-600">
                  <Icon name="UploadCloud" size={32} />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">Start Your Makeover</h2>
                  <p className="text-slate-500 dark:text-slate-400 mt-2">Upload a photo of your current space</p>
                </div>
                <label className="inline-block px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl cursor-pointer shadow-lg shadow-blue-500/30 transition-all active:scale-95">
                  Select Photo
                  <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
                </label>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => setOriginalImage(null)}
                    className="p-2 text-slate-500 hover:text-red-500 transition-colors"
                    title="Change photo"
                  >
                    <Icon name="X" size={20} />
                  </button>
                  <h2 className="text-lg font-bold">Workspace</h2>
                </div>
                {isProcessing && (
                  <div className="flex items-center gap-2 text-blue-600 font-medium text-sm">
                    <Icon name="Loader2" className="animate-spin" size={16} />
                    Processing with Gemini...
                  </div>
                )}
              </div>

              {/* Visualization */}
              {generatedImage ? (
                <CompareSlider before={originalImage} after={generatedImage} />
              ) : (
                <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl">
                  <img src={originalImage} alt="Original" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm">
                    <div className="text-center text-white space-y-4 max-w-sm px-6">
                      <h3 className="text-xl font-bold">Ready to Reimagine?</h3>
                      <p className="text-slate-200">Select a style below to see how your room could look with a complete AI makeover.</p>
                      <button 
                        onClick={() => handleReimagine(selectedStyle)}
                        disabled={isProcessing}
                        className="px-6 py-2 bg-blue-600 rounded-lg font-bold hover:bg-blue-700 disabled:opacity-50"
                      >
                        Generate Initial Design
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Style Selector Carousel */}
              <div className="space-y-4">
                <h3 className="font-semibold text-sm uppercase tracking-widest text-slate-500">Choose a Style</h3>
                <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
                  {DESIGN_STYLES.map((style) => (
                    <button
                      key={style.id}
                      onClick={() => handleReimagine(style.id)}
                      disabled={isProcessing}
                      className={`flex-shrink-0 w-36 snap-start group outline-none ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      <div className={`relative aspect-square rounded-2xl overflow-hidden mb-2 border-2 transition-all ${
                        selectedStyle === style.id ? 'border-blue-500 ring-4 ring-blue-500/20' : 'border-transparent group-hover:border-slate-300'
                      }`}>
                        <img src={style.image} alt={style.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                      </div>
                      <span className={`text-xs font-bold block transition-colors ${selectedStyle === style.id ? 'text-blue-600' : 'text-slate-500'}`}>
                        {style.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Chat & Context */}
        <div className="lg:col-span-4 space-y-6">
          <div className="sticky top-24">
            <ChatInterface 
              messages={chatMessages} 
              onSendMessage={handleChatMessage} 
              isTyping={isChatTyping} 
            />
            
            {/* Quick Tips */}
            <div className="mt-6 p-6 bg-blue-50 dark:bg-blue-900/10 rounded-2xl border border-blue-100 dark:border-blue-800">
              <h4 className="font-bold flex items-center gap-2 mb-2">
                <Icon name="Lightbulb" size={18} className="text-blue-600" />
                Quick Tips
              </h4>
              <ul className="text-sm space-y-2 text-slate-600 dark:text-slate-400">
                <li>• Try saying "Make the walls sage green"</li>
                <li>• Ask "What furniture goes with {selectedStyle}?"</li>
                <li>• Use "Compare" to switch styles quickly</li>
              </ul>
            </div>
          </div>
        </div>
      </main>

      {/* Persistent CTA for Mobile if an image is uploaded */}
      {originalImage && !generatedImage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 md:hidden z-50">
          <button 
            onClick={() => handleReimagine(selectedStyle)}
            className="px-8 py-3 bg-blue-600 text-white rounded-full font-bold shadow-2xl shadow-blue-500/50 flex items-center gap-2"
          >
            <Icon name="Wand2" size={18} />
            Reimagine Now
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
