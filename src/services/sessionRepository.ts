import type { SessionData } from '@/domain/types'
import bahrainData from '@/fixtures/bahrain2024.json'

export interface SessionRepository {
  getSession(sessionKey: string): Promise<SessionData>
}

export class FixtureSessionRepository implements SessionRepository {
  async getSession(_sessionKey: string): Promise<SessionData> {
    // Return statically bundled fixture (typed SessionData)
    return bahrainData as unknown as SessionData
  }
}

export const defaultSessionRepository = new FixtureSessionRepository()
