import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { SessionSwitcher } from '../SessionSwitcher'
import type { SessionOption } from '@/services/sessionRepository'

describe('SessionSwitcher Component', () => {
  const mockSessions: SessionOption[] = [
    { key: '9472', name: 'Bahrain GP', circuit: 'Sakhir', country: 'Bahrain', year: 2024, totalLaps: 57 },
    { key: '9480', name: 'Saudi GP', circuit: 'Jeddah', country: 'Saudi Arabia', year: 2024, totalLaps: 50 },
  ]

  it('renders available sessions and invokes callback on change', () => {
    const onSelect = vi.fn()

    render(
      <SessionSwitcher
        sessions={mockSessions}
        activeSessionKey="9472"
        onSelectSession={onSelect}
      />,
    )

    const select = screen.getByRole('combobox', { name: /Select completed Grand Prix session/i })
    expect(select).toBeInTheDocument()

    fireEvent.change(select, { target: { value: '9480' } })
    expect(onSelect).toHaveBeenCalledWith('9480')
  })
})
