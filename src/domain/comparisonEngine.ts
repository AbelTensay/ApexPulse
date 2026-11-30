import type {
  ComparisonLapRow,
  DriverInfo,
  LapNumber,
  Milliseconds,
  RawLap,
  SessionComparisonResult,
} from './types'
import { formatDelta, formatLapTime } from './formatters'
import { extractDriverStints } from './stintEngine'
import { calculateDriverSectorProfile, compareSectorProfiles } from './sectorEngine'

export function compareDriversLaps(
  driverA: DriverInfo,
  driverB: DriverInfo,
  lapsA: RawLap[],
  lapsB: RawLap[],
  totalLaps: number,
): SessionComparisonResult {
  // Map laps by lapNumber for O(1) retrieval
  const mapA = new Map<LapNumber, RawLap>()
  for (const lap of lapsA) {
    mapA.set(lap.lapNumber, lap)
  }

  const mapB = new Map<LapNumber, RawLap>()
  for (const lap of lapsB) {
    mapB.set(lap.lapNumber, lap)
  }

  const rows: ComparisonLapRow[] = []
  let cumulativeDelta: Milliseconds = 0
  let cleanLapsCount = 0
  let cleanDeltaSum: Milliseconds = 0

  let fastestLapA: { lapNumber: LapNumber; durationMs: Milliseconds } | null = null
  let fastestLapB: { lapNumber: LapNumber; durationMs: Milliseconds } | null = null

  // Process all session laps sequentially
  for (let lapNumber = 1; lapNumber <= totalLaps; lapNumber++) {
    const lapA = mapA.get(lapNumber) ?? null
    const lapB = mapB.get(lapNumber) ?? null

    const durA = lapA?.lapDurationMs ?? null
    const durB = lapB?.lapDurationMs ?? null

    // Track fastest lap for Driver A
    if (durA !== null && durA > 0 && !lapA?.isPitInLap && !lapA?.isPitOutLap) {
      if (!fastestLapA || durA < fastestLapA.durationMs) {
        fastestLapA = { lapNumber, durationMs: durA }
      }
    }

    // Track fastest lap for Driver B
    if (durB !== null && durB > 0 && !lapB?.isPitInLap && !lapB?.isPitOutLap) {
      if (!fastestLapB || durB < fastestLapB.durationMs) {
        fastestLapB = { lapNumber, durationMs: durB }
      }
    }

    let deltaMs: Milliseconds | null = null
    let fasterDriver: 'A' | 'B' | 'TIED' | null = null
    let isClean = false

    if (durA !== null && durB !== null && durA > 0 && durB > 0) {
      deltaMs = durB - durA // positive = B took more time (A faster)

      if (deltaMs > 0) {
        fasterDriver = 'A'
      } else if (deltaMs < 0) {
        fasterDriver = 'B'
      } else {
        fasterDriver = 'TIED'
      }

      // Check clean pace criteria
      const isAOutlier =
        lapA?.isPitInLap || lapA?.isPitOutLap || lapA?.flagStatus === 'SC' || lapA?.flagStatus === 'VSC'
      const isBOutlier =
        lapB?.isPitInLap || lapB?.isPitOutLap || lapB?.flagStatus === 'SC' || lapB?.flagStatus === 'VSC'

      isClean = !isAOutlier && !isBOutlier

      if (isClean) {
        cleanLapsCount++
        cleanDeltaSum += deltaMs
      }

      cumulativeDelta += deltaMs
    }

    rows.push({
      lapNumber,
      driverALap: lapA,
      driverBLap: lapB,
      driverADurationMs: durA,
      driverBDurationMs: durB,
      formattedTimeA: formatLapTime(durA),
      formattedTimeB: formatLapTime(durB),
      deltaMs,
      formattedDelta: formatDelta(deltaMs),
      fasterDriver,
      isCleanComparison: isClean,
      cumulativeDeltaMs: deltaMs !== null ? cumulativeDelta : null,
    })
  }

  const avgCleanDeltaMs = cleanLapsCount > 0 ? Math.round(cleanDeltaSum / cleanLapsCount) : null

  const stintsA = extractDriverStints(driverA.code, lapsA)
  const stintsB = extractDriverStints(driverB.code, lapsB)

  const profileA = calculateDriverSectorProfile(
    driverA.code,
    lapsA,
    fastestLapA?.durationMs ?? null,
  )
  const profileB = calculateDriverSectorProfile(
    driverB.code,
    lapsB,
    fastestLapB?.durationMs ?? null,
  )
  const sectorSummary = compareSectorProfiles(profileA, profileB)

  return {
    driverA,
    driverB,
    rows,
    fastestLapA,
    fastestLapB,
    cleanLapsCount,
    avgCleanDeltaMs,
    stintsA,
    stintsB,
    sectorSummary,
  }
}
