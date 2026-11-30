import type {
  DriverCode,
  DriverSectorProfile,
  Milliseconds,
  RawLap,
  SectorBests,
  SectorComparisonSummary,
} from './types'

/**
 * Extracts personal best sectors and computes the Theoretical Best Lap
 * for a single driver.
 */
export function calculateDriverSectorProfile(
  driverCode: DriverCode,
  laps: RawLap[],
  actualFastestLapMs: Milliseconds | null,
): DriverSectorProfile {
  let bestS1Ms: Milliseconds | null = null
  let bestS1Lap: number | null = null
  let bestS2Ms: Milliseconds | null = null
  let bestS2Lap: number | null = null
  let bestS3Ms: Milliseconds | null = null
  let bestS3Lap: number | null = null

  let sumS1 = 0
  let countS1 = 0
  let sumS2 = 0
  let countS2 = 0
  let sumS3 = 0
  let countS3 = 0

  for (const lap of laps) {
    // Only evaluate valid non-pit green flag laps for sector records
    const isClean = !lap.isPitInLap && !lap.isPitOutLap && lap.flagStatus === 'GREEN'
    if (!isClean) continue

    const { sector1Ms, sector2Ms, sector3Ms } = lap.sectors

    if (sector1Ms !== null && sector1Ms > 0) {
      if (bestS1Ms === null || sector1Ms < bestS1Ms) {
        bestS1Ms = sector1Ms
        bestS1Lap = lap.lapNumber
      }
      sumS1 += sector1Ms
      countS1++
    }

    if (sector2Ms !== null && sector2Ms > 0) {
      if (bestS2Ms === null || sector2Ms < bestS2Ms) {
        bestS2Ms = sector2Ms
        bestS2Lap = lap.lapNumber
      }
      sumS2 += sector2Ms
      countS2++
    }

    if (sector3Ms !== null && sector3Ms > 0) {
      if (bestS3Ms === null || sector3Ms < bestS3Ms) {
        bestS3Ms = sector3Ms
        bestS3Lap = lap.lapNumber
      }
      sumS3 += sector3Ms
      countS3++
    }
  }

  const theoreticalBestLapMs =
    bestS1Ms !== null && bestS2Ms !== null && bestS3Ms !== null
      ? bestS1Ms + bestS2Ms + bestS3Ms
      : null

  const potentialDeltaMs =
    actualFastestLapMs !== null && theoreticalBestLapMs !== null
      ? Math.max(0, actualFastestLapMs - theoreticalBestLapMs)
      : null

  const bests: SectorBests = {
    bestS1Ms,
    bestS1Lap,
    bestS2Ms,
    bestS2Lap,
    bestS3Ms,
    bestS3Lap,
    theoreticalBestLapMs,
    actualFastestLapMs,
    potentialDeltaMs,
  }

  return {
    driverCode,
    bests,
    avgCleanS1Ms: countS1 > 0 ? Math.round(sumS1 / countS1) : null,
    avgCleanS2Ms: countS2 > 0 ? Math.round(sumS2 / countS2) : null,
    avgCleanS3Ms: countS3 > 0 ? Math.round(sumS3 / countS3) : null,
  }
}

/**
 * Compares two driver sector profiles, identifies session overall best (purple) sectors,
 * and computes head-to-head average sector deltas.
 */
export function compareSectorProfiles(
  profileA: DriverSectorProfile,
  profileB: DriverSectorProfile,
): SectorComparisonSummary {
  // Determine overall best S1
  let overallBestS1: { ms: Milliseconds; driverCode: DriverCode; lap: number } | null = null
  if (profileA.bests.bestS1Ms !== null && profileB.bests.bestS1Ms !== null) {
    if (profileA.bests.bestS1Ms <= profileB.bests.bestS1Ms) {
      overallBestS1 = {
        ms: profileA.bests.bestS1Ms,
        driverCode: profileA.driverCode,
        lap: profileA.bests.bestS1Lap!,
      }
    } else {
      overallBestS1 = {
        ms: profileB.bests.bestS1Ms,
        driverCode: profileB.driverCode,
        lap: profileB.bests.bestS1Lap!,
      }
    }
  } else if (profileA.bests.bestS1Ms !== null) {
    overallBestS1 = {
      ms: profileA.bests.bestS1Ms,
      driverCode: profileA.driverCode,
      lap: profileA.bests.bestS1Lap!,
    }
  } else if (profileB.bests.bestS1Ms !== null) {
    overallBestS1 = {
      ms: profileB.bests.bestS1Ms,
      driverCode: profileB.driverCode,
      lap: profileB.bests.bestS1Lap!,
    }
  }

  // Determine overall best S2
  let overallBestS2: { ms: Milliseconds; driverCode: DriverCode; lap: number } | null = null
  if (profileA.bests.bestS2Ms !== null && profileB.bests.bestS2Ms !== null) {
    if (profileA.bests.bestS2Ms <= profileB.bests.bestS2Ms) {
      overallBestS2 = {
        ms: profileA.bests.bestS2Ms,
        driverCode: profileA.driverCode,
        lap: profileA.bests.bestS2Lap!,
      }
    } else {
      overallBestS2 = {
        ms: profileB.bests.bestS2Ms,
        driverCode: profileB.driverCode,
        lap: profileB.bests.bestS2Lap!,
      }
    }
  } else if (profileA.bests.bestS2Ms !== null) {
    overallBestS2 = {
      ms: profileA.bests.bestS2Ms,
      driverCode: profileA.driverCode,
      lap: profileA.bests.bestS2Lap!,
    }
  } else if (profileB.bests.bestS2Ms !== null) {
    overallBestS2 = {
      ms: profileB.bests.bestS2Ms,
      driverCode: profileB.driverCode,
      lap: profileB.bests.bestS2Lap!,
    }
  }

  // Determine overall best S3
  let overallBestS3: { ms: Milliseconds; driverCode: DriverCode; lap: number } | null = null
  if (profileA.bests.bestS3Ms !== null && profileB.bests.bestS3Ms !== null) {
    if (profileA.bests.bestS3Ms <= profileB.bests.bestS3Ms) {
      overallBestS3 = {
        ms: profileA.bests.bestS3Ms,
        driverCode: profileA.driverCode,
        lap: profileA.bests.bestS3Lap!,
      }
    } else {
      overallBestS3 = {
        ms: profileB.bests.bestS3Ms,
        driverCode: profileB.driverCode,
        lap: profileB.bests.bestS3Lap!,
      }
    }
  } else if (profileA.bests.bestS3Ms !== null) {
    overallBestS3 = {
      ms: profileA.bests.bestS3Ms,
      driverCode: profileA.driverCode,
      lap: profileA.bests.bestS3Lap!,
    }
  } else if (profileB.bests.bestS3Ms !== null) {
    overallBestS3 = {
      ms: profileB.bests.bestS3Ms,
      driverCode: profileB.driverCode,
      lap: profileB.bests.bestS3Lap!,
    }
  }

  const overallTheoreticalBestMs =
    overallBestS1 !== null && overallBestS2 !== null && overallBestS3 !== null
      ? overallBestS1.ms + overallBestS2.ms + overallBestS3.ms
      : null

  // Delta B - A: positive means Driver A is faster in that sector
  const s1Delta =
    profileA.avgCleanS1Ms !== null && profileB.avgCleanS1Ms !== null
      ? profileB.avgCleanS1Ms - profileA.avgCleanS1Ms
      : null

  const s2Delta =
    profileA.avgCleanS2Ms !== null && profileB.avgCleanS2Ms !== null
      ? profileB.avgCleanS2Ms - profileA.avgCleanS2Ms
      : null

  const s3Delta =
    profileA.avgCleanS3Ms !== null && profileB.avgCleanS3Ms !== null
      ? profileB.avgCleanS3Ms - profileA.avgCleanS3Ms
      : null

  return {
    driverA: profileA,
    driverB: profileB,
    overallBestS1,
    overallBestS2,
    overallBestS3,
    overallTheoreticalBestMs,
    avgSectorDeltasMs: {
      s1: s1Delta,
      s2: s2Delta,
      s3: s3Delta,
    },
  }
}
