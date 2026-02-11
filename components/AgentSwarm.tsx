'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Bot, Brain, Zap, Activity, 
  Play, Pause, Command 
} from 'lucide-react'
import { useAgentBrain } from '@/hooks/useAgentBrain'
import { cn } from '@/lib/utils'

export default function AgentSwarm() {
  const { state, toggleSwarm } = useAgentBrain()

  return (
    <div className="space-y-4">
      {/* Header & Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center">
            <Command className="w-4 h-4 text-indigo-600" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800">Agent Swarm</h3>
            <p className="text-xs text-slate-500 font-medium">
              {state.isActive ? 'Autonomous Mode Active' : 'Waiting for command...'}
            </p>
          </div>
        </div>
        
        <button
          onClick={toggleSwarm}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all",
            state.isActive 
              ? "bg-rose-100 text-rose-600 hover:bg-rose-200"
              : "bg-emerald-100 text-emerald-600 hover:bg-emerald-200"
          )}
        >
          {state.isActive ? (
            <>
              <Pause className="w-3 h-3 fill-current" /> Pause
            </>
          ) : (
            <>
              <Play className="w-3 h-3 fill-current" /> Auto-Pilot
            </>
          )}
        </button>
      </div>

      {/* Agents Visualizer */}
      <div className="grid grid-cols-3 gap-3">
        {state.agents.map((agent) => (
          <div 
            key={agent.id}
            className={cn(
              "relative p-3 rounded-2xl border transition-all duration-300 overflow-hidden",
              agent.status === 'working' 
                ? "bg-white border-indigo-200 shadow-lg scale-105 z-10" 
                : "bg-white/40 border-white/40 grayscale-[0.5]"
            )}
          >
            {/* Working Glow */}
            {agent.status === 'working' && (
              <div className={cn(
                "absolute inset-0 opacity-20 animate-pulse-glass",
                agent.color
              )} />
            )}

            <div className="relative flex flex-col items-center text-center gap-2">
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-md transition-transform",
                agent.color,
                agent.status === 'working' && "scale-110"
              )}>
                {agent.role === 'psychologist' && <Brain className="w-5 h-5" />}
                {agent.role === 'strategist' && <Activity className="w-5 h-5" />}
                {agent.role === 'executor' && <Zap className="w-5 h-5" />}
              </div>
              
              <div>
                <div className="font-bold text-xs text-slate-700">{agent.name}</div>
                <div className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">
                  {agent.role}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Live Activity Feed */}
      <div className="bg-slate-900/5 rounded-2xl p-4 h-40 overflow-hidden relative">
        <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-slate-50/0 to-transparent z-10" />
        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {state.messages.slice().reverse().map((msg) => (
              <motion.div
                key={msg.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex items-start gap-3"
              >
                <Bot className="w-4 h-4 text-slate-400 mt-0.5" />
                <div>
                  <div className="text-xs text-slate-700 font-medium leading-relaxed">
                    <span className={cn(
                      "font-bold mr-2",
                      state.agents.find(a => a.id === msg.agentId)?.color.replace('bg-', 'text-')
                    )}>
                      {state.agents.find(a => a.id === msg.agentId)?.name}:
                    </span>
                    {msg.content}
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono mt-1">
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {state.messages.length === 0 && (
            <div className="h-full flex items-center justify-center text-xs text-slate-400 italic">
              Swarm is offline. Activate Auto-Pilot to begin.
            </div>
          )}
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-slate-50 to-transparent pointer-events-none" />
      </div>
    </div>
  )
}
