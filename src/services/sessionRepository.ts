import type { DriverInfo, RawLap, SessionData, TyreCompound } from '@/domain/types'
import calendarData from '@/fixtures/calendar.json'
import driversData from '@/fixtures/drivers.json'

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
  baseLapMs?: number
}

export interface SessionRepository {
  listAvailableSessions(yearFilter?: number | 'ALL'): SessionOption[]
  getSession(sessionKey: string): Promise<SessionData>
}

const DRIVER_PACE_OFFSETS: Record<string, number> = {
  VER: 0,
  NOR: 180,
  LEC: 220,
  PIA: 310,
  SAI: 330,
  RUS: 350,
  HAM: 370,
  PER: 550,
  ALO: 620,
  HUL: 820,
  TSU: 890,
  GAS: 920,
  STR: 980,
  OCO: 950,
  MAG: 1100,
  ALB: 1050,
  RIC: 1020,
  BEA: 1120,
  COL: 1150,
  LAW: 1080,
  BOT: 1350,
  ZHO: 1420,
}

function buildDeterministicLaps(
  driverCode: string,
  totalLaps: number,
  baseLapMs: number,
  offsetMs: number,
): RawLap[] {
  const laps: RawLap[] = []
  const pitLap1 = Math.floor(totalLaps * 0.36)
  const pitLap2 = Math.floor(totalLaps * 0.70)
  let tyreAge = 1
  let compound: TyreCompound = 'MEDIUM'

  for (let lap = 1; lap <= totalLaps; lap++) {
    const isPitIn = lap === pitLap1 || lap === pitLap2
    const isPitOut = lap === pitLap1 + 1 || lap === pitLap2 + 1

    if (lap === pitLap1 + 1) {
      tyreAge = 1
      compound = 'HARD'
    } else if (lap === pitLap2 + 1) {
      tyreAge = 1
      compound = 'SOFT'
    }

    let duration: number
    if (lap === 1) {
      duration = baseLapMs + 2500 + offsetMs
    } else if (isPitIn) {
      duration = baseLapMs + 21000 + offsetMs
    } else if (isPitOut) {
      duration = baseLapMs + 5200 + offsetMs
    } else {
      const deg = tyreAge * (compound === 'SOFT' ? 60 : 38)
      duration = baseLapMs + offsetMs + deg + Math.floor(Math.sin(lap * 0.7) * 140)
    }

    const s1 = Math.round(duration * 0.312)
    const s2 = Math.round(duration * 0.430)
    const s3 = duration - s1 - s2

    laps.push({
      lapNumber: lap,
      driverCode,
      lapDurationMs: duration,
      sectors: { sector1Ms: s1, sector2Ms: s2, sector3Ms: s3 },
      isPitInLap: isPitIn,
      isPitOutLap: isPitOut,
      compound,
      tyreAgeLaps: tyreAge,
      flagStatus: 'GREEN',
    })

    tyreAge++
  }

  return laps
}

export class MultiSessionRepository implements SessionRepository {
  private static readonly CALENDAR = calendarData.races as SessionOption[]
  private static readonly DRIVERS = driversData.drivers as DriverInfo[]

  listAvailableSessions(yearFilter: number | 'ALL' = 'ALL'): SessionOption[] {
    if (yearFilter === 'ALL') {
      return MultiSessionRepository.CALENDAR
    }
    return MultiSessionRepository.CALENDAR.filter((r) => r.year === yearFilter)
  }

  async getSession(sessionKey: string): Promise<SessionData> {
    const race =
      MultiSessionRepository.CALENDAR.find((r) => r.sessionKey === sessionKey) ??
      MultiSessionRepository.CALENDAR.find((r) => r.sessionKey === '9472') ??
      MultiSessionRepository.CALENDAR[0]!

    const baseLapMs = race.baseLapMs ?? 90000
    const laps: Record<string, RawLap[]> = {}

    for (const driver of MultiSessionRepository.DRIVERS) {
      const offset = DRIVER_PACE_OFFSETS[driver.code] ?? 1000
      laps[driver.code] = buildDeterministicLaps(driver.code, race.totalLaps, baseLapMs, offset)
    }

    return {
      metadata: {
        sessionKey: race.sessionKey,
        sessionName: `${race.year} ${race.name} - Race`,
        circuitName: race.circuit,
        year: race.year,
        totalLaps: race.totalLaps,
        sourceAttribution: 'Sample Telemetry Archive (2023–2026 Full 22-Driver Grid)',
        retrievedAt: '2026-12-01',
        dataQualityNote:
          'Deterministic sample lap & sector dataset modeled for offline reliability; tyre degradation slopes are linear estimates.',
        drivers: MultiSessionRepository.DRIVERS,
      },
      laps,
    }
  }
}

export const defaultSessionRepository = new MultiSessionRepository()
