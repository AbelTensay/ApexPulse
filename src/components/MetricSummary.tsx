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
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-4">
      {/* Pace Delta Card */}
      <div className="glass-panel p-5 rounded-2xl flex flex-col justify-between hover:border-white/20 transition-all shadow-xl group">
        <div className="flex items-center justify-between text-zinc-400 mb-2">
          <span className="text-xs uppercase font-bold tracking-wider text-zinc-300">
            Avg Clean Pace Delta
          </span>
          <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
            <Zap className="w-4 h-4 text-amber-400" />
          </div>
        </div>
        <div>
          <div className="text-2xl font-black font-mono tracking-tight text-white">
            {formatDelta(avgCleanDeltaMs)}
          </div>
          <div className="text-xs text-zinc-300 font-medium mt-1">{paceAdvantage}</div>
          <p className="text-[10px] text-zinc-500 mt-1">Excludes pit and safety car laps</p>
        </div>
      </div>

      {/* Driver A Fastest Lap */}
      <div className="glass-panel p-5 rounded-2xl flex flex-col justify-between hover:border-white/20 transition-all shadow-xl group">
        <div className="flex items-center justify-between text-zinc-400 mb-2">
          <span className="text-xs uppercase font-bold tracking-wider text-zinc-300">
            {driverA.code} Fastest Lap
          </span>
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: `${driverA.teamColor}20`, border: `1px solid ${driverA.teamColor}40` }}
          >
            <Timer className="w-4 h-4" style={{ color: driverA.teamColor }} />
          </div>
        </div>
        <div>
          <div className="text-2xl font-black font-mono tracking-tight text-white">
            {formatLapTime(fastestLapA?.durationMs)}
          </div>
          <div className="text-xs text-zinc-300 font-medium mt-1">
            {fastestLapA ? `Set on Lap ${fastestLapA.lapNumber}` : 'No valid lap'}
          </div>
          <p className="text-[10px] text-zinc-500 mt-1">{driverA.name} ({driverA.team})</p>
        </div>
      </div>

      {/* Driver B Fastest Lap */}
      <div className="glass-panel p-5 rounded-2xl flex flex-col justify-between hover:border-white/20 transition-all shadow-xl group">
        <div className="flex items-center justify-between text-zinc-400 mb-2">
          <span className="text-xs uppercase font-bold tracking-wider text-zinc-300">
            {driverB.code} Fastest Lap
          </span>
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: `${driverB.teamColor}20`, border: `1px solid ${driverB.teamColor}40` }}
          >
            <Timer className="w-4 h-4" style={{ color: driverB.teamColor }} />
          </div>
        </div>
        <div>
          <div className="text-2xl font-black font-mono tracking-tight text-white">
            {formatLapTime(fastestLapB?.durationMs)}
          </div>
          <div className="text-xs text-zinc-300 font-medium mt-1">
            {fastestLapB ? `Set on Lap ${fastestLapB.lapNumber}` : 'No valid lap'}
          </div>
          <p className="text-[10px] text-zinc-500 mt-1">{driverB.name} ({driverB.team})</p>
        </div>
      </div>

      {/* Clean Laps Analyzed */}
      <div className="glass-panel p-5 rounded-2xl flex flex-col justify-between hover:border-white/20 transition-all shadow-xl group">
        <div className="flex items-center justify-between text-zinc-400 mb-2">
          <span className="text-xs uppercase font-bold tracking-wider text-zinc-300">
            Clean Pace Sample
          </span>
          <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </div>
        </div>
        <div>
          <div className="text-2xl font-black font-mono tracking-tight text-white">
            {cleanLapsCount} / {totalLaps} <span className="text-xs text-zinc-400 font-sans font-normal">laps</span>
          </div>
          <div className="text-xs text-zinc-300 font-medium mt-1 flex items-center gap-1">
            <Flag className="w-3 h-3 text-zinc-400" />
            {Math.round((cleanLapsCount / totalLaps) * 100)}% of race under green flag
          </div>
          <p className="text-[10px] text-zinc-500 mt-1">Verified accurate pace baseline</p>
        </div>
      </div>
    </div>
  )
}
