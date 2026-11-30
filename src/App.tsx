import { useState, useMemo, useEffect } from 'react'
import type { DriverInfo, SessionData } from '@/domain/types'
import { compareDriversLaps } from '@/domain/comparisonEngine'
import { defaultSessionRepository } from '@/services/sessionRepository'
import { DriverSelector } from '@/components/DriverSelector'
import { DriverStatsCard } from '@/components/DriverStatsCard'
import { MetricSummary } from '@/components/MetricSummary'
import { StintTimeline } from '@/components/StintTimeline'
import { SectorAnalysis } from '@/components/SectorAnalysis'
import { LapChart } from '@/components/LapChart'
import { CumulativeDeltaChart } from '@/components/CumulativeDeltaChart'
import { LapTable } from '@/components/LapTable'
import { F1BeginnerGuide } from '@/components/F1BeginnerGuide'
import { SessionSwitcher } from '@/components/SessionSwitcher'
import { Activity, CheckCircle2 } from 'lucide-react'

export function App() {
  const sessions = useMemo(() => defaultSessionRepository.listAvailableSessions(), [])
  const [activeSessionKey, setActiveSessionKey] = useState<string>('9472')
  const [sessionData, setSessionData] = useState<SessionData | null>(null)
  const [driverA, setDriverA] = useState<DriverInfo | null>(null)
  const [driverB, setDriverB] = useState<DriverInfo | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadData() {
      setLoading(true)
      try {
        const data = await defaultSessionRepository.getSession(activeSessionKey)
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
  }, [activeSessionKey])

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
      <div className="min-h-screen bg-[#060e22] flex items-center justify-center text-sky-300">
        <div className="flex items-center gap-3 bg-slate-900/80 p-4 rounded-2xl border border-sky-500/20 backdrop-blur-xl shadow-2xl">
          <Activity className="w-5 h-5 animate-pulse text-sky-400" />
          <span className="font-semibold tracking-wide">Loading race telemetry workspace...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-transparent text-slate-100 flex flex-col font-sans selection:bg-sky-500 selection:text-white">
      {/* Top Glassmorphic Navigation Bar */}
      <header className="border-b border-sky-500/20 bg-slate-950/70 backdrop-blur-2xl sticky top-0 z-30 px-4 lg:px-8 py-3.5 shadow-2xl">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 via-blue-600 to-indigo-700 flex items-center justify-center font-black italic tracking-tighter text-white shadow-lg shadow-sky-500/25 border border-white/20">
              AP
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-black tracking-tight text-white flex items-center gap-2">
                  ApexPulse
                </h1>
                <span className="px-2 py-0.5 text-[10px] font-bold uppercase rounded-md bg-sky-500/10 text-sky-400 border border-sky-500/30">
                  Telemetry Lab • 2023–Present
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Formula 1 Post-Session Race Analysis Workspace
              </p>
            </div>
          </div>

          {/* Session Switcher & Status Badge */}
          <div className="flex flex-wrap items-center gap-3">
            <SessionSwitcher
              sessions={sessions}
              activeSessionKey={activeSessionKey}
              onSelectSession={setActiveSessionKey}
            />

            <div className="hidden sm:flex items-center gap-2 bg-slate-900/70 border border-sky-500/20 px-3 py-1.5 rounded-xl text-xs backdrop-blur-md">
              <span className="text-slate-300 font-medium">{sessionData.metadata.circuitName}</span>
              <span className="inline-flex items-center gap-1 text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded-md text-[10px] font-bold">
                <CheckCircle2 className="w-3 h-3" /> Completed
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 lg:p-8 space-y-6">
        {/* Beginner-Friendly F1 Field Guide */}
        <section aria-label="Formula 1 Guide">
          <F1BeginnerGuide />
        </section>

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

        {/* Driver Season Stats (2024 / 2025) */}
        <section aria-label="Driver Season Stats">
          <DriverStatsCard
            driverA={driverA}
            driverB={driverB}
          />
        </section>

        {/* High-Level Analytical Summaries */}
        <section aria-label="Analytical Metrics">
          <MetricSummary
            comparison={comparison}
            totalLaps={sessionData.metadata.totalLaps}
          />
        </section>

        {/* Tyre Strategy & Degradation Timeline */}
        <section aria-label="Tyre Strategy and Degradation">
          <StintTimeline
            driverA={driverA}
            driverB={driverB}
            stintsA={comparison.stintsA}
            stintsB={comparison.stintsB}
            totalLaps={sessionData.metadata.totalLaps}
          />
        </section>

        {/* Sector Analytics & Theoretical Best Lap */}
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
      <footer className="border-t border-sky-500/20 bg-slate-950/70 backdrop-blur-md py-6 px-4 text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto space-y-1.5">
          <p>
            Data Provenance: {sessionData.metadata.sourceAttribution}. Built strictly for post-session engineering analysis.
          </p>
          <p className="text-[11px] text-slate-500">
            Formula 1 and F1 are registered trademarks of Formula One Licensing B.V. Not associated with or endorsed by Formula One companies.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
