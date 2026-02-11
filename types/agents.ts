export type AgentRole = 'psychologist' | 'strategist' | 'executor' | 'researcher' | 'writer';

export interface Agent {
  id: string;
  name: string;
  role: AgentRole;
  status: 'idle' | 'thinking' | 'working' | 'waiting';
  currentTask?: string;
  avatar?: string;
  color: string;
}

export interface AgentMessage {
  id: string;
  agentId: string;
  content: string;
  timestamp: number;
  type: 'thought' | 'action' | 'completion';
  relatedTaskId?: string;
}

export interface SwarmState {
  isActive: boolean;
  mode: 'manual' | 'auto-pilot';
  agents: Agent[];
  messages: AgentMessage[];
}
