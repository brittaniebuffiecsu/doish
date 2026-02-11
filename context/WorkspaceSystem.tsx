'use client'
import { createContext, useContext, useState, ReactNode } from 'react'

export type WorkspaceMode = 'standard' | 'focus' | 'zen'

interface WorkspaceState {
  mode: WorkspaceMode
  setMode: (mode: WorkspaceMode) => void
  theme: {
    primary: string
    bg: string
  }
}

const WorkspaceContext = createContext<WorkspaceState | undefined>(undefined)

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<WorkspaceMode>('standard')

  // Dynamic Theme Generation based on Mode
  const getTheme = (m: WorkspaceMode) => {
    switch (m) {
      case 'focus':
        return { primary: 'violet-600', bg: 'bg-slate-900 duration-1000' }
      case 'zen':
        return { primary: 'emerald-600', bg: 'bg-stone-50 duration-1000' }
      default:
        return { primary: 'indigo-600', bg: 'bg-slate-50 duration-500' }
    }
  }

  return (
    <WorkspaceContext.Provider value={{ mode, setMode, theme: getTheme(mode) }}>
      {children}
    </WorkspaceContext.Provider>
  )
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext)
  if (!context) throw new Error('useWorkspace must be used within a WorkspaceProvider')
  return context
}
