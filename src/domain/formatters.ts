import type { Milliseconds, TyreCompound } from './types'

/**
 * Formats duration in milliseconds to F1 standard lap time string: "M:SS.sss"
 * E.g., 96450ms -> "1:36.450"
 */
export function formatLapTime(ms: Milliseconds | null | undefined): string {
  if (ms === null || ms === undefined || isNaN(ms) || ms <= 0) {
    return '—'
  }

  const totalSeconds = ms / 1000
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60

  const secondsFormatted = seconds.toFixed(3).padStart(6, '0')

  if (minutes > 0) {
    return `${minutes}:${secondsFormatted}`
  }

  return secondsFormatted
}

/**
 * Formats sector time in milliseconds: "SS.sss"
 * E.g., 29450ms -> "29.450"
 */
export function formatSectorTime(ms: Milliseconds | null | undefined): string {
  if (ms === null || ms === undefined || isNaN(ms) || ms <= 0) {
    return '—'
  }
  return (ms / 1000).toFixed(3)
}

/**
 * Formats head-to-head delta in milliseconds: "+X.XXXs" or "-X.XXXs"
 * Relative to Driver A:
 * positive delta means Driver B is slower (+0.420s behind)
 * negative delta means Driver B is faster (-0.350s ahead)
 */
export function formatDelta(deltaMs: Milliseconds | null | undefined): string {
  if (deltaMs === null || deltaMs === undefined || isNaN(deltaMs)) {
    return '—'
  }

  const sign = deltaMs > 0 ? '+' : deltaMs < 0 ? '-' : '±'
  const absSeconds = Math.abs(deltaMs / 1000).toFixed(3)

  return `${sign}${absSeconds}s`
}

/**
 * F1 Pirelli official compound color mapping
 */
export function getCompoundColor(compound: TyreCompound): string {
  switch (compound) {
    case 'SOFT':
      return '#EF4444' // Red
    case 'MEDIUM':
      return '#EAB308' // Yellow
    case 'HARD':
      return '#F4F4F5' // White
    case 'INTERMEDIATE':
      return '#22C55E' // Green
    case 'WET':
      return '#3B82F6' // Blue
    default:
      return '#71717A' // Neutral Zinc
  }
}
