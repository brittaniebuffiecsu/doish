'use client'

import { WorkspaceProvider } from '@/context/WorkspaceSystem'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <WorkspaceProvider>
      {children}
    </WorkspaceProvider>
  )
}
