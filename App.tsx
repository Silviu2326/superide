
import React from 'react';
import { IDEProvider } from './store/ideContext';
import TopBar from './components/TopBar';
import Sidebar from './components/Sidebar';
import UICanvas from './components/UICanvas';
import LogicFlow from './components/LogicFlow';
import CodeEditor from './components/CodeEditor';
import RightPanel from './components/RightPanel';
import BottomPanel from './components/BottomPanel';

const IDEApp: React.FC = () => {
  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-[#0d1117] text-zinc-300 selection:bg-blue-500/30">
      <TopBar />
      
      <div className="flex-1 flex overflow-hidden">
        <Sidebar />
        
        {/* Main Tri-Pane Workspace */}
        <main className="flex-1 flex overflow-hidden p-1 gap-1">
          
          {/* Column 1: Visual Stack (Design + Logic) */}
          <div className="flex-[1.2] flex flex-col min-w-[300px]">
            <UICanvas />
            <LogicFlow />
          </div>

          {/* Column 2: The IDE / Code Editor */}
          <div className="flex-[1.8] flex min-w-[400px]">
            <CodeEditor />
          </div>

          {/* Column 3: Contextual Inspector */}
          <RightPanel />

        </main>
      </div>

      <BottomPanel />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <IDEProvider>
      <IDEApp />
    </IDEProvider>
  );
};

export default App;
