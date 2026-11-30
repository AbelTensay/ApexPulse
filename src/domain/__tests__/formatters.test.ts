import { describe, it, expect } from 'vitest'
import { formatLapTime, formatSectorTime, formatDelta, getCompoundColor } from '../formatters'

describe('Domain Formatters', () => {
  describe('formatLapTime', () => {
    it('formats a normal lap time > 1 minute correctly', () => {
      // 1 minute 36.450 seconds = 96450 ms
      expect(formatLapTime(96450)).toBe('1:36.450')
    })

    it('formats lap time with padded seconds correctly', () => {
      // 1 minute 05.020 seconds = 65020 ms
      expect(formatLapTime(65020)).toBe('1:05.020')
    })

    it('handles sub-minute times cleanly', () => {
      // 59.950 seconds = 59950 ms
      expect(formatLapTime(59950)).toBe('59.950')
    })

    it('handles null, undefined, 0, or negative values with em-dash', () => {
      expect(formatLapTime(null)).toBe('—')
      expect(formatLapTime(undefined)).toBe('—')
      expect(formatLapTime(0)).toBe('—')
      expect(formatLapTime(-100)).toBe('—')
    })
  })

  describe('formatSectorTime', () => {
    it('formats sector time in seconds with 3 decimals', () => {
      expect(formatSectorTime(29450)).toBe('29.450')
    })

    it('handles null or 0', () => {
      expect(formatSectorTime(null)).toBe('—')
      expect(formatSectorTime(0)).toBe('—')
    })
  })

  describe('formatDelta', () => {
    it('formats positive delta with leading plus and s suffix', () => {
      expect(formatDelta(760)).toBe('+0.760s')
    })

    it('formats negative delta with leading minus and s suffix', () => {
      expect(formatDelta(-450)).toBe('-0.450s')
    })

    it('formats zero delta as ±0.000s', () => {
      expect(formatDelta(0)).toBe('±0.000s')
    })

    it('handles null or undefined with em-dash', () => {
      expect(formatDelta(null)).toBe('—')
      expect(formatDelta(undefined)).toBe('—')
    })
  })

  describe('getCompoundColor', () => {
    it('returns official Pirelli colors for compounds', () => {
      expect(getCompoundColor('SOFT')).toBe('#EF4444')
      expect(getCompoundColor('MEDIUM')).toBe('#EAB308')
      expect(getCompoundColor('HARD')).toBe('#F4F4F5')
      expect(getCompoundColor('INTERMEDIATE')).toBe('#22C55E')
      expect(getCompoundColor('WET')).toBe('#3B82F6')
      expect(getCompoundColor('UNKNOWN')).toBe('#71717A')
    })
  })
})
