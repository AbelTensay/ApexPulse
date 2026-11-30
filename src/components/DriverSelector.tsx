import React from 'react'
import type { DriverInfo } from '@/domain/types'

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
    <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-zinc-900/90 border border-zinc-800 shadow-md">
      {/* Driver A Selector */}
      <div className="flex-1 min-w-[240px]">
        <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">
          Driver A <span className="text-zinc-500 font-normal">(Baseline)</span>
        </label>
        <div className="flex items-center gap-2">
          <span
            className="w-3 h-8 rounded-sm shrink-0"
            style={{ backgroundColor: driverA.teamColor }}
            aria-hidden="true"
          />
          <select
            value={driverA.code}
            onChange={(e) => {
              const selected = drivers.find((d) => d.code === e.target.value)
              if (selected) onSelectDriverA(selected)
            }}
            className="w-full bg-zinc-800 border border-zinc-700 text-zinc-100 rounded-lg px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
          >
            {drivers.map((d) => (
              <option key={d.code} value={d.code} disabled={d.code === driverB.code}>
                #{d.number} {d.name} ({d.code}) – {d.team}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Swap Button */}
      <div className="flex items-end self-center mt-4">
        <button
          type="button"
          onClick={onSwapDrivers}
          title="Swap baseline and comparison drivers"
          className="p-2.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-300 hover:text-white transition-colors cursor-pointer"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
            />
          </svg>
        </button>
      </div>

      {/* Driver B Selector */}
      <div className="flex-1 min-w-[240px]">
        <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">
          Driver B <span className="text-zinc-500 font-normal">(Comparison)</span>
        </label>
        <div className="flex items-center gap-2">
          <span
            className="w-3 h-8 rounded-sm shrink-0"
            style={{ backgroundColor: driverB.teamColor }}
            aria-hidden="true"
          />
          <select
            value={driverB.code}
            onChange={(e) => {
              const selected = drivers.find((d) => d.code === e.target.value)
              if (selected) onSelectDriverB(selected)
            }}
            className="w-full bg-zinc-800 border border-zinc-700 text-zinc-100 rounded-lg px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
          >
            {drivers.map((d) => (
              <option key={d.code} value={d.code} disabled={d.code === driverA.code}>
                #{d.number} {d.name} ({d.code}) – {d.team}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}
