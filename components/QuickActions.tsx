'use client'
import { useState } from 'react'
import { Sparkles, Mic, Send } from 'lucide-react'

export default function QuickActions({ onSlash }: { onSlash: (cmd: string) => void }) {
  const [input, setInput] = useState('')
  const [showTemplates, setShowTemplates] = useState(false)

  const templates = [
    { name: 'Jackson AI Startup', cmd: '/startup' },
    { name: 'Vehicle Check', cmd: '/car' },
    { name: 'Walmart Outreach', cmd: '/walmart' }
  ]

  return (
    <div className="glass-card p-4 relative group">
      <div className="flex items-center gap-3">
        <div className="flex-1 relative">
          <input value={input} onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && onSlash(input)}
            placeholder="/mindmap /startup /car"
            className="w-full bg-white/20 backdrop-blur-xl rounded-2xl px-5 py-3 border border-white/30 focus:border-indigo-400 pl-12"
          />
          <Sparkles className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-400 animate-pulse" />
        </div>
        {showTemplates && (
          <div className="absolute top-full left-0 mt-2 w-full bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl p-2 space-y-1">
            {templates.map(t => (
              <button key={t.name} onClick={() => { setInput(t.cmd); onSlash(t.cmd); setShowTemplates(false); }}
                className="w-full hover:bg-indigo-100 p-2 rounded-xl text-left text-sm transition-all">
                {t.name}
              </button>
            ))}
          </div>
        )}
        <button className="p-3 hover:scale-110"><Mic className="w-5 h-5" /></button>
        <button className="p-3 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl shadow-lg hover:shadow-xl">
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}
