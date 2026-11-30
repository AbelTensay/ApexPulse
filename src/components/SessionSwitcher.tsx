import React from 'react'
import type { SessionOption } from '@/services/sessionRepository'
import { Calendar, ChevronDown } from 'lucide-react'

interface SessionSwitcherProps {
  sessions: SessionOption[]
  activeSessionKey: string
  onSelectSession: (key: string) => void
}

export const SessionSwitcher: React.FC<SessionSwitcherProps> = ({
  sessions,
  activeSessionKey,
  onSelectSession,
}) => {
  return (
    <div className="relative inline-block text-left">
      <div className="flex items-center gap-2 bg-zinc-900/80 backdrop-blur-md border border-white/10 hover:border-white/20 transition-all rounded-xl px-3 py-1.5 shadow-lg group">
        <Calendar className="w-4 h-4 text-red-500 shrink-0" />
        <select
          value={activeSessionKey}
          onChange={(e) => onSelectSession(e.target.value)}
          className="bg-transparent text-zinc-100 text-xs font-semibold focus:outline-none cursor-pointer pr-4 appearance-none"
          aria-label="Select completed Grand Prix session"
        >
          {sessions.map((s) => (
            <option key={s.key} value={s.key} className="bg-zinc-900 text-zinc-200">
              {s.country} {s.name} ({s.totalLaps} Laps)
            </option>
          ))}
        </select>
        <ChevronDown className="w-3.5 h-3.5 text-zinc-400 group-hover:text-zinc-200 transition-colors pointer-events-none -ml-2" />
      </div>
    </div>
  )
}
