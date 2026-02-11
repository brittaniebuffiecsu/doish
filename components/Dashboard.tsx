'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import TaskItem from './TaskItem'
import GlassCard from './ui/glass-card'
import { 
  Sparkles, Sun, Battery, Activity, 
  Layout, X 
} from 'lucide-react'
import CalendarWidget from './widgets/CalendarWidget'
import WellnessWidget from './widgets/WellnessWidget'
import NotesWidget from './widgets/NotesWidget'
import CallsWidget from './widgets/CallsWidget'
import { cn } from '@/lib/utils'
import { useWorkspace } from '@/context/WorkspaceSystem'

export default function Dashboard() {
  const [activeWidgets, setActiveWidgets] = useState(['calendar', 'wellness', 'notes'])
  const [isEditing, setIsEditing] = useState(false)
  const { mode } = useWorkspace()

  const tasks = [
    { 
      id: '1', 
      title: 'Analyze Q3 Market Trends', 
      agent: 'Researcher', 
      priority: 'high' as const,
      steps: [
        { id: 's1', text: 'Scrape top 10 competitor blogs', status: 'completed' as const },
        { id: 's2', text: 'Synthesize key themes', status: 'working' as const },
        { id: 's3', text: 'Generate report document', status: 'pending' as const },
      ]
    },
    { 
      id: '2', 
      title: 'Update Website Landing Page', 
      agent: 'Developer',
      steps: [
        { id: 's4', text: 'Fix navigation z-index bug', status: 'blocked' as const }
      ]
    },
    { 
      id: '3', 
      title: 'Schedule Team Sync', 
      agent: 'Scheduler',
      steps: []
    }
  ]

  const allWidgets = [
    { id: 'calendar', component: CalendarWidget, label: 'Calendar' },
    { id: 'wellness', component: WellnessWidget, label: 'Wellness' },
    { id: 'notes', component: NotesWidget, label: 'Notes' },
    { id: 'calls', component: CallsWidget, label: 'Calls' },
  ]

  const toggleWidget = (id: string) => {
    setActiveWidgets(prev => 
      prev.includes(id) ? prev.filter(w => w !== id) : [...prev, id]
    )
  }

  // Focus/Zen Mode Logic
  const showWidgets = mode === 'standard'
  const isZen = mode === 'zen'

  return (
    <div className="space-y-8 pb-20 transition-all duration-500">
      {/* Metrics Row - Hide in Zen */}
      {!isZen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4"
        >
          <GlassCard className="p-4 flex items-center gap-4 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border-indigo-200/50">
             <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg">
               <Sun className="w-6 h-6 text-amber-500" />
             </div>
             <div>
               <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Morning Energy</div>
               <div className="text-lg font-black text-slate-800">Peak Flow</div>
             </div>
          </GlassCard>

          <GlassCard className="p-4 flex items-center gap-4">
             <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg">
               <Activity className="w-6 h-6 text-emerald-500" />
             </div>
             <div>
               <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Consistency</div>
               <div className="text-lg font-black text-emerald-600">Top 1%</div>
               <div className="w-24 h-1.5 bg-emerald-100 rounded-full mt-1">
                 <div className="h-full w-[80%] bg-emerald-500 rounded-full animate-pulse" />
               </div>
             </div>
          </GlassCard>

          <GlassCard className="hidden md:flex p-4 items-center gap-4">
             <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg">
               <Battery className="w-6 h-6 text-blue-500" />
             </div>
             <div>
               <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Agent Load</div>
               <div className="text-lg font-black text-slate-800">Low</div>
             </div>
          </GlassCard>
        </motion.div>
      )}

      {isZen && (
        <div className="text-center py-10">
           <h2 className="text-4xl font-black text-slate-800/50 uppercase tracking-widest animate-pulse">Zen Mode</h2>
           <p className="text-slate-400 font-medium mt-2">One task at a time.</p>
        </div>
      )}

      {/* Main Content Grid */}
      <div className={cn(
        "grid gap-8 items-start transition-all duration-500",
        showWidgets ? "lg:grid-cols-3" : "grid-cols-1 max-w-3xl mx-auto"
      )}>
        
        {/* Core Task Feed */}
        <div className={cn("space-y-6", showWidgets ? "lg:col-span-2" : "col-span-1")}>
          <div className="flex items-center justify-between">
            <h2 className={cn(
              "text-2xl font-bold flex items-center gap-2 transition-colors",
              mode === 'focus' ? "text-indigo-200" : "text-slate-800"
            )}>
              <Sparkles className="w-6 h-6 text-indigo-500" />
              Focus Feed
            </h2>
            <div className="text-xs font-medium text-slate-500 bg-white/50 px-3 py-1 rounded-full border border-white/60">
              AI Prioritized
            </div>
          </div>
          
          <div className="space-y-3">
             {tasks.slice(0, isZen ? 1 : undefined).map(task => (
               <TaskItem key={task.id} task={task} />
             ))}
          </div>
        </div>

        {/* Widgets Column */}
        <AnimatePresence>
          {showWidgets && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-6"
            >
               <div className="flex items-center justify-between">
                 <h2 className="text-lg font-bold text-slate-600 uppercase tracking-widest flex items-center gap-2">
                   Widgets
                 </h2>
                 <button 
                   onClick={() => setIsEditing(!isEditing)}
                   className={cn(
                     "p-1.5 rounded-lg transition-colors",
                     isEditing ? "bg-indigo-100 text-indigo-600" : "hover:bg-white/50 text-slate-400"
                   )}
                 >
                   <Layout className="w-4 h-4" />
                 </button>
               </div>

               {/* Widget Selection Mode */}
               <AnimatePresence>
                 {isEditing && (
                   <motion.div 
                     initial={{ opacity: 0, height: 0 }}
                     animate={{ opacity: 1, height: 'auto' }}
                     exit={{ opacity: 0, height: 0 }}
                     className="grid grid-cols-2 gap-2 mb-4"
                   >
                     {allWidgets.map(w => (
                       <button
                         key={w.id}
                         onClick={() => toggleWidget(w.id)}
                         className={cn(
                           "text-xs font-bold py-2 px-3 rounded-xl border transition-all",
                           activeWidgets.includes(w.id) 
                             ? "bg-indigo-600 text-white border-indigo-600 shadow-md" 
                             : "bg-white text-slate-500 border-white hover:border-indigo-200"
                         )}
                       >
                         {w.label}
                       </button>
                     ))}
                   </motion.div>
                 )}
               </AnimatePresence>
               
               {/* Active Widgets Stack */}
               <div className="grid gap-6">
                 <AnimatePresence mode="popLayout">
                   {activeWidgets.map(id => {
                     const widget = allWidgets.find(w => w.id === id)
                     if (!widget) return null
                     const WidgetComponent = widget.component
                     
                     return (
                       <motion.div
                         key={id}
                         layout
                         initial={{ opacity: 0, scale: 0.9 }}
                         animate={{ opacity: 1, scale: 1 }}
                         exit={{ opacity: 0, scale: 0.9 }}
                       >
                         <GlassCard className="p-5 h-[280px]">
                           <WidgetComponent />
                         </GlassCard>
                       </motion.div>
                     )
                   })}
                 </AnimatePresence>
                 
                 {activeWidgets.length === 0 && (
                   <div className="p-8 text-center text-slate-400 border-2 border-dashed border-slate-200 rounded-3xl">
                     No active widgets
                   </div>
                 )}
               </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  )
}
