import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { SectorAnalysis } from '../SectorAnalysis'
import type { DriverInfo, SectorComparisonSummary } from '@/domain/types'

describe('SectorAnalysis Component', () => {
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

  const mockSummary: SectorComparisonSummary = {
    driverA: {
      driverCode: 'VER',
      bests: {
        bestS1Ms: 29500,
        bestS1Lap: 2,
        bestS2Ms: 40100,
        bestS2Lap: 39,
        bestS3Ms: 23900,
        bestS3Lap: 39,
        theoreticalBestLapMs: 93500,
        actualFastestLapMs: 93800,
        potentialDeltaMs: 300,
      },
      avgCleanS1Ms: 29800,
      avgCleanS2Ms: 40500,
      avgCleanS3Ms: 24200,
    },
    driverB: {
      driverCode: 'LEC',
      bests: {
        bestS1Ms: 29300,
        bestS1Lap: 36,
        bestS2Ms: 40800,
        bestS2Lap: 36,
        bestS3Ms: 24100,
        bestS3Lap: 36,
        theoreticalBestLapMs: 94200,
        actualFastestLapMs: 94500,
        potentialDeltaMs: 300,
      },
      avgCleanS1Ms: 29700,
      avgCleanS2Ms: 40900,
      avgCleanS3Ms: 24400,
    },
    overallBestS1: { ms: 29300, driverCode: 'LEC', lap: 36 },
    overallBestS2: { ms: 40100, driverCode: 'VER', lap: 39 },
    overallBestS3: { ms: 23900, driverCode: 'VER', lap: 39 },
    overallTheoreticalBestMs: 93300,
    avgSectorDeltasMs: {
      s1: -100,
      s2: 400,
      s3: 200,
    },
  }

  it('renders driver theoretical best laps and purple sector badges', () => {
    render(
      <SectorAnalysis
        summary={mockSummary}
        driverA={driverA}
        driverB={driverB}
      />,
    )

    expect(screen.getByText(/Sector Breakdown & Theoretical Ultimate Pace/i)).toBeInTheDocument()
    expect(screen.getByText('1:33.500')).toBeInTheDocument() // 93500ms
    expect(screen.getByText('1:34.200')).toBeInTheDocument() // 94200ms
    expect(screen.getByText('1:33.300')).toBeInTheDocument() // 93300ms session ultimate
    expect(screen.getAllByText('PURPLE').length).toBeGreaterThanOrEqual(2)
  })
})
