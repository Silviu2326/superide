
import React from 'react';
import { useIDE } from '../store/ideContext';
import { 
  Settings, 
  Plus, 
  ExternalLink, 
  Code, 
  Search,
  Users,
  Layout,
  MousePointer2,
  Copy,
  RotateCcw,
  Zap
} from 'lucide-react';

const RightPanel: React.FC = () => {
  const users = [
    { id: 1, name: 'Alice', color: 'border-blue-500', img: 'https://i.pravatar.cc/150?u=1' },
    { id: 2, name: 'Bob', color: 'border-emerald-500', img: 'https://i.pravatar.cc/150?u=2' },
    { id: 3, name: 'Charlie', color: 'border-amber-500', img: 'https://i.pravatar.cc/150?u=3' },
    { id: 4, name: 'Diana', color: 'border-purple-500', img: 'https://i.pravatar.cc/150?u=4' },
    { id: 5, name: 'Erik', color: 'border-rose-500', img: 'https://i.pravatar.cc/150?u=5' },
  ];

  return (
    <aside className="w-80 bg-[#080a0f] border-l border-white/5 flex flex-col shrink-0 z-40">
      {/* Inspector Header */}
      <div className="h-14 border-b border-white/5 flex items-center justify-between px-6 bg-black/20">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse shadow-[0_0_8px_#3b82f6]" />
          <span className="text-xs font-bold text-white uppercase tracking-widest">Inspector</span>
        </div>
        <button className="p-2 text-zinc-500 hover:text-white transition-colors">
          <Settings size={16} />
        </button>
      </div>

      <div className="flex-1 overflow-auto p-5 space-y-8 custom-scrollbar">
        {/* Selection Card */}
        <section>
          <div className="bg-gradient-to-br from-white/10 to-transparent p-[1px] rounded-2xl shadow-xl">
            <div className="bg-[#11141d] rounded-[15px] p-4">
              <div className="flex items-center justify-between mb-5">
                 <div className="flex items-center gap-3">
                   <div className="w-10 h-10 bg-blue-600/10 rounded-xl flex items-center justify-center text-blue-400 border border-blue-500/20">
                      <MousePointer2 size={18} strokeWidth={2.5} />
                   </div>
                   <div>
                      <h4 className="text-sm font-bold text-white">Button Component</h4>
                      <p className="text-[10px] font-bold text-blue-500/80 uppercase">Primary Action</p>
                   </div>
                 </div>
                 <div className="bg-zinc-800 px-2 py-1 rounded text-[10px] font-bold text-zinc-400">111ms</div>
              </div>
              
              <div className="space-y-3">
                 <div className="flex items-center justify-between text-[11px] bg-white/5 p-2 rounded-lg">
                   <span className="text-zinc-500 font-medium uppercase tracking-tighter">Event</span>
                   <div className="flex items-center gap-2 text-white font-bold">
                      <Zap size={10} className="text-yellow-500" />
                      <span>onClick</span>
                      <Copy size={12} className="text-zinc-600 cursor-pointer hover:text-zinc-400" />
                   </div>
                 </div>
                 <div className="flex items-center gap-2 text-[10px] text-zinc-500 px-1">
                    <Search size={12} />
                    <span className="truncate">src/components/Main/Home.tsx</span>
                 </div>
              </div>
            </div>
          </div>
        </section>

        {/* Dynamic Outputs */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Data Context</h3>
            <Plus size={14} className="text-zinc-600 hover:text-blue-400 cursor-pointer" />
          </div>
          <div className="space-y-2">
             <div className="flex items-center justify-between bg-white/5 border border-white/5 rounded-xl px-4 py-3 hover:bg-white/10 transition-colors">
                <div className="flex items-center gap-3 text-[11px]">
                   <div className="w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_8px_#10b981]" />
                   <span className="text-zinc-300 font-bold">State: isLoaded</span>
                </div>
                <span className="text-[10px] text-emerald-400 font-bold">TRUE</span>
             </div>
             <div className="flex items-center justify-between bg-white/5 border border-white/5 rounded-xl px-4 py-3 hover:bg-white/10 transition-colors">
                <div className="flex items-center gap-3 text-[11px]">
                   <div className="w-2 h-2 bg-blue-500 rounded-full shadow-[0_0_8px_#3b82f6]" />
                   <span className="text-zinc-300 font-bold">Prop: theme</span>
                </div>
                <span className="text-[10px] text-blue-400 font-bold">DARK</span>
             </div>
          </div>
        </section>

        {/* Tracing / Collaborative Avatars */}
        <section className="pt-2 border-t border-white/5">
          <div className="flex items-center gap-2 mb-5">
             <Users size={16} className="text-blue-500" />
             <h3 className="text-[10px] font-bold text-white uppercase tracking-[0.2em]">Active Tracing</h3>
          </div>
          <div className="flex flex-wrap items-center gap-3">
             {users.map(user => (
               <div key={user.id} className="relative group">
                 <div className={`w-10 h-10 rounded-2xl border-2 ${user.color} overflow-hidden shadow-lg transition-transform hover:-translate-y-1 cursor-pointer`}>
                    <img src={user.img} className="w-full h-full object-cover" alt={user.name} />
                 </div>
                 <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 border-2 border-[#080a0f] rounded-full" />
                 <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-white text-black text-[9px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 shadow-xl pointer-events-none uppercase">
                   {user.name}
                 </span>
               </div>
             ))}
             <button className="w-10 h-10 rounded-2xl border-2 border-dashed border-zinc-800 flex items-center justify-center text-zinc-600 hover:text-white hover:border-blue-500/50 transition-all">
                <Plus size={18} />
             </button>
          </div>
        </section>
      </div>
      
      {/* Footer Quick Actions */}
      <div className="h-12 border-t border-white/5 bg-black/40 flex items-center justify-between px-6 text-zinc-600">
           <div className="flex gap-5">
             <ExternalLink size={16} className="hover:text-blue-400 cursor-pointer" />
             <RotateCcw size={16} className="hover:text-blue-400 cursor-pointer" />
             <Code size={16} className="hover:text-blue-400 cursor-pointer" />
           </div>
           <span className="text-[9px] font-bold uppercase tracking-tighter">Ready</span>
      </div>
    </aside>
  );
};

export default RightPanel;
