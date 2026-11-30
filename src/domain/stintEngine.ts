import type { DriverCode, Milliseconds, RawLap, StintSummary } from './types'

/**
 * Calculates ordinary least squares (OLS) linear regression slope:
 * slope m = (N*sum(xy) - sum(x)*sum(y)) / (N*sum(x^2) - (sum(x))^2)
 */
export function calculateLinearRegressionSlope(
  points: { x: number; y: number }[],
): number | null {
  const n = points.length
  if (n < 3) return null

  let sumX = 0
  let sumY = 0
  let sumXY = 0
  let sumX2 = 0

  for (const { x, y } of points) {
    sumX += x
    sumY += y
    sumXY += x * y
    sumX2 += x * x
  }

  const denominator = n * sumX2 - sumX * sumX
  if (Math.abs(denominator) < 1e-9) return null

  const slope = (n * sumXY - sumX * sumY) / denominator
  return Math.round(slope * 10) / 10 // rounded to 1 decimal place (e.g. +42.5 ms/lap)
}

/**
 * Extracts distinct tyre stints for a driver and calculates stint statistics
 * including average clean pace and tyre degradation slope.
 */
export function extractDriverStints(driverCode: DriverCode, laps: RawLap[]): StintSummary[] {
  if (!laps || laps.length === 0) return []

  // Ensure laps are ordered by lapNumber
  const sortedLaps = [...laps].sort((a, b) => a.lapNumber - b.lapNumber)

  const rawStintGroups: RawLap[][] = []
  let currentGroup: RawLap[] = []

  for (let i = 0; i < sortedLaps.length; i++) {
    const lap = sortedLaps[i]!

    // Check if new stint starts:
    // 1. Lap 1 (start of race)
    // 2. Previous lap was pit in lap
    // 3. Current lap is pit out lap
    // 4. Compound changed
    const prevLap = i > 0 ? sortedLaps[i - 1] : null
    const isNewStint =
      i === 0 ||
      prevLap?.isPitInLap ||
      lap.isPitOutLap ||
      (prevLap && lap.compound !== prevLap.compound && lap.tyreAgeLaps <= 1)

    if (isNewStint && currentGroup.length > 0) {
      rawStintGroups.push(currentGroup)
      currentGroup = [lap]
    } else {
      currentGroup.push(lap)
    }
  }

  if (currentGroup.length > 0) {
    rawStintGroups.push(currentGroup)
  }

  // Calculate metrics per stint
  return rawStintGroups.map((stintLaps, index) => {
    const stintNumber = index + 1
    const firstLap = stintLaps[0]!
    const lastLap = stintLaps[stintLaps.length - 1]!
    const compound = firstLap.compound

    // Clean laps within this stint (excluding pit in/out laps and neutralizations)
    const cleanLaps = stintLaps.filter(
      (l) =>
        !l.isPitInLap &&
        !l.isPitOutLap &&
        l.flagStatus === 'GREEN' &&
        l.lapDurationMs !== null &&
        l.lapDurationMs > 0,
    )

    let avgCleanPaceMs: Milliseconds | null = null
    let fastestLapMs: Milliseconds | null = null

    if (cleanLaps.length > 0) {
      const sum = cleanLaps.reduce((acc, curr) => acc + (curr.lapDurationMs ?? 0), 0)
      avgCleanPaceMs = Math.round(sum / cleanLaps.length)

      fastestLapMs = Math.min(...cleanLaps.map((l) => l.lapDurationMs!))
    }

    // Points for linear regression degradation slope: (x = lapNumber or tyreAge, y = lapDurationMs)
    const regressionPoints = cleanLaps.map((l) => ({
      x: l.lapNumber,
      y: l.lapDurationMs!,
    }))

    const degradationSlope = calculateLinearRegressionSlope(regressionPoints)

    return {
      stintNumber,
      driverCode,
      compound,
      startLap: firstLap.lapNumber,
      endLap: lastLap.lapNumber,
      totalLaps: stintLaps.length,
      cleanLapsCount: cleanLaps.length,
      avgCleanPaceMs,
      degradationSlopeMsPerLap: degradationSlope,
      fastestLapMs,
    }
  })
}
