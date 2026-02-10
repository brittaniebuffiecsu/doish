'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Award, LayoutList, Map, Mic, Send, Brain } from 'lucide-react'
import GlassCard from '@/components/ui/glass-card'
import QuickActions from '@/components/QuickActions'
import AgentSwarm from '@/components/AgentSwarm'
import TaskMindmap from '@/components/TaskMindmap'

export default function Doish() {
  const [view, setView] = useState('dashboard')
  const [streak, setStreak] = useState(7)
  const [level, setLevel] = useState(12)

  const handleSlashCommand = (cmd: string) => {
    if (cmd.startsWith('/')) {
      const action = cmd.slice(1)
      if (action === 'mindmap') setView('mindmap')
    }
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* HERO */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} 
          className="glass-card relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 animate-pulse-glass" />
          <div className="relative p-8">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-2xl">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                    Doish
                  </h1>
                  <p className="text-indigo-600 font-medium">Level {level} • {streak}d 🔥</p>
                </div>
              </div>
              <div className="flex bg-white/20 backdrop-blur-xl rounded-2xl p-2 gap-1 border border-white/30">
                {['dashboard', 'mindmap'].map((v) => (
                  <button key={v} onClick={() => setView(v)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                      view === v ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg' : 'hover:bg-white/30'
                    }`}>
                    {v === 'mindmap' && <Map className="w-4 h-4 inline ml-1" />}
                    {v}
                  </button>
                ))}
              </div>
            </div>
            <QuickActions onSlash={handleSlashCommand} />
          </div>
        </motion.div>

        {/* AGENTS LIVE */}
        <GlassCard className="max-h-64">
          <AgentSwarm />
        </GlassCard>

        {/* CONTENT */}
        <AnimatePresence mode="wait">
          {view === 'dashboard' && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
              className="grid lg:grid-cols-4 gap-6">
              <GlassCard className="lg:col-span-3">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <LayoutList className="w-8 h-8" /> Today (AI Prioritized)
                </h2>
                <TaskMindmap tasks={[]} />
              </GlassCard>
              <GlassCard className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-emerald-400 to-green-500 
                  rounded-2xl flex items-center justify-center shadow-2xl">
                  <Award className="w-10 h-10 text-white" />
                </div>
                <div className="text-3xl font-black text-emerald-600">{streak * 10} XP</div>
              </GlassCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
