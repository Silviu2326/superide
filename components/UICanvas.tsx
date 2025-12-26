
import React from 'react';
import { useIDE } from '../store/ideContext';
import { Layout, Maximize2, X, MoreHorizontal, MousePointer2, Component } from 'lucide-react';

const UICanvas: React.FC = () => {
  const { setSelectedItem } = useIDE();

  return (
    <div className="flex-1 glass-panel rounded-2xl m-2 overflow-hidden shadow-2xl flex flex-col group/panel">
      {/* Canvas Header */}
      <div className="h-11 border-b border-white/5 flex items-center justify-between px-5 bg-black/20">
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-2 text-[11px] font-bold text-white uppercase tracking-widest">
            <Component size={14} className="text-blue-400" /> Visual Engine
          </div>
          <div className="flex items-center gap-3 bg-white/5 px-3 py-1 rounded-full">
            <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-tighter">Scale:</span>
            <span className="text-[10px] text-blue-400 font-bold">100%</span>
          </div>
        </div>
        <div className="flex items-center gap-3 opacity-0 group-hover/panel:opacity-100 transition-opacity">
          <button className="text-zinc-500 hover:text-white transition-colors"><Maximize2 size={14} /></button>
          <button className="text-zinc-500 hover:text-white transition-colors"><X size={14} /></button>
        </div>
      </div>

      {/* Artboard Area */}
      <div className="flex-1 bg-[#0a0c12] flex items-center justify-center p-12 relative overflow-hidden group/canvas">
        {/* Dynamic Grid Background */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:32px_32px]" />
        
        {/* The Artboard itself */}
        <div className="w-[360px] h-[260px] bg-white rounded-[32px] shadow-[0_40px_80px_rgba(0,0,0,0.5)] flex flex-col items-center justify-center text-center p-10 transform translate-y-[-5%] hover:scale-102 transition-transform relative ring-1 ring-black/5">
          <div className="w-14 h-14 bg-blue-600 rounded-2xl mb-6 shadow-2xl shadow-blue-500/40 flex items-center justify-center text-white">
            <Layout size={28} strokeWidth={2.5} />
          </div>
          <h2 className="text-zinc-900 text-2xl font-black mb-3 leading-tight tracking-tight">Factory App</h2>
          <p className="text-zinc-500 text-[13px] mb-8 font-medium leading-relaxed">Design interfaces that automate themselves.</p>
          <button 
            className="w-full py-4 bg-zinc-900 text-white text-sm font-bold rounded-2xl shadow-xl hover:bg-blue-600 transition-all active:scale-95"
            onClick={() => setSelectedItem({ id: 'btn-get-started', label: 'Get Started', type: 'ui' })}
          >
            Deploy Feature
          </button>

          {/* Canvas Floating Cursor Mockup */}
          <div className="absolute -top-10 -right-10 flex flex-col items-center gap-2 pointer-events-none opacity-0 group-hover/canvas:opacity-100 transition-opacity duration-700 delay-150 transform translate-x-[-20px] translate-y-[20px]">
             <div className="bg-blue-500 text-white text-[10px] font-bold px-2 py-1 rounded shadow-lg">Designer_AI</div>
             <MousePointer2 size={24} className="text-blue-500 shadow-xl" />
          </div>
        </div>

        {/* Artboard Meta Labels */}
        <div className="absolute bottom-6 left-6 flex flex-col gap-1">
          <span className="text-[10px] font-black text-zinc-700 uppercase tracking-widest">Main Artboard</span>
          <span className="text-[10px] text-zinc-800 font-bold">Viewport: 1080x1920</span>
        </div>
      </div>
    </div>
  );
};

export default UICanvas;
