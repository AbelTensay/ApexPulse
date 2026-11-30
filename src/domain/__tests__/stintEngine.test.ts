import { describe, it, expect } from 'vitest'
import { calculateLinearRegressionSlope, extractDriverStints } from '../stintEngine'
import type { RawLap } from '../types'

describe('Stint Engine & Tyre Degradation', () => {
  describe('calculateLinearRegressionSlope', () => {
    it('accurately computes positive slope (lap time degradation)', () => {
      // 50ms per lap degradation: Lap 1 = 95000, Lap 2 = 95050, Lap 3 = 95100
      const points = [
        { x: 1, y: 95000 },
        { x: 2, y: 95050 },
        { x: 3, y: 95100 },
        { x: 4, y: 95150 },
      ]
      const slope = calculateLinearRegressionSlope(points)
      expect(slope).toBe(50)
    })

    it('returns null if there are fewer than 3 data points', () => {
      const points = [
        { x: 1, y: 95000 },
        { x: 2, y: 95050 },
      ]
      expect(calculateLinearRegressionSlope(points)).toBeNull()
    })

    it('handles negative slope (track evolution / fuel burn off faster than tyre deg)', () => {
      const points = [
        { x: 1, y: 96000 },
        { x: 2, y: 95800 },
        { x: 3, y: 95600 },
      ]
      const slope = calculateLinearRegressionSlope(points)
      expect(slope).toBe(-200)
    })
  })

  describe('extractDriverStints', () => {
    const multiStintLaps: RawLap[] = [
      // Stint 1: Soft (Laps 1 to 3, with Lap 3 being Pit In)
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
        lapDurationMs: 96100,
        sectors: { sector1Ms: 30050, sector2Ms: 41050, sector3Ms: 25000 },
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
      // Stint 2: Hard (Laps 4 to 6, with Lap 4 being Pit Out)
      {
        lapNumber: 4,
        driverCode: 'VER',
        lapDurationMs: 100000,
        sectors: { sector1Ms: 33000, sector2Ms: 42000, sector3Ms: 25000 },
        isPitInLap: false,
        isPitOutLap: true,
        compound: 'HARD',
        tyreAgeLaps: 1,
        flagStatus: 'GREEN',
      },
      {
        lapNumber: 5,
        driverCode: 'VER',
        lapDurationMs: 94500,
        sectors: { sector1Ms: 29500, sector2Ms: 40500, sector3Ms: 24500 },
        isPitInLap: false,
        isPitOutLap: false,
        compound: 'HARD',
        tyreAgeLaps: 2,
        flagStatus: 'GREEN',
      },
      {
        lapNumber: 6,
        driverCode: 'VER',
        lapDurationMs: 94600,
        sectors: { sector1Ms: 29550, sector2Ms: 40550, sector3Ms: 24500 },
        isPitInLap: false,
        isPitOutLap: false,
        compound: 'HARD',
        tyreAgeLaps: 3,
        flagStatus: 'GREEN',
      },
    ]

    it('segments laps into distinct stints based on pit stops and compounds', () => {
      const stints = extractDriverStints('VER', multiStintLaps)

      expect(stints).toHaveLength(2)

      // Stint 1
      expect(stints[0]?.stintNumber).toBe(1)
      expect(stints[0]?.compound).toBe('SOFT')
      expect(stints[0]?.startLap).toBe(1)
      expect(stints[0]?.endLap).toBe(3)
      expect(stints[0]?.totalLaps).toBe(3)
      // Lap 3 was pit in lap, so clean laps = 2
      expect(stints[0]?.cleanLapsCount).toBe(2)
      expect(stints[0]?.avgCleanPaceMs).toBe(96050) // (96000 + 96100) / 2

      // Stint 2
      expect(stints[1]?.stintNumber).toBe(2)
      expect(stints[1]?.compound).toBe('HARD')
      expect(stints[1]?.startLap).toBe(4)
      expect(stints[1]?.endLap).toBe(6)
      // Lap 4 was pit out lap, so clean laps = 2 (Laps 5 and 6)
      expect(stints[1]?.cleanLapsCount).toBe(2)
      expect(stints[1]?.avgCleanPaceMs).toBe(94550) // (94500 + 94600) / 2
    })
  })
})
