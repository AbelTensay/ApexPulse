import { describe, it, expect } from 'vitest'
import { defaultSessionRepository } from '../sessionRepository'

describe('MultiSessionRepository (2023–2026 Full F1 Universe)', () => {
  it('lists all 94 races across 2026, 2025, 2024, and 2023 seasons', () => {
    const allSessions = defaultSessionRepository.listAvailableSessions('ALL')
    expect(allSessions.length).toBe(94)

    expect(defaultSessionRepository.listAvailableSessions(2026).length).toBe(24)
    expect(defaultSessionRepository.listAvailableSessions(2025).length).toBe(24)
    expect(defaultSessionRepository.listAvailableSessions(2024).length).toBe(24)
    expect(defaultSessionRepository.listAvailableSessions(2023).length).toBe(22)
  })

  it('loads valid session telemetry data for 2026, 2025, 2024, and 2023 Grand Prix races with all 22 drivers', async () => {
    // 2026 Australia
    const melbourne26 = await defaultSessionRepository.getSession('11001')
    expect(melbourne26.metadata.year).toBe(2026)
    expect(melbourne26.metadata.drivers.length).toBe(22)
    expect(melbourne26.laps['VER']).toBeDefined()
    expect(melbourne26.laps['HAM']).toBeDefined()

    // 2025 Australia
    const melbourne25 = await defaultSessionRepository.getSession('10101')
    expect(melbourne25.metadata.year).toBe(2025)
    expect(melbourne25.metadata.drivers.length).toBe(22)

    // 2024 Bahrain
    const bahrain24 = await defaultSessionRepository.getSession('9472')
    expect(bahrain24.metadata.year).toBe(2024)
    expect(bahrain24.metadata.drivers.length).toBe(22)

    // 2023 Monaco
    const monaco23 = await defaultSessionRepository.getSession('7993')
    expect(monaco23.metadata.year).toBe(2023)
    expect(monaco23.metadata.sessionName).toContain('Monaco')
  })

  it('falls back gracefully to default session for an unknown session key', async () => {
    const fallback = await defaultSessionRepository.getSession('unknown-key-9999')
    expect(fallback.metadata.sessionKey).toBe('9472')
  })
})
