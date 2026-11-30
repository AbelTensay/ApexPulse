export type Milliseconds = number
export type LapNumber = number
export type DriverCode = string

export type TyreCompound = 'SOFT' | 'MEDIUM' | 'HARD' | 'INTERMEDIATE' | 'WET' | 'UNKNOWN'
export type FlagStatus = 'GREEN' | 'YELLOW' | 'SC' | 'VSC' | 'RED'

export interface DriverSeasonStats {
  points: number
  wins: number
  podiums: number
  poles: number
  fastestLaps: number
  standing: number
}

export interface DriverInfo {
  code: DriverCode
  number: number
  name: string
  team: string
  teamColor: string // hex code, e.g. '#3671C6'
  stats?: DriverSeasonStats
}

export interface SectorTimes {
  sector1Ms: Milliseconds | null
  sector2Ms: Milliseconds | null
  sector3Ms: Milliseconds | null
}

export interface RawLap {
  lapNumber: LapNumber
  driverCode: DriverCode
  lapDurationMs: Milliseconds | null
  sectors: SectorTimes
  isPitInLap: boolean
  isPitOutLap: boolean
  compound: TyreCompound
  tyreAgeLaps: number
  flagStatus: FlagStatus
}

export interface SessionMetadata {
  sessionKey: string
  sessionName: string
  circuitName: string
  year: number
  totalLaps: number
  drivers: DriverInfo[]
  sourceAttribution: string
  retrievedAt?: string
  dataQualityNote?: string
}

export interface SessionFilterState {
  fromLap: number
  toLap: number
  compound: TyreCompound | 'ALL'
  onlyCleanLaps: boolean
  activeStintLabel?: string | null
}

export interface FilterValidationResult {
  isValid: boolean
  errorMessage: string | null
}

export interface SessionData {
  metadata: SessionMetadata
  laps: Record<DriverCode, RawLap[]>
}

export interface ComparisonLapRow {
  lapNumber: LapNumber
  driverALap: RawLap | null
  driverBLap: RawLap | null
  driverADurationMs: Milliseconds | null
  driverBDurationMs: Milliseconds | null
  formattedTimeA: string
  formattedTimeB: string
  deltaMs: Milliseconds | null // (Driver B time) - (Driver A time)
  formattedDelta: string
  fasterDriver: 'A' | 'B' | 'TIED' | null
  isCleanComparison: boolean
  cumulativeDeltaMs: Milliseconds | null
}

export interface StintSummary {
  stintNumber: number
  driverCode: DriverCode
  compound: TyreCompound
  startLap: LapNumber
  endLap: LapNumber
  totalLaps: number
  cleanLapsCount: number
  avgCleanPaceMs: Milliseconds | null
  degradationSlopeMsPerLap: number | null // linear regression slope: positive means lap times got slower
  fastestLapMs: Milliseconds | null
}

export interface SectorBests {
  bestS1Ms: Milliseconds | null
  bestS1Lap: LapNumber | null
  bestS2Ms: Milliseconds | null
  bestS2Lap: LapNumber | null
  bestS3Ms: Milliseconds | null
  bestS3Lap: LapNumber | null
  theoreticalBestLapMs: Milliseconds | null
  actualFastestLapMs: Milliseconds | null
  potentialDeltaMs: Milliseconds | null // (actual - theoretical)
}

export interface DriverSectorProfile {
  driverCode: DriverCode
  bests: SectorBests
  avgCleanS1Ms: Milliseconds | null
  avgCleanS2Ms: Milliseconds | null
  avgCleanS3Ms: Milliseconds | null
}

export interface SectorComparisonSummary {
  driverA: DriverSectorProfile
  driverB: DriverSectorProfile
  overallBestS1: { ms: Milliseconds; driverCode: DriverCode; lap: LapNumber } | null
  overallBestS2: { ms: Milliseconds; driverCode: DriverCode; lap: LapNumber } | null
  overallBestS3: { ms: Milliseconds; driverCode: DriverCode; lap: LapNumber } | null
  overallTheoreticalBestMs: Milliseconds | null
  avgSectorDeltasMs: {
    s1: Milliseconds | null // B - A: positive = A faster in S1
    s2: Milliseconds | null // B - A: positive = A faster in S2
    s3: Milliseconds | null // B - A: positive = A faster in S3
  }
}

export interface SessionComparisonResult {
  driverA: DriverInfo
  driverB: DriverInfo
  rows: ComparisonLapRow[]
  fastestLapA: { lapNumber: LapNumber; durationMs: Milliseconds } | null
  fastestLapB: { lapNumber: LapNumber; durationMs: Milliseconds } | null
  cleanLapsCount: number
  avgCleanDeltaMs: Milliseconds | null
  stintsA: StintSummary[]
  stintsB: StintSummary[]
  sectorSummary: SectorComparisonSummary
}
