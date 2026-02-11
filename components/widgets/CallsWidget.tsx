'use client'
import { Phone, Video, MoreVertical } from 'lucide-react'

export default function CallsWidget() {
  const calls = [
    { id: 1, name: 'Sarah J.', time: '2:00 PM', type: 'video' },
    { id: 2, name: 'Market Team', time: '4:30 PM', type: 'phone' },
  ]

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-slate-700">Calls</h3>
        <span className="text-xs font-bold bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full">2</span>
      </div>

      <div className="space-y-3">
        {calls.map(call => (
          <div key={call.id} className="flex items-center gap-3 p-2 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer">
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold">
              {call.name.charAt(0)}
            </div>
            <div className="flex-1">
              <div className="font-bold text-sm text-slate-800">{call.name}</div>
              <div className="text-xs text-slate-500">{call.time}</div>
            </div>
            <div className="flex gap-1">
              <button className="p-2 hover:bg-emerald-100 hover:text-emerald-600 rounded-full transition-colors">
                {call.type === 'video' ? <Video className="w-4 h-4" /> : <Phone className="w-4 h-4" />}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
