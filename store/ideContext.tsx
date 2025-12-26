
import React, { createContext, useContext, useState, useCallback } from 'react';
import { IDEFocusMode, SelectedItem, IDEState, AIAgentTask } from '../types';

interface IDEContextType extends IDEState {
  setMode: (mode: IDEFocusMode) => void;
  setSelectedItem: (item: SelectedItem | null) => void;
  toggleBottomPanel: () => void;
  setActiveSidebarTab: (tab: string) => void;
  tasks: AIAgentTask[];
}

const IDEContext = createContext<IDEContextType | undefined>(undefined);

export const IDEProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setMode] = useState<IDEFocusMode>(IDEFocusMode.HYBRID);
  const [selectedItem, setSelectedItem] = useState<SelectedItem | null>(null);
  const [isBottomPanelOpen, setBottomPanelOpen] = useState(true);
  const [activeSidebarTab, setActiveSidebarTab] = useState('explorer');

  const tasks: AIAgentTask[] = [
    { id: '1', agent: 'UI', name: 'Refactor button component', status: 'completed', logs: ['Detected deprecated props', 'Updating styles', 'Verified accessibility'] },
    { id: '2', agent: 'Logic', name: 'Validate workflow schema', status: 'running', logs: ['Parsing flow graph...', 'Checking cycles'] },
    { id: '3', agent: 'Test', name: 'Run unit tests', status: 'idle', logs: [] },
    { id: '4', agent: 'DevOps', name: 'Prepare Dockerfile', status: 'failed', logs: ['Base image not found', 'Aborted build'] },
  ];

  const toggleBottomPanel = () => setBottomPanelOpen(prev => !prev);

  return (
    <IDEContext.Provider value={{ 
      mode, setMode, 
      selectedItem, setSelectedItem, 
      isBottomPanelOpen, toggleBottomPanel,
      activeSidebarTab, setActiveSidebarTab,
      tasks
    }}>
      {children}
    </IDEContext.Provider>
  );
};

export const useIDE = () => {
  const context = useContext(IDEContext);
  if (!context) throw new Error('useIDE must be used within IDEProvider');
  return context;
};
