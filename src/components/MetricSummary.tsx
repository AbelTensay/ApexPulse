import React from 'react'
import type { SessionComparisonResult } from '@/domain/types'
import { formatDelta, formatLapTime } from '@/domain/formatters'
import { Timer, Zap, Flag, ShieldCheck } from 'lucide-react'

interface MetricSummaryProps {
  comparison: SessionComparisonResult
  totalLaps: number
}

export const MetricSummary: React.FC<MetricSummaryProps> = ({ comparison, totalLaps }) => {
  const { driverA, driverB, avgCleanDeltaMs, fastestLapA, fastestLapB, cleanLapsCount } = comparison

  const paceAdvantage =
    avgCleanDeltaMs !== null
      ? avgCleanDeltaMs > 0
        ? `${driverA.code} faster by ${formatDelta(avgCleanDeltaMs)}/lap`
        : avgCleanDeltaMs < 0
        ? `${driverB.code} faster by ${formatDelta(Math.abs(avgCleanDeltaMs))}/lap`
        : 'Equal race pace'
      : 'Insufficient clean laps'

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 my-4">
      {/* Pace Delta Card */}
      <div className="bg-zinc-900/90 border border-zinc-800 p-4 rounded-xl flex flex-col justify-between">
        <div className="flex items-center justify-between text-zinc-400 mb-2">
          <span className="text-xs uppercase font-semibold tracking-wider">Avg Clean Delta</span>
          <Zap className="w-4 h-4 text-amber-400" />
        </div>
        <div>
          <div className="text-xl font-bold font-mono text-zinc-100">
            {formatDelta(avgCleanDeltaMs)}
          </div>
          <div className="text-xs text-zinc-400 mt-1">{paceAdvantage}</div>
        </div>
      </div>

      {/* Driver A Fastest Lap */}
      <div className="bg-zinc-900/90 border border-zinc-800 p-4 rounded-xl flex flex-col justify-between">
        <div className="flex items-center justify-between text-zinc-400 mb-2">
          <span className="text-xs uppercase font-semibold tracking-wider">{driverA.code} Fastest Lap</span>
          <Timer className="w-4 h-4" style={{ color: driverA.teamColor }} />
        </div>
        <div>
          <div className="text-xl font-bold font-mono text-zinc-100">
            {formatLapTime(fastestLapA?.durationMs)}
          </div>
          <div className="text-xs text-zinc-400 mt-1">
            {fastestLapA ? `Lap ${fastestLapA.lapNumber}` : 'No valid lap'}
          </div>
        </div>
      </div>

      {/* Driver B Fastest Lap */}
      <div className="bg-zinc-900/90 border border-zinc-800 p-4 rounded-xl flex flex-col justify-between">
        <div className="flex items-center justify-between text-zinc-400 mb-2">
          <span className="text-xs uppercase font-semibold tracking-wider">{driverB.code} Fastest Lap</span>
          <Timer className="w-4 h-4" style={{ color: driverB.teamColor }} />
        </div>
        <div>
          <div className="text-xl font-bold font-mono text-zinc-100">
            {formatLapTime(fastestLapB?.durationMs)}
          </div>
          <div className="text-xs text-zinc-400 mt-1">
            {fastestLapB ? `Lap ${fastestLapB.lapNumber}` : 'No valid lap'}
          </div>
        </div>
      </div>

      {/* Clean Laps Analyzed */}
      <div className="bg-zinc-900/90 border border-zinc-800 p-4 rounded-xl flex flex-col justify-between">
        <div className="flex items-center justify-between text-zinc-400 mb-2">
          <span className="text-xs uppercase font-semibold tracking-wider">Clean Pace Sample</span>
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
        </div>
        <div>
          <div className="text-xl font-bold font-mono text-zinc-100">
            {cleanLapsCount} / {totalLaps} <span className="text-xs text-zinc-400 font-sans">laps</span>
          </div>
          <div className="text-xs text-zinc-400 mt-1 flex items-center gap-1">
            <Flag className="w-3 h-3 text-zinc-500" /> In/Out laps & SC excluded
          </div>
        </div>
      </div>
    </div>
  )
}
