import { useState, useMemo, useEffect } from 'react'
import type { DriverInfo, SessionData } from '@/domain/types'
import { compareDriversLaps } from '@/domain/comparisonEngine'
import { defaultSessionRepository } from '@/services/sessionRepository'
import { DriverSelector } from '@/components/DriverSelector'
import { MetricSummary } from '@/components/MetricSummary'
import { StintTimeline } from '@/components/StintTimeline'
import { SectorAnalysis } from '@/components/SectorAnalysis'
import { LapChart } from '@/components/LapChart'
import { CumulativeDeltaChart } from '@/components/CumulativeDeltaChart'
import { LapTable } from '@/components/LapTable'
import { Activity, Database, CheckCircle2 } from 'lucide-react'

export function App() {
  const [sessionData, setSessionData] = useState<SessionData | null>(null)
  const [driverA, setDriverA] = useState<DriverInfo | null>(null)
  const [driverB, setDriverB] = useState<DriverInfo | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadData() {
      try {
        const data = await defaultSessionRepository.getSession('9472')
        setSessionData(data)
        const [d1, d2] = data.metadata.drivers
        if (d1 && d2) {
          setDriverA(d1)
          setDriverB(d2)
        }
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  const comparison = useMemo(() => {
    if (!sessionData || !driverA || !driverB) return null

    const lapsA = sessionData.laps[driverA.code] ?? []
    const lapsB = sessionData.laps[driverB.code] ?? []

    return compareDriversLaps(
      driverA,
      driverB,
      lapsA,
      lapsB,
      sessionData.metadata.totalLaps,
    )
  }, [sessionData, driverA, driverB])

  const handleSwapDrivers = () => {
    if (driverA && driverB) {
      setDriverA(driverB)
      setDriverB(driverA)
    }
  }

  if (loading || !sessionData || !driverA || !driverB || !comparison) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center text-zinc-400">
        <div className="flex items-center gap-3">
          <Activity className="w-5 h-5 animate-pulse text-red-500" />
          <span>Loading telemetry workspace...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans">
      {/* Top Navigation Bar */}
      <header className="border-b border-zinc-800 bg-zinc-900/60 backdrop-blur sticky top-0 z-30 px-4 lg:px-8 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-red-600 flex items-center justify-center font-black italic tracking-tighter text-white shadow-lg shadow-red-600/30">
              AP
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold tracking-tight text-white">ApexPulse</h1>
                <span className="px-2 py-0.5 text-[10px] font-bold uppercase rounded bg-zinc-800 text-zinc-400 border border-zinc-700">
                  Telemetry Lab
                </span>
              </div>
              <p className="text-xs text-zinc-400">
                Formula 1 Post-Session Race Analysis Workspace
              </p>
            </div>
          </div>

          {/* Session Indicator Badge */}
          <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-lg text-xs">
            <Database className="w-3.5 h-3.5 text-zinc-400" />
            <span className="text-zinc-300 font-semibold">{sessionData.metadata.sessionName}</span>
            <span className="text-zinc-600">•</span>
            <span className="text-zinc-400">{sessionData.metadata.circuitName}</span>
            <span className="inline-flex items-center gap-1 text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-1.5 py-0.5 rounded text-[10px] font-medium ml-2">
              <CheckCircle2 className="w-3 h-3" /> Completed
            </span>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 lg:p-8 space-y-6">
        {/* Driver Selection Matrix */}
        <section aria-label="Driver Selection">
          <DriverSelector
            drivers={sessionData.metadata.drivers}
            driverA={driverA}
            driverB={driverB}
            onSelectDriverA={setDriverA}
            onSelectDriverB={setDriverB}
            onSwapDrivers={handleSwapDrivers}
          />
        </section>

        {/* High-Level Analytical Summaries */}
        <section aria-label="Analytical Metrics">
          <MetricSummary
            comparison={comparison}
            totalLaps={sessionData.metadata.totalLaps}
          />
        </section>

        {/* Tyre Strategy & Degradation Timeline (Phase 2) */}
        <section aria-label="Tyre Strategy and Degradation">
          <StintTimeline
            driverA={driverA}
            driverB={driverB}
            stintsA={comparison.stintsA}
            stintsB={comparison.stintsB}
            totalLaps={sessionData.metadata.totalLaps}
          />
        </section>

        {/* Sector Analytics & Theoretical Best Lap (Phase 3) */}
        <section aria-label="Sector Analytics and Theoretical Best Lap">
          <SectorAnalysis
            summary={comparison.sectorSummary}
            driverA={driverA}
            driverB={driverB}
          />
        </section>

        {/* Interactive Progression Charts */}
        <div className="grid grid-cols-1 gap-6">
          <section aria-label="Lap Progression Chart">
            <LapChart
              rows={comparison.rows}
              driverA={driverA}
              driverB={driverB}
            />
          </section>

          <section aria-label="Cumulative Gap Evolution Chart">
            <CumulativeDeltaChart
              rows={comparison.rows}
              driverA={driverA}
              driverB={driverB}
            />
          </section>
        </div>

        {/* Tabular Lap-by-Lap Data */}
        <section aria-label="Lap-by-Lap Data Breakdown">
          <LapTable
            rows={comparison.rows}
            driverA={driverA}
            driverB={driverB}
          />
        </section>
      </main>

      {/* Footer & Provenance Disclaimer */}
      <footer className="border-t border-zinc-800 bg-zinc-950 py-6 px-4 text-center text-xs text-zinc-500">
        <div className="max-w-7xl mx-auto space-y-1">
          <p>
            Data Provenance: {sessionData.metadata.sourceAttribution}. Built strictly for post-session engineering analysis.
          </p>
          <p className="text-[11px] text-zinc-600">
            Formula 1 and F1 are registered trademarks of Formula One Licensing B.V. Not associated with or endorsed by Formula One companies.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
