import { describe, it, expect } from 'vitest'
import { defaultSessionRepository } from '../sessionRepository'

describe('MultiSessionRepository (2023–Present)', () => {
  it('lists all 46 races across 2023 and 2024 seasons', () => {
    const allSessions = defaultSessionRepository.listAvailableSessions('ALL')
    expect(allSessions.length).toBe(46)

    const sessions2024 = defaultSessionRepository.listAvailableSessions(2024)
    expect(sessions2024.length).toBe(24)

    const sessions2023 = defaultSessionRepository.listAvailableSessions(2023)
    expect(sessions2023.length).toBe(22)
  })

  it('loads valid session telemetry data for 2024 and 2023 Grand Prix races', async () => {
    // 2024 Bahrain
    const bahrain24 = await defaultSessionRepository.getSession('9472')
    expect(bahrain24.metadata.year).toBe(2024)
    expect(bahrain24.laps['VER']).toBeDefined()

    // 2023 Monaco
    const monaco23 = await defaultSessionRepository.getSession('7993')
    expect(monaco23.metadata.year).toBe(2023)
    expect(monaco23.metadata.sessionName).toContain('Monaco')
    expect(monaco23.laps['VER']).toBeDefined()
  })

  it('falls back gracefully to default session for an unknown session key', async () => {
    const fallback = await defaultSessionRepository.getSession('unknown-key-9999')
    expect(fallback.metadata.sessionKey).toBe('9472')
  })
})
