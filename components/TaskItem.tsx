'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, ChevronRight, Zap, AlertCircle, Bot } from 'lucide-react'
import { cn } from '@/lib/utils'

interface TaskStep {
  id: string
  text: string
  status: 'pending' | 'working' | 'completed' | 'blocked'
}

interface TaskItemProps {
  task: {
    id: string
    title: string
    agent?: string
    priority?: 'high' | 'medium' | 'low'
    steps?: TaskStep[]
  }
}

export default function TaskItem({ task }: TaskItemProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [isCompleted, setIsCompleted] = useState(false)

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "group relative overflow-hidden rounded-2xl border transition-all duration-300",
        isExpanded 
          ? "bg-white/80 border-indigo-200 shadow-lg" 
          : "bg-white/40 border-white/40 hover:bg-white/60 hover:border-white/60"
      )}
    >
      {/* Background Gradient for Active State */}
      {isExpanded && (
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-50/50 to-purple-50/50 pointer-events-none" />
      )}

      <div className="relative p-4 flex items-start gap-4">
        {/* Checkbox */}
        <button 
          onClick={() => setIsCompleted(!isCompleted)}
          className={cn(
            "mt-1 w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all",
            isCompleted 
              ? "bg-emerald-500 border-emerald-500" 
              : "border-slate-300 hover:border-indigo-400"
          )}
        >
          {isCompleted && <Check className="w-4 h-4 text-white" />}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0" onClick={() => setIsExpanded(!isExpanded)}>
          <div className="flex items-center justify-between gap-4 cursor-pointer">
             <h3 className={cn(
               "font-semibold text-slate-800 transition-all",
               isCompleted && "text-slate-400 line-through"
             )}>
               {task.title}
             </h3>
             <div className="flex items-center gap-2">
               {task.priority === 'high' && (
                 <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-600 text-xs font-bold uppercase">
                   High
                 </span>
               )}
               <ChevronRight className={cn(
                 "w-5 h-5 text-slate-400 transition-transform",
                 isExpanded && "rotate-90"
               )} />
             </div>
          </div>

          {/* Metadata Row */}
          {!isExpanded && (
             <div className="flex items-center gap-3 mt-1 text-xs text-slate-500">
               {task.agent && (
                 <span className="flex items-center gap-1 text-indigo-600 font-medium">
                   <Bot className="w-3 h-3" />
                   {task.agent}
                 </span>
               )}
               {task.steps && task.steps.length > 0 && (
                 <span className="flex items-center gap-1">
                   {task.steps.filter(s => s.status === 'completed').length}/{task.steps.length} steps
                 </span>
               )}
             </div>
          )}
        </div>
      </div>

      {/* Expanded Details (The "Brain") */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-indigo-100 bg-indigo-50/30"
          >
            <div className="p-4 pl-14 space-y-4">
               {/* AI Activity Stream */}
               <div className="space-y-3">
                 <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider flex items-center gap-2">
                   <Zap className="w-3 h-3 text-amber-500 fill-amber-500" />
                   Swarm Activity
                 </h4>
                 
                 {task.steps?.map((step) => (
                   <div key={step.id} className="flex items-center gap-3 text-sm">
                     <div className={cn(
                       "w-2 h-2 rounded-full",
                       step.status === 'completed' && "bg-emerald-400",
                       step.status === 'working' && "bg-amber-400 animate-pulse",
                       step.status === 'pending' && "bg-slate-300",
                       step.status === 'blocked' && "bg-rose-400"
                     )} />
                     <span className={cn(
                       step.status === 'completed' && "text-slate-400 line-through",
                       step.status === 'working' && "text-slate-700 font-medium",
                       step.status === 'blocked' && "text-rose-600 font-medium"
                     )}>
                       {step.text}
                     </span>
                     {step.status === 'blocked' && (
                       <button className="px-2 py-0.5 bg-rose-100 text-rose-700 text-xs rounded-md font-bold hover:bg-rose-200">
                         Resolve
                       </button>
                     )}
                   </div>
                 ))}

                 {/* Simulated New Step Loading */}
                 <div className="flex items-center gap-3 px-3 py-2 bg-white/50 rounded-lg border border-indigo-100">
                   <div className="w-4 h-4 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin" />
                   <span className="text-xs text-indigo-600 font-medium italic">
                     Strategy Agent analyzing next steps...
                   </span>
                 </div>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
