import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { LapTable } from '../LapTable'
import type { ComparisonLapRow, DriverInfo } from '@/domain/types'

describe('LapTable Component', () => {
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

  const rows: ComparisonLapRow[] = [
    {
      lapNumber: 1,
      driverALap: {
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
      driverBLap: {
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
      driverADurationMs: 96000,
      driverBDurationMs: 96500,
      formattedTimeA: '1:36.000',
      formattedTimeB: '1:36.500',
      deltaMs: 500,
      formattedDelta: '+0.500s',
      fasterDriver: 'A',
      isCleanComparison: true,
      cumulativeDeltaMs: 500,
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
        compound: 'SOFT',
        tyreAgeLaps: 2,
        flagStatus: 'GREEN',
      },
      driverBLap: null,
      driverADurationMs: 115000,
      driverBDurationMs: null,
      formattedTimeA: '1:55.000',
      formattedTimeB: '—',
      deltaMs: null,
      formattedDelta: '—',
      fasterDriver: null,
      isCleanComparison: false,
      cumulativeDeltaMs: null,
    },
  ]

  it('renders rows and updates when filtering for clean pace only', () => {
    render(<LapTable rows={rows} driverA={driverA} driverB={driverB} />)

    expect(screen.getByText('1:36.000')).toBeInTheDocument()
    expect(screen.getByText('1:55.000')).toBeInTheDocument()
    expect(screen.getByText('(2 laps shown)')).toBeInTheDocument()

    // Toggle clean laps only
    const checkbox = screen.getByRole('checkbox', { name: /clean racing pace only/i })
    fireEvent.click(checkbox)

    // Now pit lap should be filtered out
    expect(screen.getByText('(1 laps shown)')).toBeInTheDocument()
    expect(screen.queryByText('1:55.000')).not.toBeInTheDocument()
  })
})
