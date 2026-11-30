import React from 'react'
import type { DriverInfo, SectorComparisonSummary } from '@/domain/types'
import { formatLapTime, formatSectorTime, formatDelta } from '@/domain/formatters'
import { Award, Compass, Zap, Gauge } from 'lucide-react'

interface SectorAnalysisProps {
  summary: SectorComparisonSummary
  driverA: DriverInfo
  driverB: DriverInfo
}

export const SectorAnalysis: React.FC<SectorAnalysisProps> = ({
  summary,
  driverA,
  driverB,
}) => {
  const {
    driverA: profileA,
    driverB: profileB,
    overallBestS1,
    overallBestS2,
    overallBestS3,
    overallTheoreticalBestMs,
    avgSectorDeltasMs,
  } = summary

  const renderTheoreticalCard = (
    profile: typeof profileA,
    driver: DriverInfo,
  ) => {
    const { actualFastestLapMs, theoreticalBestLapMs, potentialDeltaMs } = profile.bests

    return (
      <div className="bg-zinc-950/80 border border-zinc-800 rounded-xl p-4 flex-1">
        <div className="flex items-center justify-between mb-3 border-b border-zinc-800/80 pb-2">
          <div className="flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: driver.teamColor }}
            />
            <span className="text-sm font-bold text-zinc-100">{driver.name}</span>
          </div>
          <span className="text-xs font-mono font-semibold text-zinc-400">#{driver.number}</span>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs">
          <div>
            <span className="text-zinc-500 block mb-0.5">Actual Fastest Lap</span>
            <span className="font-mono font-bold text-base text-zinc-100">
              {formatLapTime(actualFastestLapMs)}
            </span>
          </div>
          <div>
            <span className="text-zinc-500 block mb-0.5">Theoretical Best</span>
            <span className="font-mono font-bold text-base text-purple-400">
              {formatLapTime(theoreticalBestLapMs)}
            </span>
          </div>
        </div>

        <div className="mt-3 pt-2.5 border-t border-zinc-800/60 flex items-center justify-between text-xs text-zinc-400">
          <span>Potential Unlocked Pace:</span>
          <span className="font-mono font-semibold text-amber-400">
            {potentialDeltaMs !== null ? `-${(potentialDeltaMs / 1000).toFixed(3)}s` : '—'}
          </span>
        </div>
      </div>
    )
  }

  const sectorsConfig = [
    {
      id: 'S1',
      title: 'Sector 1 (Power & Heavy Braking)',
      timeA: profileA.bests.bestS1Ms,
      lapA: profileA.bests.bestS1Lap,
      timeB: profileB.bests.bestS1Ms,
      lapB: profileB.bests.bestS1Lap,
      overallBest: overallBestS1,
      delta: avgSectorDeltasMs.s1,
      desc: 'Straight-line efficiency into Turns 1, 2, 3',
    },
    {
      id: 'S2',
      title: 'Sector 2 (Technical Downforce)',
      timeA: profileA.bests.bestS2Ms,
      lapA: profileA.bests.bestS2Lap,
      timeB: profileB.bests.bestS2Ms,
      lapB: profileB.bests.bestS2Lap,
      overallBest: overallBestS2,
      delta: avgSectorDeltasMs.s2,
      desc: 'Twisty midfield with Turn 10 lock-up zone',
    },
    {
      id: 'S3',
      title: 'Sector 3 (High-Speed Sweepers)',
      timeA: profileA.bests.bestS3Ms,
      lapA: profileA.bests.bestS3Lap,
      timeB: profileB.bests.bestS3Ms,
      lapB: profileB.bests.bestS3Lap,
      overallBest: overallBestS3,
      delta: avgSectorDeltasMs.s3,
      desc: 'High-speed Turn 12 exit & main straight blast',
    },
  ]

  return (
    <div className="glass-panel rounded-2xl p-6 shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 pb-3">
        <div>
          <h3 className="text-sm font-bold text-zinc-100 uppercase tracking-wider flex items-center gap-2">
            <Compass className="w-4 h-4 text-purple-400" />
            Sector Breakdown & Theoretical Ultimate Pace
          </h3>
          <p className="text-[11px] text-zinc-400 mt-0.5">
            Personal best sectors, purple session benchmarks, and hypothetical perfect lap times.
          </p>
        </div>

        {overallTheoreticalBestMs && (
          <div className="flex items-center gap-2 bg-purple-950/60 border border-purple-800/60 px-3 py-1 rounded-lg text-xs">
            <Award className="w-3.5 h-3.5 text-purple-300" />
            <span className="text-purple-300 font-medium">Session Ultimate Lap:</span>
            <span className="font-mono font-bold text-purple-200">
              {formatLapTime(overallTheoreticalBestMs)}
            </span>
          </div>
        )}
      </div>

      {/* Theoretical Best Lap Side-by-Side */}
      <div className="flex flex-col sm:flex-row gap-4">
        {renderTheoreticalCard(profileA, driverA)}
        {renderTheoreticalCard(profileB, driverB)}
      </div>

      {/* 3 Sectors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {sectorsConfig.map((s) => {
          const isPurpleA = s.overallBest?.driverCode === driverA.code
          const isPurpleB = s.overallBest?.driverCode === driverB.code

          const deltaVal = s.delta
          const sectorAdvantage =
            deltaVal !== null
              ? deltaVal > 0
                ? `${driverA.code} +${formatDelta(deltaVal)} avg`
                : deltaVal < 0
                ? `${driverB.code} +${formatDelta(Math.abs(deltaVal))} avg`
                : 'Equal avg'
              : '—'

          return (
            <div
              key={s.id}
              className="bg-zinc-950/80 border border-zinc-800 rounded-xl p-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold uppercase tracking-wide text-zinc-200 flex items-center gap-1.5">
                    <Gauge className="w-3.5 h-3.5 text-zinc-400" /> {s.id}
                  </span>
                  <span className="text-[10px] text-zinc-500 font-mono">
                    {sectorAdvantage}
                  </span>
                </div>
                <p className="text-[11px] text-zinc-400 mb-3">{s.desc}</p>

                {/* Driver A Sector */}
                <div className="flex items-center justify-between text-xs py-1.5 border-t border-zinc-800/80">
                  <span className="font-semibold flex items-center gap-1.5" style={{ color: driverA.teamColor }}>
                    ■ {driverA.code}
                  </span>
                  <div className="flex items-center gap-1.5 font-mono">
                    <span className="text-zinc-200 font-bold">{formatSectorTime(s.timeA)}</span>
                    <span className="text-[10px] text-zinc-500">(L{s.lapA})</span>
                    {isPurpleA && (
                      <span className="text-[9px] font-bold px-1 py-0.2 rounded bg-purple-900/80 text-purple-200 border border-purple-700">
                        PURPLE
                      </span>
                    )}
                  </div>
                </div>

                {/* Driver B Sector */}
                <div className="flex items-center justify-between text-xs py-1.5 border-t border-zinc-800/40">
                  <span className="font-semibold flex items-center gap-1.5" style={{ color: driverB.teamColor }}>
                    ■ {driverB.code}
                  </span>
                  <div className="flex items-center gap-1.5 font-mono">
                    <span className="text-zinc-200 font-bold">{formatSectorTime(s.timeB)}</span>
                    <span className="text-[10px] text-zinc-500">(L{s.lapB})</span>
                    {isPurpleB && (
                      <span className="text-[9px] font-bold px-1 py-0.2 rounded bg-purple-900/80 text-purple-200 border border-purple-700">
                        PURPLE
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="pt-2 mt-2 border-t border-zinc-800/60 text-[10px] text-zinc-500 flex items-center gap-1">
                <Zap className="w-3 h-3 text-amber-500" />
                Session Best: <strong className="text-purple-300 font-mono">{formatSectorTime(s.overallBest?.ms)}</strong> ({s.overallBest?.driverCode} L{s.overallBest?.lap})
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
