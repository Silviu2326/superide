
import React from 'react';
import { useIDE } from '../store/ideContext';
import { IDEFocusMode } from '../types';
import { 
  ChevronDown, 
  Monitor, 
  Workflow, 
  Code2, 
  Send,
  Upload,
  Layers,
  MonitorPlay,
  Cpu,
  User,
  MoreVertical,
  Activity
} from 'lucide-react';

const TopBar: React.FC = () => {
  const { mode, setMode } = useIDE();

  return (
    <header className="h-14 bg-[#080a0f]/80 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-6 select-none shrink-0 z-50">
      {/* Brand */}
      <div className="flex items-center gap-5">
        <div className="flex items-center gap-2.5 group cursor-pointer">
          <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white shadow-[0_0_20px_rgba(59,130,246,0.4)] group-hover:scale-105 transition-transform">
            <Cpu size={20} strokeWidth={2.5} />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-sm tracking-tight text-white">FACTORY OS</span>
            <span className="text-[9px] font-bold text-blue-400 tracking-[0.2em] uppercase opacity-80">Super IDE v2.0</span>
          </div>
        </div>

        <div className="h-8 w-[1px] bg-white/5 mx-2" />

        <nav className="flex items-center gap-1 bg-black/40 p-1 rounded-xl border border-white/5">
           {[
             { id: IDEFocusMode.DESIGN, label: 'Design', icon: Monitor },
             { id: IDEFocusMode.LOGIC, label: 'Logic', icon: Workflow },
             { id: IDEFocusMode.CODE, label: 'Code', icon: Code2 },
           ].map((tab) => (
             <button 
                key={tab.id}
                onClick={() => setMode(tab.id as IDEFocusMode)} 
                className={`flex items-center gap-2 px-4 py-1.5 text-xs font-semibold rounded-lg transition-all duration-300 ${
                  mode === tab.id 
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg' 
                    : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5'
                }`}
             >
               <tab.icon size={14} strokeWidth={mode === tab.id ? 2.5 : 2} />
               {tab.label}
             </button>
           ))}
        </nav>
      </div>

      {/* Path Breadcrumbs */}
      <div className="hidden lg:flex items-center gap-3 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 text-xs">
        <Send size={12} className="rotate-[-45deg] text-blue-500 animate-pulse" />
        <span className="text-zinc-400 font-medium">projects / <span className="text-white">factory-alpha</span> / <span className="text-blue-400">main</span></span>
        <ChevronDown size={14} className="text-zinc-600" />
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg">
           <button className="p-2 text-zinc-400 hover:text-white hover:bg-white/5 rounded-md transition-all"><Upload size={18} /></button>
           <button className="p-2 text-zinc-400 hover:text-white hover:bg-white/5 rounded-md transition-all"><Layers size={18} /></button>
           <button className="p-2 text-blue-400 hover:text-blue-300 hover:bg-blue-400/10 rounded-md transition-all"><MonitorPlay size={18} /></button>
        </div>
        
        <div className="flex items-center gap-3 ml-2">
          <div className="flex flex-col items-end mr-2">
            <span className="text-[10px] font-bold text-emerald-400 flex items-center gap-1">
              <Activity size={10} /> LIVE
            </span>
            <span className="text-[9px] text-zinc-500">Syncing...</span>
          </div>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-zinc-800 to-black flex items-center justify-center border border-white/10 shadow-lg cursor-pointer hover:border-blue-500/50 transition-colors group">
            <User size={18} className="text-zinc-400 group-hover:text-white" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
