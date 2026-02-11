import { useState, useEffect, useCallback, useRef } from 'react';
import { Agent, AgentMessage, SwarmState, AgentRole } from '@/types/agents';

// Mock Agents Data
const INITIAL_AGENTS: Agent[] = [
  { id: 'a1', name: 'Dr. Focus', role: 'psychologist', status: 'idle', color: 'bg-rose-500' },
  { id: 'a2', name: 'Strategos', role: 'strategist', status: 'idle', color: 'bg-indigo-500' },
  { id: 'a3', name: 'Doer X', role: 'executor', status: 'idle', color: 'bg-emerald-500' },
];

export function useAgentBrain() {
  const [state, setState] = useState<SwarmState>({
    isActive: false,
    mode: 'manual',
    agents: INITIAL_AGENTS,
    messages: []
  });

  const generateThought = (agent: Agent) => {
    const thoughts = {
      psychologist: [
         "User's cognitive load seems high. Suggesting a 5m break.",
         "Dopamine levels stabilizing. Setting next task to 'Quick Win'.",
         "Monitoring anxiety markers in task velocity."
      ],
      strategist: [
        "Breaking down 'Launch' into 14 sub-tasks.",
        "Optimizing critical path for Q3 Review.",
        "Detected bottleneck in research phase. Re-routing."
      ],
      executor: [
        "Drafting email response...",
        "Compiling analytics report.",
        "Deploying to staging environment."
      ]
    };
    const roleThoughts = thoughts[agent.role as keyof typeof thoughts] || ["Processing..."];
    return roleThoughts[Math.floor(Math.random() * roleThoughts.length)];
  };

  // The "Brain" Loop
  useEffect(() => {
    if (!state.isActive) return;

    const interval = setInterval(() => {
      setState(prev => {
        // Randomly pick an agent to do something
        const activeAgentIdx = Math.floor(Math.random() * prev.agents.length);
        const activeAgent = prev.agents[activeAgentIdx];
        
        // Update Agent Status
        const updatedAgents = prev.agents.map((a, i) => 
          i === activeAgentIdx ? { ...a, status: 'working' } : { ...a, status: 'idle' }
        );

        // Generate Message
        const newMessage: AgentMessage = {
          id: Date.now().toString(),
          agentId: activeAgent.id,
          content: generateThought(activeAgent),
          timestamp: Date.now(),
          type: Math.random() > 0.7 ? 'action' : 'thought'
        };

        return {
          ...prev,
          agents: updatedAgents as Agent[],
          messages: [...prev.messages.slice(-5), newMessage] // Keep last 6
        };
      });
    }, 3000); // Concept of time

    return () => clearInterval(interval);
  }, [state.isActive]);

  const toggleSwarm = useCallback(() => {
    setState(prev => ({ ...prev, isActive: !prev.isActive }));
  }, []);

  return {
    state,
    toggleSwarm
  };
}
