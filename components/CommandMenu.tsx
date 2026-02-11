'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Search, Calculator, Calendar, 
  Settings, User, Plus, Command, X 
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface CommandMenuProps {
  isOpen: boolean
  onClose: () => void
}

export default function CommandMenu({ isOpen, onClose }: CommandMenuProps) {
  const [query, setQuery] = useState('')

  // Handle Cmd+K
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        if (isOpen) onClose()
        else {
           // We need a way to open it from outside, typically via context or prop lifting.
           // For this implementation, we rely on the parent (Shell) to handle the open state.
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }
    document.addEventListener('keydown', down)
    return () => document.removeEventListener('keydown', down)
  }, [isOpen, onClose])

  const actions = [
    { id: 'new-task', label: 'Create New Task', icon: Plus, shortcut: 'C' },
    { id: 'search', label: 'Search Tasks...', icon: Search, shortcut: 'S' },
    { id: 'calendar', label: 'Open Calendar', icon: Calendar, shortcut: 'O' },
    { id: 'settings', label: 'Settings', icon: Settings, shortcut: ',' },
    { id: 'profile', label: 'Profile', icon: User, shortcut: 'P' },
  ]

  const filteredActions = actions.filter(action => 
    action.label.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 transition-colors"
          />
          
          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-[20vh] px-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              className="w-full max-w-xl bg-white/80 backdrop-blur-2xl rounded-2xl shadow-2xl border border-white/50 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Search Input */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-200/50">
                <Search className="w-5 h-5 text-slate-400" />
                <input 
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Type a command or search..."
                  className="flex-1 bg-transparent border-none outline-none text-slate-800 placeholder:text-slate-400 text-lg font-medium"
                />
                <button 
                  onClick={onClose}
                  className="p-1 hover:bg-slate-200/50 rounded-lg text-slate-400"
                >
                  <span className="text-xs font-bold px-1.5 py-0.5 bg-slate-100 rounded border border-slate-200">ESC</span>
                </button>
              </div>

              {/* Suggestions */}
              <div className="max-h-[300px] overflow-y-auto p-2 scrollbar-hide">
                {filteredActions.length > 0 ? (
                  <div className="space-y-1">
                    <div className="text-xs font-bold text-slate-400 px-2 py-1 uppercase tracking-wider">Suggested</div>
                    {filteredActions.map((action, i) => (
                      <button
                        key={action.id}
                        className={cn(
                          "w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left transition-all group",
                          i === 0 ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/20" : "hover:bg-indigo-50 text-slate-700"
                        )}
                      >
                         <div className={cn(
                           "p-2 rounded-lg",
                           i === 0 ? "bg-white/20" : "bg-white border border-slate-200 group-hover:border-indigo-200"
                         )}>
                           <action.icon className={cn("w-4 h-4", i === 0 ? "text-white" : "text-slate-500 group-hover:text-indigo-600")} />
                         </div>
                         <div className="flex-1 font-medium">{action.label}</div>
                         <div className={cn(
                           "text-xs font-mono px-1.5 py-0.5 rounded border opacity-50",
                           i === 0 ? "border-white/40 bg-white/10" : "border-slate-200 bg-slate-100"
                         )}>
                           ⌘{action.shortcut}
                         </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="py-8 text-center text-slate-400">
                    No commands found.
                  </div>
                )}
              </div>
              
              {/* Footer */}
              <div className="px-4 py-2 bg-slate-50/50 border-t border-slate-200/50 flex items-center justify-between text-xs text-slate-400 font-medium">
                 <div>
                   <span className="text-indigo-500">Doish AI</span> is ready to help.
                 </div>
                 <div className="flex gap-3">
                   <span>↑↓ Navigate</span>
                   <span>↵ Select</span>
                 </div>
              </div>

            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
