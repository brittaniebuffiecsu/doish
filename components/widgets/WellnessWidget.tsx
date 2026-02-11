'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Wind, Heart, Brain, X } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function WellnessWidget() {
  const [activeMode, setActiveMode] = useState<'breath' | 'mood' | null>(null)
  
  return (
    <div className="relative h-full overflow-hidden">
      <AnimatePresence mode="wait">
        {!activeMode ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="p-3 bg-sky-50 rounded-2xl flex items-center gap-4 cursor-pointer hover:bg-sky-100 transition-colors" onClick={() => setActiveMode('breath')}>
                 <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                   <Wind className="w-5 h-5 text-sky-500" />
                 </div>
                 <div>
                   <div className="font-bold text-slate-700 text-sm">Breathe</div>
                   <div className="text-xs text-slate-500">2 min reset</div>
                 </div>
              </div>

              <div className="p-3 bg-rose-50 rounded-2xl flex items-center gap-4 cursor-pointer hover:bg-rose-100 transition-colors" onClick={() => setActiveMode('mood')}>
                 <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                   <Heart className="w-5 h-5 text-rose-500" />
                 </div>
                 <div>
                   <div className="font-bold text-slate-700 text-sm">Mood Lift</div>
                   <div className="text-xs text-slate-500">Quick boost</div>
                 </div>
              </div>
            </div>

            <div className="mt-4 p-3 bg-indigo-50/50 rounded-2xl border border-indigo-100 text-center">
              <div className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-1">Current State</div>
              <div className="text-sm font-medium text-indigo-700">Focus is high 🔥</div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="h-full flex flex-col items-center justify-center text-center relative"
          >
             <button 
               onClick={() => setActiveMode(null)}
               className="absolute top-0 right-0 p-2 hover:bg-slate-100 rounded-full"
             >
               <X className="w-4 h-4 text-slate-400" />
             </button>

             {activeMode === 'breath' && (
               <div className="space-y-4">
                 <motion.div 
                   animate={{ scale: [1, 1.2, 1] }}
                   transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                   className="w-24 h-24 bg-gradient-to-tr from-sky-400 to-blue-500 rounded-full mx-auto shadow-xl shadow-sky-200 flex items-center justify-center"
                 >
                   <Wind className="w-10 h-10 text-white" />
                 </motion.div>
                 <div>
                   <h3 className="font-bold text-slate-800">Inhale...</h3>
                   <p className="text-xs text-slate-500">Focus on the circle</p>
                 </div>
               </div>
             )}

             {activeMode === 'mood' && (
               <div className="space-y-2">
                 <div className="text-4xl animate-bounce">
                   🐶
                 </div>
                 <h3 className="font-bold text-slate-800">You got this!</h3>
                 <p className="text-xs text-slate-500">Keep up the streak.</p>
               </div>
             )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
