import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { StintTimeline } from '../StintTimeline'
import type { DriverInfo, StintSummary } from '@/domain/types'

describe('StintTimeline Component', () => {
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

  const stintsA: StintSummary[] = [
    {
      stintNumber: 1,
      driverCode: 'VER',
      compound: 'SOFT',
      startLap: 1,
      endLap: 17,
      totalLaps: 17,
      cleanLapsCount: 16,
      avgCleanPaceMs: 95400,
      degradationSlopeMsPerLap: 52.4,
      fastestLapMs: 94800,
    },
  ]

  const stintsB: StintSummary[] = [
    {
      stintNumber: 1,
      driverCode: 'LEC',
      compound: 'SOFT',
      startLap: 1,
      endLap: 11,
      totalLaps: 11,
      cleanLapsCount: 10,
      avgCleanPaceMs: 96100,
      degradationSlopeMsPerLap: 68.2,
      fastestLapMs: 95500,
    },
  ]

  it('renders driver names and degradation cards', () => {
    render(
      <StintTimeline
        driverA={driverA}
        driverB={driverB}
        stintsA={stintsA}
        stintsB={stintsB}
        totalLaps={57}
      />,
    )

    expect(screen.getByText(/Max Verstappen/i)).toBeInTheDocument()
    expect(screen.getByText(/Charles Leclerc/i)).toBeInTheDocument()
    expect(screen.getByText('+52.4 ms/lap')).toBeInTheDocument()
    expect(screen.getByText('+68.2 ms/lap')).toBeInTheDocument()
  })
})
