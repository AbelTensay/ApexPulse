import React from 'react'
import type { DriverInfo } from '@/domain/types'
import { ArrowLeftRight, HelpCircle } from 'lucide-react'

interface DriverSelectorProps {
  drivers: DriverInfo[]
  driverA: DriverInfo
  driverB: DriverInfo
  onSelectDriverA: (driver: DriverInfo) => void
  onSelectDriverB: (driver: DriverInfo) => void
  onSwapDrivers: () => void
}

export const DriverSelector: React.FC<DriverSelectorProps> = ({
  drivers,
  driverA,
  driverB,
  onSelectDriverA,
  onSelectDriverB,
  onSwapDrivers,
}) => {
  return (
    <div className="rounded-2xl glass-panel p-5 shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Driver A Selector */}
        <div className="flex-1 min-w-[260px]">
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-zinc-300 flex items-center gap-1.5">
              Driver A <span className="text-zinc-500 font-normal">(Baseline Benchmark)</span>
            </label>
            <span className="text-[11px] text-zinc-500 hidden sm:inline">Reference Car</span>
          </div>

          <div className="flex items-center gap-2.5">
            <span
              className="w-3.5 h-9 rounded-md shrink-0 shadow-sm"
              style={{ backgroundColor: driverA.teamColor }}
              aria-hidden="true"
            />
            <select
              value={driverA.code}
              onChange={(e) => {
                const selected = drivers.find((d) => d.code === e.target.value)
                if (selected) onSelectDriverA(selected)
              }}
              className="w-full bg-zinc-950/70 border border-white/10 hover:border-white/20 text-zinc-100 rounded-xl px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-red-500/60 focus:border-transparent transition-all cursor-pointer backdrop-blur-md"
            >
              {drivers.map((d) => (
                <option key={d.code} value={d.code} disabled={d.code === driverB.code} className="bg-zinc-900 text-zinc-200">
                  #{d.number} {d.name} ({d.code}) – {d.team}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Swap Button */}
        <div className="flex items-end self-center mt-3 sm:mt-5">
          <button
            type="button"
            onClick={onSwapDrivers}
            title="Swap baseline and comparison drivers (Inverts delta gap)"
            className="p-3 rounded-xl bg-zinc-800/80 hover:bg-zinc-700/80 border border-white/10 text-zinc-300 hover:text-white transition-all cursor-pointer shadow-lg hover:scale-105 active:scale-95 group"
          >
            <ArrowLeftRight className="w-4 h-4 text-zinc-400 group-hover:text-red-400 transition-colors" />
          </button>
        </div>

        {/* Driver B Selector */}
        <div className="flex-1 min-w-[260px]">
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-zinc-300 flex items-center gap-1.5">
              Driver B <span className="text-zinc-500 font-normal">(Comparison Opponent)</span>
            </label>
            <span className="text-[11px] text-zinc-500 hidden sm:inline">Challenger</span>
          </div>

          <div className="flex items-center gap-2.5">
            <span
              className="w-3.5 h-9 rounded-md shrink-0 shadow-sm"
              style={{ backgroundColor: driverB.teamColor }}
              aria-hidden="true"
            />
            <select
              value={driverB.code}
              onChange={(e) => {
                const selected = drivers.find((d) => d.code === e.target.value)
                if (selected) onSelectDriverB(selected)
              }}
              className="w-full bg-zinc-950/70 border border-white/10 hover:border-white/20 text-zinc-100 rounded-xl px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-red-500/60 focus:border-transparent transition-all cursor-pointer backdrop-blur-md"
            >
              {drivers.map((d) => (
                <option key={d.code} value={d.code} disabled={d.code === driverA.code} className="bg-zinc-900 text-zinc-200">
                  #{d.number} {d.name} ({d.code}) – {d.team}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="mt-3 pt-2.5 border-t border-white/5 flex items-center gap-1.5 text-[11px] text-zinc-400">
        <HelpCircle className="w-3.5 h-3.5 text-zinc-500" />
        <span>
          <strong>How to read:</strong> When viewing lap times, deltas are shown from Driver B's perspective relative to Driver A.
        </span>
      </div>
    </div>
  )
}
