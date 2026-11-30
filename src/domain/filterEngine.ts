import type {
  ComparisonLapRow,
  FilterValidationResult,
  LapNumber,
  Milliseconds,
  SessionFilterState,
} from './types'

/**
 * Validates user-supplied filter parameters against session bounds.
 */
export function validateFilters(
  filters: SessionFilterState,
  totalLaps: number,
): FilterValidationResult {
  if (Number.isNaN(filters.fromLap) || Number.isNaN(filters.toLap)) {
    return {
      isValid: false,
      errorMessage: 'Lap range values must be valid numbers.',
    }
  }

  if (filters.fromLap < 1 || filters.toLap > totalLaps) {
    return {
      isValid: false,
      errorMessage: `Lap range must stay within 1 to ${totalLaps}.`,
    }
  }

  if (filters.fromLap > filters.toLap) {
    return {
      isValid: false,
      errorMessage: `Start lap (${filters.fromLap}) cannot be greater than end lap (${filters.toLap}).`,
    }
  }

  return { isValid: true, errorMessage: null }
}

/**
 * Applies lap range, tyre compound, and clean-pace filters consistently
 * across all comparison rows.
 */
export function filterComparisonRows(
  rows: ComparisonLapRow[],
  filters: SessionFilterState,
): ComparisonLapRow[] {
  return rows.filter((row) => {
    if (row.lapNumber < filters.fromLap || row.lapNumber > filters.toLap) {
      return false
    }

    if (filters.onlyCleanLaps && !row.isCleanComparison) {
      return false
    }

    if (filters.compound !== 'ALL') {
      const matchA = row.driverALap?.compound === filters.compound
      const matchB = row.driverBLap?.compound === filters.compound
      if (!matchA && !matchB) {
        return false
      }
    }

    return true
  })
}

export interface FilteredMetricsSummary {
  cleanLapsCount: number
  avgCleanDeltaMs: Milliseconds | null
  fastestLapA: { lapNumber: LapNumber; durationMs: Milliseconds } | null
  fastestLapB: { lapNumber: LapNumber; durationMs: Milliseconds } | null
}

/**
 * Recomputes summary metrics for the currently active filter slice
 * so MetricSummary stays synchronized with charts and table.
 */
export function computeFilteredSummary(rows: ComparisonLapRow[]): FilteredMetricsSummary {
  let cleanLapsCount = 0
  let cleanDeltaSum: Milliseconds = 0
  let fastestLapA: { lapNumber: LapNumber; durationMs: Milliseconds } | null = null
  let fastestLapB: { lapNumber: LapNumber; durationMs: Milliseconds } | null = null

  for (const row of rows) {
    if (row.isCleanComparison && row.deltaMs !== null) {
      cleanLapsCount++
      cleanDeltaSum += row.deltaMs
    }

    const durA = row.driverADurationMs
    if (
      durA !== null &&
      durA > 0 &&
      !row.driverALap?.isPitInLap &&
      !row.driverALap?.isPitOutLap
    ) {
      if (!fastestLapA || durA < fastestLapA.durationMs) {
        fastestLapA = { lapNumber: row.lapNumber, durationMs: durA }
      }
    }

    const durB = row.driverBDurationMs
    if (
      durB !== null &&
      durB > 0 &&
      !row.driverBLap?.isPitInLap &&
      !row.driverBLap?.isPitOutLap
    ) {
      if (!fastestLapB || durB < fastestLapB.durationMs) {
        fastestLapB = { lapNumber: row.lapNumber, durationMs: durB }
      }
    }
  }

  return {
    cleanLapsCount,
    avgCleanDeltaMs: cleanLapsCount > 0 ? Math.round(cleanDeltaSum / cleanLapsCount) : null,
    fastestLapA,
    fastestLapB,
  }
}
