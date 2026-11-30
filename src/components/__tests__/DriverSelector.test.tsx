import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { DriverSelector } from '../DriverSelector'
import type { DriverInfo } from '@/domain/types'

describe('DriverSelector Component', () => {
  const drivers: DriverInfo[] = [
    { code: 'VER', number: 1, name: 'Max Verstappen', team: 'Red Bull Racing', teamColor: '#3671C6' },
    { code: 'LEC', number: 16, name: 'Charles Leclerc', team: 'Ferrari', teamColor: '#E80020' },
    { code: 'NOR', number: 4, name: 'Lando Norris', team: 'McLaren', teamColor: '#FF8000' },
  ]

  it('renders driver dropdowns with current selections', () => {
    const onSelectA = vi.fn()
    const onSelectB = vi.fn()
    const onSwap = vi.fn()

    render(
      <DriverSelector
        drivers={drivers}
        driverA={drivers[0]!}
        driverB={drivers[1]!}
        onSelectDriverA={onSelectA}
        onSelectDriverB={onSelectB}
        onSwapDrivers={onSwap}
      />,
    )

    expect(screen.getByText(/Baseline Benchmark/i)).toBeInTheDocument()
    expect(screen.getByText(/Comparison Opponent/i)).toBeInTheDocument()
  })

  it('triggers swap callback when swap button clicked', () => {
    const onSwap = vi.fn()

    render(
      <DriverSelector
        drivers={drivers}
        driverA={drivers[0]!}
        driverB={drivers[1]!}
        onSelectDriverA={vi.fn()}
        onSelectDriverB={vi.fn()}
        onSwapDrivers={onSwap}
      />,
    )

    const swapBtn = screen.getByTitle(/Swap baseline and comparison drivers/i)
    fireEvent.click(swapBtn)
    expect(onSwap).toHaveBeenCalledOnce()
  })
})
