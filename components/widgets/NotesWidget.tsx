'use client'
import { useState } from 'react'
import { Plus, MoreHorizontal } from 'lucide-react'

export default function NotesWidget() {
  const [notes, setNotes] = useState([
    { id: 1, text: 'Idea: AI that orders coffee', tag: 'Startup' },
    { id: 2, text: 'Call Mom at 5pm', tag: 'Personal' },
  ])

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-slate-700">Quick Notes</h3>
        <button className="p-1 hover:bg-slate-100 rounded-lg">
          <Plus className="w-4 h-4 text-slate-400" />
        </button>
      </div>

      <div className="space-y-2 flex-1 overflow-y-auto pr-2 scrollbar-hide">
        {notes.map(note => (
          <div key={note.id} className="group p-3 bg-yellow-50/50 hover:bg-yellow-50 rounded-xl border border-yellow-100/50 hover:border-yellow-200 transition-all cursor-pointer">
            <p className="text-sm text-slate-700 font-medium mb-1">{note.text}</p>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase text-yellow-600 bg-yellow-100 px-1.5 py-0.5 rounded-md">
                {note.tag}
              </span>
              <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                <MoreHorizontal className="w-3 h-3 text-slate-400" />
              </button>
            </div>
          </div>
        ))}
         <div className="p-3 border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center text-xs text-slate-400 font-medium cursor-pointer hover:border-indigo-300 hover:text-indigo-500 transition-colors">
           Type a thought...
         </div>
      </div>
    </div>
  )
}
