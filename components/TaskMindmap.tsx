import { motion } from 'framer-motion'
import { Plus, Brain } from 'lucide-react'
import GlassCard from './ui/glass-card'

export default function TaskMindmap({ tasks }: { tasks: any[] }) {
  const demoTasks = [
    { title: 'Jackson AI opps', agent: 'Researcher' },
    { title: 'NameSilo domains', agent: 'Writer' },
    { title: 'Replit MVP', agent: 'Developer' }
  ]

  return (
    <GlassCard className="overflow-hidden">
      <div className="flex items-center gap-3 mb-6 p-4 bg-gradient-to-r from-indigo-500/20 rounded-2xl">
        <Brain className="w-8 h-8" />
        <h3 className="text-xl font-bold text-white drop-shadow">AI Mindmap</h3>
      </div>
      <div className="space-y-3 max-h-72 overflow-auto">
        {demoTasks.map((t, i) => (
          <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.1 }}
            className="flex items-start gap-3 p-3 hover:bg-white/20 rounded-xl cursor-pointer group">
            <div className="w-2 h-2 mt-2 bg-indigo-400 rounded-full animate-pulse flex-shrink-0" />
            <div className="flex-1">
              <h4 className="font-semibold">{t.title}</h4>
              <p className="text-xs opacity-75">@{t.agent}</p>
            </div>
          </motion.div>
        ))}
        <motion.button whileHover={{ scale: 1.02 }} className="flex items-center gap-2 text-indigo-600 ml-6 mt-2">
          <Plus className="w-4 h-4" /> Add branch
        </motion.button>
      </div>
    </GlassCard>
  )
}
