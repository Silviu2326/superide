
import React from 'react';
import { useIDE } from '../store/ideContext';
import { User, Mail, MousePointer2, Settings, MoreHorizontal, ChevronDown, Sparkles } from 'lucide-react';

const LogicFlow: React.FC = () => {
  const { selectedItem, setSelectedItem } = useIDE();

  const handleSelect = (id: string, label: string) => {
    setSelectedItem({ id, label, type: 'logic' });
  };

  return (
    <div className="flex-1 glass-panel rounded-2xl m-2 overflow-hidden shadow-2xl flex flex-col group/panel">
      <div className="h-11 border-b border-white/5 flex items-center justify-between px-5 bg-black/20">
        <div className="flex items-center gap-3">
          <div className="flex gap-1">
             <div className="w-1.5 h-1.5 bg-zinc-700 rounded-full" />
             <div className="w-1.5 h-1.5 bg-zinc-700 rounded-full" />
             <div className="w-1.5 h-1.5 bg-zinc-700 rounded-full" />
          </div>
          <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2">
            <Sparkles size={12} className="text-blue-400" /> Logic Graph
          </span>
        </div>
        <div className="flex items-center gap-3 opacity-0 group-hover/panel:opacity-100 transition-opacity">
          <button className="text-zinc-500 hover:text-white"><Settings size={14} /></button>
          <button className="text-zinc-500 hover:text-white"><MoreHorizontal size={14} /></button>
        </div>
      </div>

      <div className="flex-1 relative bg-[#0a0c12] p-10 overflow-hidden">
        {/* Animated Connectors */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
             <filter id="neon-glow" x="-20%" y="-20%" width="140%" height="140%">
               <feGaussianBlur stdDeviation="4" result="blur" />
               <feComposite in="SourceGraphic" in2="blur" operator="over" />
             </filter>
          </defs>
          <path d="M 190 70 L 250 70" stroke="#f97316" strokeWidth="2.5" className="animate-flow" filter="url(#neon-glow)" />
          <path d="M 430 70 L 490 70" stroke="#06b6d4" strokeWidth="2.5" className="animate-flow" />
          <path d="M 345 110 Q 345 150 450 150" stroke="#facc15" strokeWidth="2" fill="none" className="animate-flow" filter="url(#neon-glow)" />
        </svg>

        <div className="flex items-start gap-24 relative z-10">
          {/* Node 1: Event */}
          <div 
            onClick={() => handleSelect('btn-click', 'Button Click')}
            className={`w-48 group cursor-pointer transition-all duration-300 ${selectedItem?.id === 'btn-click' ? 'scale-105' : 'hover:scale-102'}`}
          >
            <div className={`p-[1px] rounded-2xl bg-gradient-to-br transition-all duration-500 ${selectedItem?.id === 'btn-click' ? 'from-orange-500 shadow-[0_0_25px_rgba(249,115,22,0.3)]' : 'from-zinc-800'}`}>
              <div className="bg-[#11141d] rounded-[15px] p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 bg-orange-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-orange-500/20">
                    <User size={16} strokeWidth={2.5} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-orange-500 font-bold uppercase tracking-wider">Trigger</span>
                    <span className="text-xs font-bold text-white">Button Click</span>
                  </div>
                </div>
                <div className="h-[1px] bg-white/5 mb-3" />
                <div className="flex items-center justify-between text-[9px] text-zinc-500 font-medium">
                  <span>OUT: void</span>
                  <div className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
                </div>
              </div>
            </div>
          </div>

          {/* Node 2: API */}
          <div 
            onClick={() => handleSelect('api-req', 'API Request')}
            className={`w-48 group cursor-pointer transition-all duration-300 ${selectedItem?.id === 'api-req' ? 'scale-105' : 'hover:scale-102'}`}
          >
            <div className={`p-[1px] rounded-2xl bg-gradient-to-br transition-all duration-500 ${selectedItem?.id === 'api-req' ? 'from-cyan-500 shadow-[0_0_25px_rgba(6,182,212,0.3)]' : 'from-zinc-800'}`}>
              <div className="bg-[#11141d] rounded-[15px] p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 bg-cyan-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-cyan-500/20">
                    <Mail size={16} strokeWidth={2.5} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-cyan-500 font-bold uppercase tracking-wider">Network</span>
                    <span className="text-xs font-bold text-white">API Request</span>
                  </div>
                </div>
                <div className="h-[1px] bg-white/5 mb-3" />
                <div className="flex items-center justify-between text-[9px] text-zinc-500 font-medium">
                  <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full" />
                  <span>DATA: JSON</span>
                  <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Node: State */}
        <div className="absolute top-36 left-96 group">
           <div className="flex items-center gap-3 bg-zinc-900/80 backdrop-blur-md border border-white/10 rounded-xl px-4 py-2.5 shadow-2xl hover:border-yellow-500/50 transition-colors cursor-pointer">
             <div className="relative">
                <div className="w-2.5 h-2.5 bg-yellow-400 rounded-full animate-ping absolute" />
                <div className="w-2.5 h-2.5 bg-yellow-400 rounded-full relative" />
             </div>
             <span className="text-xs font-bold text-zinc-200">Mutation: updateState()</span>
             <ChevronDown size={14} className="text-zinc-500 group-hover:text-yellow-400 transition-colors" />
           </div>
        </div>
      </div>
    </div>
  );
};

export default LogicFlow;
