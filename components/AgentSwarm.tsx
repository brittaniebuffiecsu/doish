'use client'
import { useState, useEffect } from 'react'
import { MessageCircle, Bot } from 'lucide-react'

export default function AgentSwarm() {
  const [messages, setMessages] = useState([
    { role: 'TaskExec', text: 'Breaking down startup plan...', time: '10:37' },
    { role: 'Psych', text: 'Morning focus optimal', time: '10:38' },
    { role: 'Innovator', text: 'Added Jackson vehicle agent', time: '10:39' }
  ])

  useEffect(() => {
    const int = setInterval(() => {
      setMessages(p => [...p.slice(-3), {
        role: ['Writer', 'Scheduler'][Math.random() > 0.5 ? 0 : 1],
        text: 'Processing...',
        time: new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'})
      }])
    }, 4000)
    return () => clearInterval(int)
  }, [])

  return (
    <div>
      <div className="flex items-center gap-3 mb-4">
        <MessageCircle className="w-6 h-6" />
        <h3 className="font-bold text-lg">Live Agent Team</h3>
      </div>
      <div className="space-y-2 max-h-32 overflow-y-auto">
        {messages.slice(-4).map((m, i) => (
          <div key={i} className="flex items-start gap-3 p-2 hover:bg-white/20 rounded-xl">
            <div className="w-8 h-8 bg-gradient-to-r from-indigo-400 to-blue-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="font-medium text-sm">{m.role}</div>
              <div className="text-sm">{m.text}</div>
              <div className="text-xs opacity-60">{m.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
