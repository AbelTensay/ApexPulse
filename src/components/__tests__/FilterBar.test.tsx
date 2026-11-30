import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { FilterBar } from '../FilterBar'
import type { SessionFilterState } from '@/domain/types'

describe('FilterBar Component', () => {
  const defaultFilters: SessionFilterState = {
    fromLap: 1,
    toLap: 57,
    compound: 'ALL',
    onlyCleanLaps: false,
    activeStintLabel: null,
  }

  it('renders filter controls and triggers compound change', () => {
    const onUpdate = vi.fn()
    const onReset = vi.fn()

    render(
      <FilterBar
        filters={defaultFilters}
        totalLaps={57}
        filteredCount={57}
        validation={{ isValid: true, errorMessage: null }}
        onUpdateFilters={onUpdate}
        onResetFilters={onReset}
      />,
    )

    expect(screen.getByText('57 / 57 laps')).toBeInTheDocument()

    const compoundSelect = screen.getByLabelText(/Filter by tyre compound/i)
    fireEvent.change(compoundSelect, { target: { value: 'HARD' } })
    expect(onUpdate).toHaveBeenCalledWith({
      ...defaultFilters,
      compound: 'HARD',
    })
  })

  it('shows accessible validation alert when filter range is invalid', () => {
    const onReset = vi.fn()

    render(
      <FilterBar
        filters={{ ...defaultFilters, fromLap: 30, toLap: 10 }}
        totalLaps={57}
        filteredCount={0}
        validation={{ isValid: false, errorMessage: 'Start lap (30) cannot be greater than end lap (10).' }}
        onUpdateFilters={vi.fn()}
        onResetFilters={onReset}
      />,
    )

    const alert = screen.getByRole('alert')
    expect(alert).toHaveTextContent(/cannot be greater/i)

    fireEvent.click(screen.getByRole('button', { name: /Fix Range/i }))
    expect(onReset).toHaveBeenCalledOnce()
  })
})
