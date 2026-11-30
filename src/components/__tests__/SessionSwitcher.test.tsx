import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { SessionSwitcher } from '../SessionSwitcher'
import type { SessionOption } from '@/services/sessionRepository'

describe('SessionSwitcher Component', () => {
  const mockSessions: SessionOption[] = [
    { key: '2026-01', sessionKey: '11001', name: 'Australian GP', circuit: 'Melbourne', country: 'Australia', flag: '🇦🇺', year: 2026, round: 1, totalLaps: 58 },
    { key: '2025-01', sessionKey: '10101', name: 'Australian GP', circuit: 'Melbourne', country: 'Australia', flag: '🇦🇺', year: 2025, round: 1, totalLaps: 58 },
    { key: '2024-01', sessionKey: '9472', name: 'Bahrain GP', circuit: 'Sakhir', country: 'Bahrain', flag: '🇧🇭', year: 2024, round: 1, totalLaps: 57 },
    { key: '2023-01', sessionKey: '7953', name: 'Bahrain GP', circuit: 'Sakhir', country: 'Bahrain', flag: '🇧🇭', year: 2023, round: 1, totalLaps: 57 },
  ]

  it('renders year filter buttons including 2026 and 2025 and updates race list', () => {
    const onSelect = vi.fn()

    render(
      <SessionSwitcher
        sessions={mockSessions}
        activeSessionKey="9472"
        onSelectSession={onSelect}
      />,
    )

    // Check year buttons
    expect(screen.getByRole('button', { name: /All/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /2026/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /2025/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /2024/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /2023/i })).toBeInTheDocument()

    // Test session selection
    const select = screen.getByRole('combobox', { name: /Select completed Grand Prix session/i })
    fireEvent.change(select, { target: { value: '11001' } })
    expect(onSelect).toHaveBeenCalledWith('11001')
  })
})
