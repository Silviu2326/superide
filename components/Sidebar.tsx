
import React from 'react';
import { useIDE } from '../store/ideContext';
import { 
  Menu,
  Search,
  LayoutGrid,
  Box,
  Plus,
  Compass,
  Zap,
  GitBranch,
  Settings,
  MoreHorizontal
} from 'lucide-react';

const Sidebar: React.FC = () => {
  const { activeSidebarTab, setActiveSidebarTab } = useIDE();

  const SidebarIcon = ({ id, icon: Icon, label }: { id: string, icon: any, label: string }) => (
    <button
      onClick={() => setActiveSidebarTab(id)}
      className={`relative w-14 h-14 flex items-center justify-center transition-all duration-300 group ${
        activeSidebarTab === id ? 'text-white' : 'text-zinc-600 hover:text-zinc-300'
      }`}
      title={label}
    >
      {activeSidebarTab === id && (
        <>
          <div className="absolute inset-2 bg-blue-600/20 rounded-2xl blur-md" />
          <div className="absolute left-0 top-3 bottom-3 w-1 bg-blue-500 rounded-r-full shadow-[0_0_12px_#3b82f6]" />
        </>
      )}
      <Icon size={22} strokeWidth={activeSidebarTab === id ? 2.5 : 1.5} className="relative z-10 group-hover:scale-110 transition-transform" />
    </button>
  );

  return (
    <aside className="w-14 bg-[#080a0f] border-r border-white/5 flex flex-col items-center py-4 shrink-0 z-40">
      <SidebarIcon id="menu" icon={Menu} label="Menu" />
      <div className="h-[1px] w-8 bg-white/5 my-4" />
      
      <div className="flex flex-col gap-1">
        <SidebarIcon id="search" icon={Search} label="Search" />
        <SidebarIcon id="design" icon={LayoutGrid} label="Design Assets" />
        <SidebarIcon id="box" icon={Box} label="Components" />
        <SidebarIcon id="plus" icon={Plus} label="New Feature" />
        <SidebarIcon id="explore" icon={Compass} label="Marketplace" />
        <SidebarIcon id="logic" icon={Zap} label="Logic Nodes" />
        <SidebarIcon id="git" icon={GitBranch} label="Git Status" />
      </div>
      
      <div className="mt-auto flex flex-col items-center gap-2">
        <SidebarIcon id="settings" icon={Settings} label="Settings" />
        <button className="w-14 h-14 flex items-center justify-center text-zinc-700 hover:text-zinc-400 transition-colors">
          <MoreHorizontal size={20} />
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
