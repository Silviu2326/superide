
export enum IDEFocusMode {
  DESIGN = 'design',
  LOGIC = 'logic',
  CODE = 'code',
  HYBRID = 'hybrid'
}

export type SelectionType = 'ui' | 'logic' | 'code' | 'none';

export interface SelectedItem {
  id: string;
  type: SelectionType;
  label: string;
}

export interface AIAgentTask {
  id: string;
  agent: 'UI' | 'Logic' | 'Test' | 'DevOps';
  name: string;
  status: 'running' | 'completed' | 'failed' | 'idle';
  logs: string[];
}

export interface IDEState {
  mode: IDEFocusMode;
  selectedItem: SelectedItem | null;
  isBottomPanelOpen: boolean;
  activeSidebarTab: string;
}
