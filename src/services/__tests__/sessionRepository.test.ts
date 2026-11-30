import { describe, it, expect } from 'vitest'
import { defaultSessionRepository } from '../sessionRepository'

describe('MultiSessionRepository', () => {
  it('lists available sessions with circuit and country metadata', () => {
    const sessions = defaultSessionRepository.listAvailableSessions()
    expect(sessions.length).toBeGreaterThanOrEqual(3)

    const keys = sessions.map((s) => s.key)
    expect(keys).toContain('9472') // Bahrain
    expect(keys).toContain('9480') // Jeddah
    expect(keys).toContain('9488') // Melbourne
  })

  it('loads valid session telemetry data for each supported session key', async () => {
    const bahrain = await defaultSessionRepository.getSession('9472')
    expect(bahrain.metadata.sessionName).toContain('Bahrain')
    expect(bahrain.metadata.totalLaps).toBe(57)
    expect(bahrain.laps['VER']).toBeDefined()

    const jeddah = await defaultSessionRepository.getSession('9480')
    expect(jeddah.metadata.sessionName).toContain('Saudi Arabian')
    expect(jeddah.metadata.totalLaps).toBe(50)
    expect(jeddah.laps['LEC']).toBeDefined()

    const melbourne = await defaultSessionRepository.getSession('9488')
    expect(melbourne.metadata.sessionName).toContain('Australian')
    expect(melbourne.metadata.totalLaps).toBe(58)
    expect(melbourne.laps['SAI']).toBeDefined()
  })

  it('falls back gracefully to default session for an unknown session key', async () => {
    const fallback = await defaultSessionRepository.getSession('unknown-key-9999')
    expect(fallback.metadata.sessionKey).toBe('9472')
  })
})
