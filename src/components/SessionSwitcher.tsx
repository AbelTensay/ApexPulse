import React, { useState } from 'react'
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
  const [yearFilter, setYearFilter] = useState<'ALL' | 2024 | 2023>('ALL')

  const filteredSessions =
    yearFilter === 'ALL' ? sessions : sessions.filter((s) => s.year === yearFilter)

  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* Year Filter Buttons */}
      <div className="flex items-center gap-1 bg-slate-900/80 p-1 rounded-xl border border-sky-500/20 backdrop-blur-md">
        <button
          type="button"
          onClick={() => setYearFilter('ALL')}
          className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
            yearFilter === 'ALL'
              ? 'bg-sky-500 text-white shadow-md shadow-sky-500/30'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          All (46)
        </button>
        <button
          type="button"
          onClick={() => setYearFilter(2024)}
          className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
            yearFilter === 2024
              ? 'bg-sky-500 text-white shadow-md shadow-sky-500/30'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          2024
        </button>
        <button
          type="button"
          onClick={() => setYearFilter(2023)}
          className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
            yearFilter === 2023
              ? 'bg-sky-500 text-white shadow-md shadow-sky-500/30'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          2023
        </button>
      </div>

      {/* Race Selector Dropdown */}
      <div className="relative inline-block text-left">
        <div className="flex items-center gap-2 bg-slate-900/90 backdrop-blur-md border border-sky-500/30 hover:border-sky-400/50 transition-all rounded-xl px-3 py-1.5 shadow-lg group">
          <Calendar className="w-4 h-4 text-sky-400 shrink-0" />
          <select
            value={activeSessionKey}
            onChange={(e) => onSelectSession(e.target.value)}
            className="bg-transparent text-slate-100 text-xs font-semibold focus:outline-none cursor-pointer pr-4 appearance-none"
            aria-label="Select completed Grand Prix session"
          >
            {filteredSessions.map((s) => (
              <option key={s.sessionKey} value={s.sessionKey} className="bg-slate-900 text-slate-100">
                {s.flag} {s.year} {s.name} (R{s.round} • {s.totalLaps} Laps)
              </option>
            ))}
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-sky-400 group-hover:text-sky-300 transition-colors pointer-events-none -ml-2" />
        </div>
      </div>
    </div>
  )
}
