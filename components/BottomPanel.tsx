
import React from 'react';
import { 
  Terminal as TerminalIcon, 
  CheckCircle2, 
  Wifi, 
  Globe, 
  ChevronDown 
} from 'lucide-react';

const BottomPanel: React.FC = () => {
  return (
    <div className="h-44 bg-[#0d1117] border-t border-zinc-800 flex flex-col shrink-0 z-40 relative">
      {/* Tabs */}
      <div className="h-10 border-b border-zinc-800 flex items-center justify-between px-4 bg-[#161b22]">
        <div className="flex items-center gap-6">
           <div className="flex items-center gap-2 text-xs font-bold text-white border-b-2 border-blue-500 h-10 px-2 mt-0.5">
             <TerminalIcon size={14} />
             TERMINAL
           </div>
           <div className="flex items-center gap-2 text-xs font-bold text-zinc-500 px-2">
             TESTS
           </div>
           <div className="flex items-center gap-2 text-xs font-bold text-zinc-500 px-2">
             DOCKER
           </div>
           <ChevronDown size={14} className="text-zinc-700" />
        </div>
      </div>

      {/* Terminal Content */}
      <div className="flex-1 p-4 code-font text-[11px] space-y-2 overflow-auto bg-[#0d1117]">
         <div className="flex items-center gap-3">
           <CheckCircle2 size={14} className="text-emerald-500" />
           <span className="text-zinc-300">Build completed!</span>
         </div>
         <div className="flex items-center gap-3">
           <CheckCircle2 size={14} className="text-emerald-500" />
           <span className="text-zinc-300">Tests passed successfully!</span>
         </div>
         <div className="flex items-center gap-3">
           <CheckCircle2 size={14} className="text-emerald-500" />
           <span className="text-zinc-300">Server is running at <span className="text-blue-400 underline decoration-blue-400/30">http://localhost:3000</span></span>
         </div>
      </div>

      {/* Footer Status Bar */}
      <div className="h-8 bg-[#0d1117] border-t border-zinc-800 flex items-center justify-between px-4">
         <div className="flex items-center gap-4">
           <div className="flex items-center gap-2 px-2 py-0.5 bg-emerald-500/10 text-emerald-500 rounded border border-emerald-500/20 text-[10px] font-bold">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
              BUILD
              <span className="text-[9px] opacity-60 ml-1">Completed</span>
           </div>
           <div className="flex items-center gap-2 px-2 py-0.5 bg-emerald-500/10 text-emerald-500 rounded border border-emerald-500/20 text-[10px] font-bold">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
              TESTS
              <span className="text-[9px] opacity-60 ml-1">Passed</span>
           </div>
         </div>
         
         <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-[10px] font-bold text-zinc-500">
               <Wifi size={12} className="text-emerald-500" />
               SERVER
               <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
            </div>
            <div className="flex items-center gap-2 text-[10px] font-medium text-zinc-400">
               <Globe size={12} />
               <span>http://localhost:3000</span>
            </div>
         </div>
      </div>
    </div>
  );
};

export default BottomPanel;
