
import React from 'react';
import { useIDE } from '../store/ideContext';
import { RotateCcw, Share2, PanelRight, Layers, FileCode, Check } from 'lucide-react';

const CodeEditor: React.FC = () => {
  const { selectedItem } = useIDE();

  const codeLines = [
    { n: 21, t: 'function fetchData() {', c: 'keyword' },
    { n: 22, t: '  const response = await fetch("/api/data");', c: 'call' },
    { n: 23, t: '  const result = await response.json();', c: 'call' },
    { n: 24, t: '  setAppState(result);', c: 'call' },
    { n: 25, t: '}', c: 'keyword' },
    { n: 26, t: '', c: 'none' },
    { n: 27, t: 'button.onclick = async () => {', c: 'trigger', glow: true },
    { n: 28, t: '  await fetchData();', c: 'call' },
    { n: 29, t: '  updateUI();', c: 'call' },
    { n: 30, t: '}', c: 'keyword' },
    { n: 31, t: '', c: 'none' },
    { n: 32, t: 'function updateUI(data: any) {', c: 'keyword' },
    { n: 33, t: '  button = document.querySelector("#btn");', c: 'text' },
    { n: 34, t: '  await fetchData();', c: 'call' },
    { n: 35, t: '  updateUI();', c: 'call' },
    { n: 36, t: '}', c: 'keyword' },
  ];

  return (
    <div className="flex-1 glass-panel rounded-2xl m-2 overflow-hidden shadow-2xl flex flex-col group/editor relative">
      {/* Editor Header */}
      <div className="h-11 border-b border-white/5 flex items-center justify-between px-5 bg-black/20">
        <div className="flex items-center gap-6">
           <div className="flex items-center gap-3">
              <FileCode size={16} className="text-blue-400" />
              <span className="text-xs font-bold text-white tracking-wide">Home.tsx</span>
           </div>
           <div className="h-4 w-[1px] bg-white/10" />
           <div className="flex items-center gap-4 text-[10px] text-zinc-500 uppercase font-bold tracking-widest">
              <span className="flex items-center gap-1.5"><Check size={12} className="text-emerald-500" /> UI Saved</span>
              <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 bg-blue-500 rounded-full" /> Mode: TSS</span>
           </div>
        </div>
        <div className="flex items-center gap-4 opacity-0 group-hover/editor:opacity-100 transition-opacity">
          <RotateCcw size={14} className="text-zinc-500 hover:text-white cursor-pointer" />
          <Share2 size={14} className="text-zinc-500 hover:text-white cursor-pointer" />
          <PanelRight size={14} className="text-zinc-500 hover:text-white cursor-pointer" />
        </div>
      </div>

      {/* Code View */}
      <div className="flex-1 flex bg-[#080a0f] pt-4 px-2 code-font relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/5 blur-[120px] pointer-events-none" />

        <div className="flex-1 overflow-auto custom-scrollbar">
          {codeLines.map((line, i) => (
            <div 
              key={i} 
              className={`flex items-center min-h-[24px] group/line relative ${line.glow ? 'bg-blue-500/10' : ''}`}
            >
              <div className={`w-12 text-right pr-5 text-zinc-700 select-none text-[11px] ${line.glow ? 'text-blue-400 font-bold' : ''}`}>
                {line.n}
              </div>
              
              <div className="flex-1 relative">
                {line.glow && (
                  <>
                    <div className="absolute -left-5 top-0 bottom-0 w-1 bg-blue-500 shadow-[0_0_15px_#3b82f6]" />
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-transparent pointer-events-none" />
                  </>
                )}
                
                <span className={`text-[13px] whitespace-pre transition-colors ${
                  line.c === 'keyword' ? 'text-indigo-400 font-medium' :
                  line.c === 'call' ? 'text-cyan-300' :
                  line.c === 'trigger' ? 'text-blue-400 font-bold' :
                  line.c === 'text' ? 'text-emerald-400' :
                  'text-zinc-400'
                }`}>
                  {line.t}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Status Bar */}
      <div className="h-7 bg-black/40 border-t border-white/5 px-4 flex items-center justify-between text-[9px] font-bold text-zinc-500 uppercase tracking-widest">
         <div className="flex gap-4">
           <span>Ln 27, Col 1</span>
           <span>UTF-8</span>
         </div>
         <div className="flex gap-4">
           <span className="text-blue-500">TypeScript React</span>
           <span>Prettier: <Check size={8} className="inline ml-1 text-emerald-500" /></span>
         </div>
      </div>
    </div>
  );
};

export default CodeEditor;
