import { useState, useMemo, useEffect, useCallback } from 'react'
import type { DriverInfo, SessionData, SessionFilterState, StintSummary } from '@/domain/types'
import { compareDriversLaps } from '@/domain/comparisonEngine'
import {
  computeFilteredSummary,
  filterComparisonRows,
  validateFilters,
} from '@/domain/filterEngine'
import { defaultSessionRepository } from '@/services/sessionRepository'
import { DriverSelector } from '@/components/DriverSelector'
import { DriverStatsCard } from '@/components/DriverStatsCard'
import { FilterBar } from '@/components/FilterBar'
import { MetricSummary } from '@/components/MetricSummary'
import { StintTimeline } from '@/components/StintTimeline'
import { SectorAnalysis } from '@/components/SectorAnalysis'
import { LapChart } from '@/components/LapChart'
import { CumulativeDeltaChart } from '@/components/CumulativeDeltaChart'
import { LapTable } from '@/components/LapTable'
import { F1BeginnerGuide } from '@/components/F1BeginnerGuide'
import { SessionSwitcher } from '@/components/SessionSwitcher'
import { Activity, AlertTriangle, CheckCircle2, RefreshCw } from 'lucide-react'

export function App() {
  const sessions = useMemo(() => defaultSessionRepository.listAvailableSessions(), [])
  const [activeSessionKey, setActiveSessionKey] = useState<string>('9472')
  const [sessionData, setSessionData] = useState<SessionData | null>(null)
  const [driverA, setDriverA] = useState<DriverInfo | null>(null)
  const [driverB, setDriverB] = useState<DriverInfo | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filters, setFilters] = useState<SessionFilterState>({
    fromLap: 1,
    toLap: 57,
    compound: 'ALL',
    onlyCleanLaps: false,
    activeStintLabel: null,
  })

  const fetchAndApplySession = useCallback(async (sessionKey: string) => {
    try {
      const data = await defaultSessionRepository.getSession(sessionKey)
      setSessionData(data)
      setFilters({
        fromLap: 1,
        toLap: data.metadata.totalLaps,
        compound: 'ALL',
        onlyCleanLaps: false,
        activeStintLabel: null,
      })
      const [d1, d2] = data.metadata.drivers
      if (d1 && d2) {
        setDriverA(d1)
        setDriverB(d2)
      }
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load session telemetry.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let cancelled = false
    defaultSessionRepository
      .getSession(activeSessionKey)
      .then((data) => {
        if (cancelled) return
        setSessionData(data)
        setFilters({
          fromLap: 1,
          toLap: data.metadata.totalLaps,
          compound: 'ALL',
          onlyCleanLaps: false,
          activeStintLabel: null,
        })
        const [d1, d2] = data.metadata.drivers
        if (d1 && d2) {
          setDriverA(d1)
          setDriverB(d2)
        }
        setError(null)
      })
      .catch((err) => {
        if (cancelled) return
        setError(err instanceof Error ? err.message : 'Failed to load session telemetry.')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [activeSessionKey])

  const handleSelectSession = (key: string) => {
    setLoading(true)
    setError(null)
    setActiveSessionKey(key)
  }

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

  const filterValidation = useMemo(() => {
    if (!sessionData) return { isValid: true, errorMessage: null }
    return validateFilters(filters, sessionData.metadata.totalLaps)
  }, [filters, sessionData])

  const filteredRows = useMemo(() => {
    if (!comparison || !filterValidation.isValid) return []
    return filterComparisonRows(comparison.rows, filters)
  }, [comparison, filterValidation.isValid, filters])

  const synchronizedComparison = useMemo(() => {
    if (!comparison) return null
    const summary = computeFilteredSummary(filteredRows)
    return {
      ...comparison,
      rows: filteredRows,
      cleanLapsCount: summary.cleanLapsCount,
      avgCleanDeltaMs: summary.avgCleanDeltaMs,
      fastestLapA: summary.fastestLapA,
      fastestLapB: summary.fastestLapB,
    }
  }, [comparison, filteredRows])

  const handleResetFilters = () => {
    if (!sessionData) return
    setFilters({
      fromLap: 1,
      toLap: sessionData.metadata.totalLaps,
      compound: 'ALL',
      onlyCleanLaps: false,
      activeStintLabel: null,
    })
  }

  const handleSelectStint = (stint: StintSummary, driver: DriverInfo) => {
    setFilters((prev) => ({
      ...prev,
      fromLap: stint.startLap,
      toLap: stint.endLap,
      compound: 'ALL',
      activeStintLabel: `${driver.code} Stint ${stint.stintNumber} (${stint.compound}, L${stint.startLap}–L${stint.endLap})`,
    }))
  }

  const handleSwapDrivers = () => {
    if (driverA && driverB) {
      setDriverA(driverB)
      setDriverB(driverA)
    }
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#060e22] flex items-center justify-center p-4 text-slate-200">
        <div className="glass-panel rounded-2xl p-6 max-w-md w-full text-center space-y-4 border border-rose-500/30">
          <AlertTriangle className="w-8 h-8 text-rose-400 mx-auto" />
          <h2 className="text-base font-bold text-white">Unable to Load Session</h2>
          <p className="text-xs text-slate-400">{error}</p>
          <button
            type="button"
            onClick={() => {
              setLoading(true)
              setError(null)
              fetchAndApplySession(activeSessionKey)
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-white text-xs font-bold transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Retry
          </button>
        </div>
      </div>
    )
  }

  if (loading || !sessionData || !driverA || !driverB || !comparison || !synchronizedComparison) {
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
                  Telemetry Lab • 2023–2026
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
              onSelectSession={handleSelectSession}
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

        {/* Synchronized Session Filters */}
        <section aria-label="Session Filters">
          <FilterBar
            filters={filters}
            totalLaps={sessionData.metadata.totalLaps}
            filteredCount={filteredRows.length}
            validation={filterValidation}
            onUpdateFilters={setFilters}
            onResetFilters={handleResetFilters}
          />
        </section>

        {/* Driver Season Stats */}
        <section aria-label="Driver Season Stats">
          <DriverStatsCard
            driverA={driverA}
            driverB={driverB}
          />
        </section>

        {/* High-Level Analytical Summaries (Synced to Filters) */}
        <section aria-label="Analytical Metrics">
          <MetricSummary
            comparison={synchronizedComparison}
            totalLaps={filteredRows.length || sessionData.metadata.totalLaps}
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
            onSelectStint={handleSelectStint}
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

        {/* Interactive Progression Charts (Synced to Filters) */}
        <div className="grid grid-cols-1 gap-6">
          <section aria-label="Lap Progression Chart">
            <LapChart
              rows={filteredRows}
              driverA={driverA}
              driverB={driverB}
            />
          </section>

          <section aria-label="Cumulative Gap Evolution Chart">
            <CumulativeDeltaChart
              rows={filteredRows}
              driverA={driverA}
              driverB={driverB}
            />
          </section>
        </div>

        {/* Tabular Lap-by-Lap Data (Synced to Filters + Empty State) */}
        <section aria-label="Lap-by-Lap Data Breakdown">
          <LapTable
            rows={filteredRows}
            driverA={driverA}
            driverB={driverB}
            hideLocalFilter={true}
            onResetFilters={handleResetFilters}
          />
        </section>
      </main>

      {/* Footer & Provenance Disclaimer */}
      <footer className="border-t border-sky-500/20 bg-slate-950/70 backdrop-blur-md py-6 px-4 text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto space-y-1.5">
          <p>
            Data Provenance: {sessionData.metadata.sourceAttribution}
            {sessionData.metadata.retrievedAt ? ` • Retrieved ${sessionData.metadata.retrievedAt}` : ''}.
          </p>
          {sessionData.metadata.dataQualityNote && (
            <p className="text-[11px] text-sky-300/80">
              {sessionData.metadata.dataQualityNote}
            </p>
          )}
          <p className="text-[11px] text-slate-500">
            Formula 1 and F1 are registered trademarks of Formula One Licensing B.V. Not associated with or endorsed by Formula One companies.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
