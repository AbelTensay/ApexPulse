import { describe, it, expect } from 'vitest'
import {
  computeFilteredSummary,
  filterComparisonRows,
  validateFilters,
} from '../filterEngine'
import type { ComparisonLapRow, SessionFilterState } from '../types'

describe('Filter Engine', () => {
  const sampleRows: ComparisonLapRow[] = [
    {
      lapNumber: 1,
      driverALap: {
        lapNumber: 1,
        driverCode: 'VER',
        lapDurationMs: 96000,
        sectors: { sector1Ms: 30000, sector2Ms: 41000, sector3Ms: 25000 },
        isPitInLap: false,
        isPitOutLap: false,
        compound: 'MEDIUM',
        tyreAgeLaps: 1,
        flagStatus: 'GREEN',
      },
      driverBLap: {
        lapNumber: 1,
        driverCode: 'LEC',
        lapDurationMs: 96400,
        sectors: { sector1Ms: 30100, sector2Ms: 41100, sector3Ms: 25200 },
        isPitInLap: false,
        isPitOutLap: false,
        compound: 'MEDIUM',
        tyreAgeLaps: 1,
        flagStatus: 'GREEN',
      },
      driverADurationMs: 96000,
      driverBDurationMs: 96400,
      formattedTimeA: '1:36.000',
      formattedTimeB: '1:36.400',
      deltaMs: 400,
      formattedDelta: '+0.400s',
      fasterDriver: 'A',
      isCleanComparison: true,
      cumulativeDeltaMs: 400,
    },
    {
      lapNumber: 2,
      driverALap: {
        lapNumber: 2,
        driverCode: 'VER',
        lapDurationMs: 115000,
        sectors: { sector1Ms: 31000, sector2Ms: 42000, sector3Ms: 42000 },
        isPitInLap: true,
        isPitOutLap: false,
        compound: 'MEDIUM',
        tyreAgeLaps: 2,
        flagStatus: 'GREEN',
      },
      driverBLap: {
        lapNumber: 2,
        driverCode: 'LEC',
        lapDurationMs: 95000,
        sectors: { sector1Ms: 29800, sector2Ms: 40700, sector3Ms: 24500 },
        isPitInLap: false,
        isPitOutLap: false,
        compound: 'HARD',
        tyreAgeLaps: 1,
        flagStatus: 'GREEN',
      },
      driverADurationMs: 115000,
      driverBDurationMs: 95000,
      formattedTimeA: '1:55.000',
      formattedTimeB: '1:35.000',
      deltaMs: -20000,
      formattedDelta: '-20.000s',
      fasterDriver: 'B',
      isCleanComparison: false,
      cumulativeDeltaMs: -19600,
    },
  ]

  describe('validateFilters', () => {
    it('accepts valid lap range within bounds', () => {
      const filters: SessionFilterState = {
        fromLap: 1,
        toLap: 57,
        compound: 'ALL',
        onlyCleanLaps: false,
      }
      expect(validateFilters(filters, 57)).toEqual({ isValid: true, errorMessage: null })
    })

    it('rejects when fromLap > toLap', () => {
      const filters: SessionFilterState = {
        fromLap: 20,
        toLap: 10,
        compound: 'ALL',
        onlyCleanLaps: false,
      }
      const res = validateFilters(filters, 57)
      expect(res.isValid).toBe(false)
      expect(res.errorMessage).toContain('cannot be greater')
    })

    it('rejects out-of-bounds lap numbers', () => {
      const filters: SessionFilterState = {
        fromLap: 0,
        toLap: 60,
        compound: 'ALL',
        onlyCleanLaps: false,
      }
      const res = validateFilters(filters, 57)
      expect(res.isValid).toBe(false)
      expect(res.errorMessage).toContain('within 1 to 57')
    })
  })

  describe('filterComparisonRows', () => {
    it('filters by lap range, compound, and clean pace', () => {
      const cleanOnly = filterComparisonRows(sampleRows, {
        fromLap: 1,
        toLap: 2,
        compound: 'ALL',
        onlyCleanLaps: true,
      })
      expect(cleanOnly).toHaveLength(1)
      expect(cleanOnly[0]?.lapNumber).toBe(1)

      const hardCompound = filterComparisonRows(sampleRows, {
        fromLap: 1,
        toLap: 2,
        compound: 'HARD',
        onlyCleanLaps: false,
      })
      expect(hardCompound).toHaveLength(1)
      expect(hardCompound[0]?.lapNumber).toBe(2)

      const emptyWet = filterComparisonRows(sampleRows, {
        fromLap: 1,
        toLap: 2,
        compound: 'WET',
        onlyCleanLaps: false,
      })
      expect(emptyWet).toHaveLength(0)
    })
  })

  describe('computeFilteredSummary', () => {
    it('recomputes clean delta and fastest laps for filtered rows', () => {
      const summary = computeFilteredSummary(sampleRows)
      expect(summary.cleanLapsCount).toBe(1)
      expect(summary.avgCleanDeltaMs).toBe(400)
      expect(summary.fastestLapA).toEqual({ lapNumber: 1, durationMs: 96000 })
      expect(summary.fastestLapB).toEqual({ lapNumber: 2, durationMs: 95000 })
    })
  })
})
