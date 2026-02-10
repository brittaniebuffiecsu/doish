import './globals.css'
import { Inter } from 'next/font/google'
import GlassCard from '@/components/ui/glass-card'

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "Doish - AI Does Your To-Do List",
  description: "Multi-agent AI that completes your tasks automatically",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
          {children}
        </main>
      </body>
    </html>
  )
}
