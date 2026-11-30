import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { DriverStatsCard } from '../DriverStatsCard'
import type { DriverInfo } from '@/domain/types'

describe('DriverStatsCard Component', () => {
  const driverA: DriverInfo = {
    code: 'VER',
    number: 1,
    name: 'Max Verstappen',
    team: 'Red Bull Racing',
    teamColor: '#3671C6',
    stats: {
      standing: 1,
      points: 437,
      wins: 9,
      podiums: 14,
      poles: 8,
      fastestLaps: 3,
    },
  }

  const driverB: DriverInfo = {
    code: 'NOR',
    number: 4,
    name: 'Lando Norris',
    team: 'McLaren',
    teamColor: '#FF8000',
    stats: {
      standing: 2,
      points: 374,
      wins: 3,
      podiums: 12,
      poles: 8,
      fastestLaps: 4,
    },
  }

  it('renders driver season statistics comparison', () => {
    render(<DriverStatsCard driverA={driverA} driverB={driverB} />)

    expect(screen.getByText(/Season Head-to-Head Statistics/i)).toBeInTheDocument()
    expect(screen.getByText('P1')).toBeInTheDocument()
    expect(screen.getByText('P2')).toBeInTheDocument()
    expect(screen.getByText('437 pts')).toBeInTheDocument()
    expect(screen.getByText('374 pts')).toBeInTheDocument()
  })
})
