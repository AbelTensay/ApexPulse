import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { F1BeginnerGuide } from '../F1BeginnerGuide'

describe('F1BeginnerGuide Component', () => {
  it('renders collapsed guide initially and expands when clicked', () => {
    render(<F1BeginnerGuide />)

    expect(screen.getByText(/New to Formula 1 Telemetry\?/i)).toBeInTheDocument()
    expect(screen.queryByText(/Head-to-Head Delta/i)).not.toBeInTheDocument()

    // Click to expand
    const button = screen.getByRole('button', { name: /New to Formula 1 Telemetry/i })
    fireEvent.click(button)

    // Now all 4 guide cards should be visible
    expect(screen.getByText(/Head-to-Head Delta/i)).toBeInTheDocument()
    expect(screen.getByText(/Pirelli Tyre Compounds/i)).toBeInTheDocument()
    expect(screen.getByText(/Sectors & Purple Bests/i)).toBeInTheDocument()
    expect(screen.getByText(/Theoretical Best & Outliers/i)).toBeInTheDocument()
  })
})
