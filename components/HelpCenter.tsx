
import React from 'react';
import Icon from './Icon';

interface HelpCenterProps {
  onClose: () => void;
}

const HelpCenter: React.FC<HelpCenterProps> = ({ onClose }) => {
  return (
    <div className="min-h-[calc(100vh-3.5rem)] bg-slate-950 text-slate-100 flex flex-col animate-in fade-in zoom-in-95 duration-300">
      <div className="max-w-7xl mx-auto w-full px-8 py-10 flex-1 flex flex-col gap-12">
        {/* Dashboard Header Style */}
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-medium tracking-tight">Integrations & Support</h1>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white transition-colors"
            title="Close"
          >
            <Icon name="X" size={24} />
          </button>
        </div>

        {/* GitHub Integration Section */}
        <div className="space-y-8">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight">GitHub Integration</h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Connect any of your GitHub repositories to a project to sync designs and track changes automatically.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-3 flex items-center justify-center aspect-square bg-[#111111] border border-[#222222] rounded-xl hover:border-slate-700 transition-all group cursor-pointer shadow-xl">
              <Icon name="Github" size={64} className="text-slate-200 group-hover:scale-110 transition-transform duration-500" />
            </div>
            
            <div className="lg:col-span-9 space-y-4">
               <div className="bg-[#111111] border border-[#222222] rounded-xl p-6 space-y-4 shadow-xl">
                 <h3 className="text-sm font-semibold text-slate-200">How does the GitHub integration work?</h3>
                 <p className="text-xs text-slate-400 leading-relaxed max-w-3xl">
                   Connecting to GitHub allows you to sync preview branches with a chosen GitHub branch, keep your production branch in sync, and automatically create preview branches for every pull request.
                 </p>
                 
                 <div className="flex flex-col sm:flex-row gap-4 pt-2">
                    <div className="flex-1 flex items-center justify-between p-4 bg-slate-900/50 border border-slate-800 rounded-lg group">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center text-slate-400">
                          <Icon name="Info" size={14} />
                        </div>
                        <div className="space-y-0.5">
                          <p className="text-xs font-bold text-slate-200">Upgrade to unlock GitHub integration</p>
                          <p className="text-[10px] text-slate-500">Connect your repository to sync preview branches.</p>
                        </div>
                      </div>
                      <button className="px-3 py-1.5 bg-[#00703c] hover:bg-[#008f4c] text-white text-[10px] font-bold rounded-md transition-colors whitespace-nowrap">
                        Upgrade to Pro
                      </button>
                    </div>

                    <div className="flex-1 flex flex-col items-center justify-center p-6 bg-slate-900/30 border border-dashed border-slate-800 rounded-lg gap-3">
                      <p className="text-xs font-semibold text-slate-300">Authorize with GitHub</p>
                      <p className="text-[10px] text-slate-500 text-center">Connect your account to select repositories for integration.</p>
                      <button className="px-6 py-2 bg-[#1a1a1a] hover:bg-slate-800 text-slate-200 border border-slate-700 text-[10px] font-bold rounded-md transition-colors">
                        Authorize GitHub
                      </button>
                    </div>
                 </div>
               </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-slate-900 w-full" />

        {/* Vercel Integration Section */}
        <div className="space-y-8">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight">Vercel Integration</h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Connect your Vercel teams to your Lumina organization to deploy and manage AI-generated room environments.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-3 flex items-center justify-center aspect-square bg-[#111111] border border-[#222222] rounded-xl hover:border-slate-700 transition-all group cursor-pointer shadow-xl relative overflow-hidden">
               <div className="absolute inset-0 flex items-center justify-center">
                 <Icon name="Triangle" size={64} className="text-white fill-white group-hover:scale-110 transition-transform duration-500" />
               </div>
            </div>
            
            <div className="lg:col-span-9 space-y-4">
               <div className="bg-[#111111] border border-[#222222] rounded-xl p-6 space-y-4 shadow-xl">
                 <h3 className="text-sm font-semibold text-slate-200">How does the Vercel integration work?</h3>
                 <p className="text-xs text-slate-400 leading-relaxed max-w-3xl">
                   Lumina will keep your design variables up to date in each of the projects you assign to a Lumina project. You can also link multiple Vercel Projects to the same Lumina design set.
                 </p>
                 
                 <div className="flex pt-2">
                    <button className="flex items-center gap-2 px-4 py-2 bg-slate-800/50 hover:bg-slate-800 text-slate-300 border border-slate-700 text-[10px] font-bold rounded-md transition-all active:scale-95 group">
                      <Icon name="ExternalLink" size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      Install Vercel Integration
                    </button>
                 </div>
               </div>
            </div>
          </div>
        </div>

        {/* FAQ Section Style */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
           <div className="space-y-3">
             <div className="w-10 h-10 rounded-lg bg-blue-900/30 flex items-center justify-center text-blue-400">
               <Icon name="FileText" size={20} />
             </div>
             <h4 className="font-semibold text-slate-100">Documentation</h4>
             <p className="text-xs text-slate-400 leading-relaxed">
               Read our extensive guides on how to get the most out of Gemini Visual AI and interior design principles.
             </p>
             <button className="text-xs font-bold text-blue-400 hover:text-blue-300 transition-colors uppercase tracking-widest flex items-center gap-2">
               View Docs <Icon name="ChevronRight" size={12} />
             </button>
           </div>

           <div className="space-y-3">
             <div className="w-10 h-10 rounded-lg bg-green-900/30 flex items-center justify-center text-green-400">
               <Icon name="MessageSquare" size={20} />
             </div>
             <h4 className="font-semibold text-slate-100">Support Chat</h4>
             <p className="text-xs text-slate-400 leading-relaxed">
               Need direct help with a transformation? Our support team is available 24/7 for Lumina Pro members.
             </p>
             <button className="text-xs font-bold text-green-400 hover:text-green-300 transition-colors uppercase tracking-widest flex items-center gap-2">
               Open Ticket <Icon name="ChevronRight" size={12} />
             </button>
           </div>

           <div className="space-y-3">
             <div className="w-10 h-10 rounded-lg bg-amber-900/30 flex items-center justify-center text-amber-400">
               <Icon name="Zap" size={20} />
             </div>
             <h4 className="font-semibold text-slate-100">API Access</h4>
             <p className="text-xs text-slate-400 leading-relaxed">
               Integrate Lumina's generative capabilities directly into your own applications with our robust REST API.
             </p>
             <button className="text-xs font-bold text-amber-400 hover:text-amber-300 transition-colors uppercase tracking-widest flex items-center gap-2">
               Generate Keys <Icon name="ChevronRight" size={12} />
             </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default HelpCenter;
