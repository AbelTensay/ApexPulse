import { describe, it, expect } from 'vitest'
import { calculateDriverSectorProfile, compareSectorProfiles } from '../sectorEngine'
import type { RawLap } from '../types'

describe('Sector Engine & Theoretical Lap Modeling', () => {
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
      lapDurationMs: 93800,
      sectors: { sector1Ms: 29800, sector2Ms: 40100, sector3Ms: 23900 },
      isPitInLap: false,
      isPitOutLap: false,
      compound: 'SOFT',
      tyreAgeLaps: 3,
      flagStatus: 'GREEN',
    },
    {
      lapNumber: 4,
      driverCode: 'VER',
      lapDurationMs: 115000,
      sectors: { sector1Ms: 28000, sector2Ms: 45000, sector3Ms: 42000 }, // S1 28000 on pit in lap
      isPitInLap: true,
      isPitOutLap: false,
      compound: 'SOFT',
      tyreAgeLaps: 4,
      flagStatus: 'GREEN',
    },
  ]

  const sampleLapsB: RawLap[] = [
    {
      lapNumber: 1,
      driverCode: 'LEC',
      lapDurationMs: 96200,
      sectors: { sector1Ms: 29400, sector2Ms: 41300, sector3Ms: 25500 },
      isPitInLap: false,
      isPitOutLap: false,
      compound: 'SOFT',
      tyreAgeLaps: 1,
      flagStatus: 'GREEN',
    },
    {
      lapNumber: 2,
      driverCode: 'LEC',
      lapDurationMs: 94200,
      sectors: { sector1Ms: 29300, sector2Ms: 40800, sector3Ms: 24100 },
      isPitInLap: false,
      isPitOutLap: false,
      compound: 'SOFT',
      tyreAgeLaps: 2,
      flagStatus: 'GREEN',
    },
  ]

  it('correctly calculates personal best sectors, excluding pit laps', () => {
    // For VER:
    // S1 clean: min(30000, 29500, 29800) = 29500 (Lap 2). Lap 4 has 28000 but is pit lap so excluded!
    // S2 clean: min(41000, 40500, 40100) = 40100 (Lap 3)
    // S3 clean: min(25000, 24000, 23900) = 23900 (Lap 3)
    const profile = calculateDriverSectorProfile('VER', sampleLapsA, 93800)

    expect(profile.bests.bestS1Ms).toBe(29500)
    expect(profile.bests.bestS1Lap).toBe(2)
    expect(profile.bests.bestS2Ms).toBe(40100)
    expect(profile.bests.bestS2Lap).toBe(3)
    expect(profile.bests.bestS3Ms).toBe(23900)
    expect(profile.bests.bestS3Lap).toBe(3)

    // Theoretical Best Lap: 29500 + 40100 + 23900 = 93500ms
    expect(profile.bests.theoreticalBestLapMs).toBe(93500)

    // Potential Delta: actual fastest (93800) - theoretical (93500) = 300ms
    expect(profile.bests.potentialDeltaMs).toBe(300)
  })

  it('correctly compares two driver profiles and identifies purple sectors', () => {
    const profileA = calculateDriverSectorProfile('VER', sampleLapsA, 93800)
    const profileB = calculateDriverSectorProfile('LEC', sampleLapsB, 94200)

    const summary = compareSectorProfiles(profileA, profileB)

    // S1: VER best = 29500, LEC best = 29300 -> LEC has purple S1!
    expect(summary.overallBestS1?.driverCode).toBe('LEC')
    expect(summary.overallBestS1?.ms).toBe(29300)

    // S2: VER best = 40100, LEC best = 40800 -> VER has purple S2!
    expect(summary.overallBestS2?.driverCode).toBe('VER')
    expect(summary.overallBestS2?.ms).toBe(40100)

    // S3: VER best = 23900, LEC best = 24100 -> VER has purple S3!
    expect(summary.overallBestS3?.driverCode).toBe('VER')
    expect(summary.overallBestS3?.ms).toBe(23900)

    // Overall session theoretical best: 29300 (LEC) + 40100 (VER) + 23900 (VER) = 93300ms
    expect(summary.overallTheoreticalBestMs).toBe(93300)
  })
})
