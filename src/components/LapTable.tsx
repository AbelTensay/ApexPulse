import React, { useState } from 'react'
import type { ComparisonLapRow, DriverInfo } from '@/domain/types'
import { getCompoundColor } from '@/domain/formatters'
import { Filter } from 'lucide-react'

interface LapTableProps {
  rows: ComparisonLapRow[]
  driverA: DriverInfo
  driverB: DriverInfo
  hideLocalFilter?: boolean
  onResetFilters?: () => void
}

export const LapTable: React.FC<LapTableProps> = ({
  rows,
  driverA,
  driverB,
  hideLocalFilter = false,
  onResetFilters,
}) => {
  const [onlyCleanLaps, setOnlyCleanLaps] = useState(false)

  const displayedRows =
    !hideLocalFilter && onlyCleanLaps ? rows.filter((r) => r.isCleanComparison) : rows

  return (
    <div className="glass-panel rounded-2xl overflow-hidden shadow-2xl mt-6">
      {/* Table Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-sky-500/20 bg-slate-950/50">
        <div>
          <h3 className="text-sm font-bold text-zinc-100 uppercase tracking-wider flex items-center gap-2">
            Lap-by-Lap Telemetry Breakdown
            <span className="text-xs font-normal text-slate-400">({displayedRows.length} laps shown)</span>
          </h3>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Side-by-side lap times, Pirelli tyre age (L = laps on set), and delta differential.
          </p>
        </div>

        {!hideLocalFilter && (
          <div className="flex items-center gap-2">
            <label className="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer select-none bg-slate-900/80 px-3 py-1.5 rounded-xl border border-sky-500/20 hover:border-sky-400/40 transition-colors">
              <Filter className="w-3.5 h-3.5 text-slate-400" />
              <span>Clean racing pace only</span>
              <input
                type="checkbox"
                checked={onlyCleanLaps}
                onChange={(e) => setOnlyCleanLaps(e.target.checked)}
                className="rounded bg-slate-800 border-sky-500/30 text-sky-500 focus:ring-0 cursor-pointer"
              />
            </label>
          </div>
        )}
      </div>

      {/* Empty State */}
      {displayedRows.length === 0 ? (
        <div className="p-10 text-center space-y-3">
          <p className="text-sm font-semibold text-slate-200">
            No laps match the current filter selection.
          </p>
          <p className="text-xs text-slate-400">
            Try widening the lap range, changing the tyre compound, or disabling the clean-pace filter.
          </p>
          {onResetFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 border border-sky-500/30 transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          )}
        </div>
      ) : (
      <div className="overflow-x-auto max-h-[460px] overflow-y-auto">
        <table className="w-full text-left text-xs font-sans">
          <thead className="bg-zinc-950 text-zinc-400 uppercase tracking-wider sticky top-0 z-10 border-b border-zinc-800">
            <tr>
              <th scope="col" className="px-3 py-3 font-semibold text-center w-14">Lap</th>
              <th scope="col" className="px-3 py-3 font-semibold">Tyre (A)</th>
              <th scope="col" className="px-3 py-3 font-semibold" style={{ color: driverA.teamColor }}>
                {driverA.code} Time
              </th>
              <th scope="col" className="px-3 py-3 font-semibold">Tyre (B)</th>
              <th scope="col" className="px-3 py-3 font-semibold" style={{ color: driverB.teamColor }}>
                {driverB.code} Time
              </th>
              <th scope="col" className="px-3 py-3 font-semibold text-center">Lap Delta (B - A)</th>
              <th scope="col" className="px-3 py-3 font-semibold text-right">Cumul. Gap</th>
              <th scope="col" className="px-3 py-3 font-semibold text-center">Lap Notes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/60 font-mono">
            {displayedRows.map((row) => {
              const lapA = row.driverALap
              const lapB = row.driverBLap

              const isFasterA = row.fasterDriver === 'A'
              const isFasterB = row.fasterDriver === 'B'

              return (
                <tr
                  key={row.lapNumber}
                  className={`hover:bg-zinc-800/40 transition-colors ${
                    !row.isCleanComparison ? 'opacity-65 bg-zinc-950/40' : ''
                  }`}
                >
                  {/* Lap Number */}
                  <td className="px-3 py-2.5 text-center font-bold text-zinc-300">
                    {row.lapNumber}
                  </td>

                  {/* Compound A */}
                  <td className="px-3 py-2.5 font-sans">
                    {lapA ? (
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-semibold bg-zinc-800 border border-zinc-700">
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: getCompoundColor(lapA.compound) }}
                        />
                        {lapA.compound[0]} L{lapA.tyreAgeLaps}
                      </span>
                    ) : (
                      '—'
                    )}
                  </td>

                  {/* Driver A Time */}
                  <td
                    className={`px-3 py-2.5 ${
                      isFasterA ? 'font-bold text-zinc-100' : 'text-zinc-400'
                    }`}
                  >
                    {row.formattedTimeA}
                  </td>

                  {/* Compound B */}
                  <td className="px-3 py-2.5 font-sans">
                    {lapB ? (
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-semibold bg-zinc-800 border border-zinc-700">
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: getCompoundColor(lapB.compound) }}
                        />
                        {lapB.compound[0]} L{lapB.tyreAgeLaps}
                      </span>
                    ) : (
                      '—'
                    )}
                  </td>

                  {/* Driver B Time */}
                  <td
                    className={`px-3 py-2.5 ${
                      isFasterB ? 'font-bold text-zinc-100' : 'text-zinc-400'
                    }`}
                  >
                    {row.formattedTimeB}
                  </td>

                  {/* Delta */}
                  <td className="px-3 py-2.5 text-center">
                    {row.deltaMs !== null ? (
                      <span
                        className={`inline-block px-2 py-0.5 rounded font-mono text-[11px] font-semibold ${
                          row.deltaMs > 0
                            ? 'bg-emerald-950/70 text-emerald-400 border border-emerald-800/50'
                            : row.deltaMs < 0
                            ? 'bg-rose-950/70 text-rose-400 border border-rose-800/50'
                            : 'bg-zinc-800 text-zinc-300'
                        }`}
                      >
                        {row.formattedDelta}
                      </span>
                    ) : (
                      <span className="text-zinc-500">—</span>
                    )}
                  </td>

                  {/* Cumulative Gap */}
                  <td className="px-3 py-2.5 text-right text-zinc-300">
                    {row.cumulativeDeltaMs !== null
                      ? `${(row.cumulativeDeltaMs / 1000).toFixed(2)}s`
                      : '—'}
                  </td>

                  {/* Lap Notes / Outlier flags */}
                  <td className="px-3 py-2.5 text-center font-sans">
                    {lapA?.isPitInLap || lapB?.isPitInLap ? (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-950/80 text-amber-300 border border-amber-800">
                        PIT IN {lapA?.isPitInLap ? driverA.code : ''}{' '}
                        {lapB?.isPitInLap ? driverB.code : ''}
                      </span>
                    ) : lapA?.isPitOutLap || lapB?.isPitOutLap ? (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-950/80 text-blue-300 border border-blue-800">
                        OUT LAP
                      </span>
                    ) : (
                      <span className="text-zinc-500 text-[11px]">Clean</span>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      )}
    </div>
  )
}
