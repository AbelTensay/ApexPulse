import type { SessionData } from '@/domain/types'
import bahrainData from '@/fixtures/bahrain2024.json'
import jeddahData from '@/fixtures/jeddah2024.json'
import melbourneData from '@/fixtures/melbourne2024.json'

export interface SessionOption {
  key: string
  name: string
  circuit: string
  country: string
  year: number
  totalLaps: number
}

export interface SessionRepository {
  listAvailableSessions(): SessionOption[]
  getSession(sessionKey: string): Promise<SessionData>
}

export class MultiSessionRepository implements SessionRepository {
  private static readonly SESSIONS_MAP: Record<string, SessionData> = {
    '9472': bahrainData as unknown as SessionData,
    '9480': jeddahData as unknown as SessionData,
    '9488': melbourneData as unknown as SessionData,
  }

  listAvailableSessions(): SessionOption[] {
    return [
      {
        key: '9472',
        name: '2024 Bahrain Grand Prix',
        circuit: 'Bahrain International Circuit',
        country: 'Bahrain 🇧🇭',
        year: 2024,
        totalLaps: 57,
      },
      {
        key: '9480',
        name: '2024 Saudi Arabian Grand Prix',
        circuit: 'Jeddah Corniche Circuit',
        country: 'Saudi Arabia 🇸🇦',
        year: 2024,
        totalLaps: 50,
      },
      {
        key: '9488',
        name: '2024 Australian Grand Prix',
        circuit: 'Albert Park Circuit, Melbourne',
        country: 'Australia 🇦🇺',
        year: 2024,
        totalLaps: 58,
      },
    ]
  }

  async getSession(sessionKey: string): Promise<SessionData> {
    const session = MultiSessionRepository.SESSIONS_MAP[sessionKey]
    if (session) {
      return session
    }

    // Default fallback to Bahrain if unknown key requested
    const defaultSession = MultiSessionRepository.SESSIONS_MAP['9472']
    if (!defaultSession) {
      throw new Error(`Session ${sessionKey} not found and default session unavailable`)
    }
    return defaultSession
  }
}

export const defaultSessionRepository = new MultiSessionRepository()
