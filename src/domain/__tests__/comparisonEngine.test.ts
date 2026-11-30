import { describe, it, expect } from 'vitest'
import { compareDriversLaps } from '../comparisonEngine'
import type { DriverInfo, RawLap } from '../types'

describe('Comparison Engine', () => {
  const driverA: DriverInfo = {
    code: 'VER',
    number: 1,
    name: 'Max Verstappen',
    team: 'Red Bull Racing',
    teamColor: '#3671C6',
  }

  const driverB: DriverInfo = {
    code: 'LEC',
    number: 16,
    name: 'Charles Leclerc',
    team: 'Ferrari',
    teamColor: '#E80020',
  }

  const sampleLapsA: RawLap[] = [
    {
      lapNumber: 1,
      driverCode: 'VER',
      lapDurationMs: 96000,
      sectors: { sector1Ms: 30000, sector2Ms: 41000, sector3Ms: 25000 },
      isPitInLap: false,
      isPitOutLap: false,
      compound: 'SOFT',
      tyreAgeLaps: 1,
      flagStatus: 'GREEN',
    },
    {
      lapNumber: 2,
      driverCode: 'VER',
      lapDurationMs: 94000,
      sectors: { sector1Ms: 29500, sector2Ms: 40500, sector3Ms: 24000 },
      isPitInLap: false,
      isPitOutLap: false,
      compound: 'SOFT',
      tyreAgeLaps: 2,
      flagStatus: 'GREEN',
    },
    {
      lapNumber: 3,
      driverCode: 'VER',
      lapDurationMs: 115000,
      sectors: { sector1Ms: 31000, sector2Ms: 42000, sector3Ms: 42000 },
      isPitInLap: true,
      isPitOutLap: false,
      compound: 'SOFT',
      tyreAgeLaps: 3,
      flagStatus: 'GREEN',
    },
  ]

  const sampleLapsB: RawLap[] = [
    {
      lapNumber: 1,
      driverCode: 'LEC',
      lapDurationMs: 96500,
      sectors: { sector1Ms: 30200, sector2Ms: 41100, sector3Ms: 25200 },
      isPitInLap: false,
      isPitOutLap: false,
      compound: 'SOFT',
      tyreAgeLaps: 1,
      flagStatus: 'GREEN',
    },
    {
      lapNumber: 2,
      driverCode: 'LEC',
      lapDurationMs: 93800,
      sectors: { sector1Ms: 29400, sector2Ms: 40400, sector3Ms: 24000 },
      isPitInLap: false,
      isPitOutLap: false,
      compound: 'SOFT',
      tyreAgeLaps: 2,
      flagStatus: 'GREEN',
    },
    // Lap 3 missing for B (simulating DNF or telemetry gap)
  ]

  it('correctly compares valid laps, calculates deltas, and identifies faster driver', () => {
    const result = compareDriversLaps(driverA, driverB, sampleLapsA, sampleLapsB, 3)

    expect(result.rows).toHaveLength(3)

    // Lap 1: VER = 96000, LEC = 96500 -> Delta = +500ms (B took longer, A is faster)
    const row1 = result.rows[0]!
    expect(row1.driverADurationMs).toBe(96000)
    expect(row1.driverBDurationMs).toBe(96500)
    expect(row1.deltaMs).toBe(500)
    expect(row1.formattedDelta).toBe('+0.500s')
    expect(row1.fasterDriver).toBe('A')
    expect(row1.isCleanComparison).toBe(true)

    // Lap 2: VER = 94000, LEC = 93800 -> Delta = -200ms (B took less time, B is faster)
    const row2 = result.rows[1]!
    expect(row2.driverADurationMs).toBe(94000)
    expect(row2.driverBDurationMs).toBe(93800)
    expect(row2.deltaMs).toBe(-200)
    expect(row2.formattedDelta).toBe('-0.200s')
    expect(row2.fasterDriver).toBe('B')
    expect(row2.isCleanComparison).toBe(true)
  })

  it('resiliently handles pit laps and missing data without NaN or throwing', () => {
    const result = compareDriversLaps(driverA, driverB, sampleLapsA, sampleLapsB, 3)

    // Lap 3: A has a pit-in lap, B is missing
    const row3 = result.rows[2]!
    expect(row3.driverADurationMs).toBe(115000)
    expect(row3.driverBDurationMs).toBeNull()
    expect(row3.deltaMs).toBeNull()
    expect(row3.formattedDelta).toBe('—')
    expect(row3.fasterDriver).toBeNull()
    expect(row3.isCleanComparison).toBe(false)
  })

  it('computes fastest laps and clean lap averages excluding pit laps', () => {
    const result = compareDriversLaps(driverA, driverB, sampleLapsA, sampleLapsB, 3)

    // Pit lap (115000) should NOT be counted as fastest lap
    expect(result.fastestLapA).toEqual({ lapNumber: 2, durationMs: 94000 })
    expect(result.fastestLapB).toEqual({ lapNumber: 2, durationMs: 93800 })

    // Clean laps are only Laps 1 and 2 (sum: 500 - 200 = 300, avg = 150)
    expect(result.cleanLapsCount).toBe(2)
    expect(result.avgCleanDeltaMs).toBe(150)
  })
})
