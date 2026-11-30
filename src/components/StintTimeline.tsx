import React from 'react'
import type { DriverInfo, StintSummary } from '@/domain/types'
import { formatLapTime, getCompoundColor } from '@/domain/formatters'
import { TrendingUp, GitCommit } from 'lucide-react'

interface StintTimelineProps {
  driverA: DriverInfo
  driverB: DriverInfo
  stintsA: StintSummary[]
  stintsB: StintSummary[]
  totalLaps: number
  onSelectStint?: (stint: StintSummary, driver: DriverInfo) => void
}

export const StintTimeline: React.FC<StintTimelineProps> = ({
  driverA,
  driverB,
  stintsA,
  stintsB,
  totalLaps,
  onSelectStint,
}) => {
  const renderStintBar = (stints: StintSummary[], driver: DriverInfo) => {
    return (
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold flex items-center gap-1.5" style={{ color: driver.teamColor }}>
            <span className="w-2.5 h-2.5 rounded-sm inline-block" style={{ backgroundColor: driver.teamColor }} />
            {driver.name} ({driver.code})
          </span>
          <span className="text-slate-400 font-mono text-[11px]">
            {stints.length} Stints {onSelectStint ? '• Click a stint to filter' : ''}
          </span>
        </div>

        {/* Proportional Stint Track */}
        <div className="w-full h-8 bg-slate-950/80 rounded-lg p-1 border border-sky-500/20 flex gap-1 relative overflow-hidden">
          {stints.map((stint) => {
            const widthPct = (stint.totalLaps / totalLaps) * 100
            const compoundColor = getCompoundColor(stint.compound)

            return (
              <button
                type="button"
                key={stint.stintNumber}
                onClick={() => onSelectStint?.(stint, driver)}
                style={{
                  width: `${widthPct}%`,
                  borderColor: compoundColor,
                }}
                className="h-full rounded relative group flex items-center justify-center border-l-2 bg-slate-800/80 hover:bg-sky-500/20 transition-colors cursor-pointer focus:outline-none focus:ring-1 focus:ring-sky-400"
                title={`Click to filter: ${driver.code} Stint ${stint.stintNumber} (${stint.compound}, L${stint.startLap}–L${stint.endLap})`}
                aria-label={`Filter to ${driver.code} Stint ${stint.stintNumber} ${stint.compound} laps ${stint.startLap} to ${stint.endLap}`}
              >
                <span className="text-[10px] font-bold tracking-tight text-slate-200 uppercase truncate px-1">
                  {stint.compound[0]} <span className="font-mono text-[9px] text-slate-400">({stint.totalLaps}L)</span>
                </span>
              </button>
            )
          })}
        </div>
      </div>
    )
  }

  const renderStintCards = (stints: StintSummary[], driver: DriverInfo) => {
    return (
      <div className="space-y-2">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: driver.teamColor }} />
          {driver.code} Stint Pace & Tyre Degradation
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
          {stints.map((stint) => {
            const compoundColor = getCompoundColor(stint.compound)
            const deg = stint.degradationSlopeMsPerLap

            return (
              <div
                key={stint.stintNumber}
                className="bg-zinc-950/80 border border-zinc-800/80 rounded-lg p-3 hover:border-zinc-700 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: compoundColor }}
                    />
                    <span className="text-xs font-bold text-zinc-200">
                      Stint {stint.stintNumber} ({stint.compound})
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-400 bg-zinc-800 px-1.5 py-0.5 rounded">
                    L{stint.startLap}–L{stint.endLap} ({stint.totalLaps} laps)
                  </span>
                </div>

                <div className="space-y-1 text-xs">
                  <div className="flex justify-between text-zinc-400">
                    <span>Avg Clean Pace:</span>
                    <span className="font-mono font-bold text-zinc-200">
                      {formatLapTime(stint.avgCleanPaceMs)}
                    </span>
                  </div>

                  <div className="flex justify-between text-zinc-400">
                    <span>Best Stint Lap:</span>
                    <span className="font-mono text-zinc-300">
                      {formatLapTime(stint.fastestLapMs)}
                    </span>
                  </div>

                  <div
                    className="flex justify-between items-center text-zinc-400 pt-1 border-t border-zinc-800/60 mt-1"
                    title="Estimated via Ordinary Least Squares (OLS) linear regression on clean green-flag laps; does not separate fuel-burn effect."
                  >
                    <span className="flex items-center gap-1">
                      <TrendingUp className="w-3 h-3 text-zinc-500" />
                      Est. Deg (OLS):
                    </span>
                    <span
                      className={`font-mono font-bold ${
                        deg === null
                          ? 'text-zinc-500'
                          : deg > 0
                          ? 'text-rose-400'
                          : 'text-emerald-400'
                      }`}
                    >
                      {deg !== null ? `${deg > 0 ? '+' : ''}${deg} ms/lap` : '—'}
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <div className="glass-panel rounded-2xl p-6 shadow-2xl space-y-6">
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 pb-3">
        <div>
          <h3 className="text-sm font-bold text-zinc-100 uppercase tracking-wider flex items-center gap-2">
            <GitCommit className="w-4 h-4 text-amber-500" />
            Tyre Strategy Timeline & Stint Degradation
          </h3>
          <p className="text-[11px] text-zinc-400 mt-0.5">
            Pirelli compound stints and linear regression degradation rate (ms lost per lap as rubber wears).
          </p>
        </div>
        <span className="text-xs text-zinc-400 font-mono bg-zinc-800/80 px-2.5 py-1 rounded-lg border border-white/5">
          Race Distance: {totalLaps} Laps
        </span>
      </div>

      {/* Proportional Strategy Bars */}
      <div className="space-y-4">
        {renderStintBar(stintsA, driverA)}
        {renderStintBar(stintsB, driverB)}
      </div>

      {/* Stint Degradation Cards Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
        {renderStintCards(stintsA, driverA)}
        {renderStintCards(stintsB, driverB)}
      </div>
    </div>
  )
}
