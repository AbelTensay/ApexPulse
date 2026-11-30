import type { SessionData } from '@/domain/types'
import calendarData from '@/fixtures/calendar.json'
import allSessionsData from '@/fixtures/allSessions.json'

export interface SessionOption {
  key: string
  sessionKey: string
  name: string
  circuit: string
  country: string
  flag: string
  year: number
  round: number
  totalLaps: number
}

export interface SessionRepository {
  listAvailableSessions(yearFilter?: number | 'ALL'): SessionOption[]
  getSession(sessionKey: string): Promise<SessionData>
}

export class MultiSessionRepository implements SessionRepository {
  private static readonly SESSIONS_MAP = allSessionsData as unknown as Record<string, SessionData>
  private static readonly CALENDAR = calendarData.races as SessionOption[]

  listAvailableSessions(yearFilter: number | 'ALL' = 'ALL'): SessionOption[] {
    if (yearFilter === 'ALL') {
      return MultiSessionRepository.CALENDAR
    }
    return MultiSessionRepository.CALENDAR.filter((r) => r.year === yearFilter)
  }

  async getSession(sessionKey: string): Promise<SessionData> {
    const session = MultiSessionRepository.SESSIONS_MAP[sessionKey]
    if (session) {
      return session
    }

    // Default fallback to 2024 Bahrain (9472) if unknown key requested
    const defaultSession = MultiSessionRepository.SESSIONS_MAP['9472']
    if (!defaultSession) {
      throw new Error(`Session ${sessionKey} not found and default session unavailable`)
    }
    return defaultSession
  }
}

export const defaultSessionRepository = new MultiSessionRepository()
