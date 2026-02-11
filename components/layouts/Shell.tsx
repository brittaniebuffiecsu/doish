'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Menu, X, Sparkles, LayoutGrid, Calendar, 
  Settings, User, Plus, Search, Zap, 
  Command as CommandIcon 
} from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import CommandMenu from '@/components/CommandMenu'
import { useWorkspace } from '@/context/WorkspaceSystem'

interface ShellProps {
  children: React.ReactNode
}

export default function Shell({ children }: ShellProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [showCmdk, setShowCmdk] = useState(false)
  const pathname = usePathname()
  const { mode, setMode, theme } = useWorkspace()

  const navItems = [
    { name: 'Dashboard', icon: LayoutGrid, href: '/' },
    { name: 'Calendar', icon: Calendar, href: '/calendar' },
    { name: 'Settings', icon: Settings, href: '/settings' },
  ]

  // Listen for Cmd+K at the Shell level too (redundancy/initial trigger)
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setShowCmdk(prev => !prev)
      }
    }
    document.addEventListener('keydown', down)
    return () => document.removeEventListener('keydown', down)
  }, [])

  return (
    <div className={cn("min-h-screen relative overflow-hidden flex transition-colors duration-700", theme.bg)}>
      <CommandMenu isOpen={showCmdk} onClose={() => setShowCmdk(false)} />

      {/* Dynamic Background */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-50">
        <div className={cn("absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full blur-[120px] animate-pulse-glass transition-colors duration-1000", mode === 'focus' ? 'bg-violet-900/40' : 'bg-purple-400/20')} />
        <div className={cn("absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full blur-[120px] animate-pulse-glass delay-1000 transition-colors duration-1000", mode === 'focus' ? 'bg-indigo-900/40' : 'bg-indigo-400/20')} />
      </div>

      {/* Mobile Menu Toggle */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 right-4 z-40 p-2 bg-white/50 backdrop-blur-xl rounded-xl border border-white/40 shadow-lg"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ x: isOpen ? 0 : -320 }}
        className={cn(
          "fixed lg:static inset-y-0 left-0 z-40 w-80",
          "bg-white/40 backdrop-blur-2xl border-r border-white/50 shadow-2xl lg:shadow-none",
          "lg:translate-x-0 transition-transform duration-300 ease-spring"
        )}
      >
        <div className="h-full flex flex-col p-6">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
              Doish
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 bg-indigo-100 text-indigo-600 rounded-full border border-indigo-200 uppercase tracking-wider">
              Beta
            </span>
          </div>

          {/* Quick Add */}
          <button 
             onClick={() => setShowCmdk(true)}
             className="w-full py-3 px-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:scale-[1.02] text-white rounded-2xl shadow-lg shadow-indigo-500/30 flex items-center justify-center gap-2 font-bold transition-all active:scale-95 mb-8"
          >
            <Plus className="w-5 h-5" />
            <span>New Task...</span>
          </button>

          {/* User Profile Snippet */}
          <div className="mb-8 p-4 bg-white/40 rounded-2xl border border-white/60 flex items-center gap-3 hover:bg-white/60 transition-colors cursor-pointer group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-sky-400 to-blue-500 flex items-center justify-center text-white font-bold text-sm shadow-md">
              BB
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-bold text-sm text-slate-800 truncate">Brittanie B.</div>
              <div className="text-xs text-slate-500 flex items-center gap-1">
                <Zap className="w-3 h-3 text-amber-500 fill-amber-500" />
                <span>Level 12 • 7d Streak</span>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link 
                  key={item.name} 
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm group relative overflow-hidden",
                    isActive 
                      ? "bg-white/60 text-indigo-600 shadow-sm border border-indigo-100" 
                      : "text-slate-600 hover:bg-white/40 hover:text-slate-900"
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-y-0 left-0 w-1 bg-indigo-500 rounded-r-full"
                    />
                  )}
                  <item.icon className={cn("w-5 h-5", isActive ? "text-indigo-500" : "text-slate-400 group-hover:text-slate-600")} />
                  {item.name}
                </Link>
              )
            })}
          </nav>

          {/* Workspace Mode Switcher */}
          <div className="mt-6 mb-4">
             <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 px-2">
               Workspace Mode
             </div>
             <div className="grid grid-cols-3 gap-1 bg-white/40 p-1 rounded-xl border border-white/60">
               {(['standard', 'focus', 'zen'] as const).map((m) => (
                 <button
                   key={m}
                   onClick={() => setMode(m)}
                   className={cn(
                     "text-[10px] font-bold py-1.5 rounded-lg capitalize transition-all",
                     mode === m 
                       ? "bg-white text-indigo-600 shadow-sm" 
                       : "text-slate-500 hover:text-slate-700"
                   )}
                 >
                   {m}
                 </button>
               ))}
             </div>
          </div>

          {/* Bottom Actions */}
          <div className="pt-6 border-t border-white/40 mt-6">
            <button 
              onClick={() => setShowCmdk(true)}
              className="flex items-center gap-3 px-4 py-2 w-full text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors group"
            >
              <div className="min-w-[20px]">
                <Search className="w-4 h-4 group-hover:scale-110 transition-transform" />
              </div>
              <span className="flex-1 text-left">Search</span>
              <div className="flex items-center gap-1 px-1.5 py-0.5 rounded border border-slate-200 bg-slate-50 text-[10px] font-mono text-slate-400">
                <CommandIcon className="w-3 h-3" /> K
              </div>
            </button>
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 relative overflow-y-auto h-screen scrollbar-hide">
        <div className="max-w-[1600px] mx-auto p-4 md:p-8 lg:p-10">
          {children}
        </div>
      </main>
    </div>
  )
}
