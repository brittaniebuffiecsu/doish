'use client'
import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function CalendarWidget() {
  const [currentDate] = useState(new Date())
  
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  // Simple mock calendar logic for visual MVP
  const dates = Array.from({ length: 35 }, (_, i) => {
    const d = i - 2 // Offset to start mid-week
    return d > 0 && d <= 31 ? d : null
  })

  return (
    <div className="h-full flex flex-col">
       <div className="flex items-center justify-between mb-4">
         <h3 className="font-bold text-slate-700">October 2026</h3>
         <div className="flex gap-1">
           <button className="p-1 hover:bg-slate-100 rounded-lg"><ChevronLeft className="w-4 h-4 text-slate-400" /></button>
           <button className="p-1 hover:bg-slate-100 rounded-lg"><ChevronRight className="w-4 h-4 text-slate-400" /></button>
         </div>
       </div>
       
       <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium text-slate-400 mb-2">
         {days.map(d => <div key={d}>{d}</div>)}
       </div>
       
       <div className="grid grid-cols-7 gap-1 flex-1">
         {dates.map((date, i) => (
           <div key={i} className={cn(
             "aspect-square flex items-center justify-center rounded-lg text-sm transition-all cursor-pointer",
             date === 12 
               ? "bg-indigo-600 text-white font-bold shadow-lg shadow-indigo-200 scale-110" 
               : "hover:bg-indigo-50 text-slate-600",
             !date && "pointer-events-none"
           )}>
             {date}
           </div>
         ))}
       </div>
    </div>
  )
}
