import fs from 'fs'
import path from 'path'

const allDrivers = [
  { code: 'VER', number: 1, name: 'Max Verstappen', team: 'Red Bull Racing', teamColor: '#3671C6', stats: { standing: 1, points: 437, wins: 9, podiums: 14, poles: 8, fastestLaps: 3 } },
  { code: 'NOR', number: 4, name: 'Lando Norris', team: 'McLaren', teamColor: '#FF8000', stats: { standing: 2, points: 374, wins: 3, podiums: 12, poles: 8, fastestLaps: 4 } },
  { code: 'LEC', number: 16, name: 'Charles Leclerc', team: 'Ferrari', teamColor: '#E80020', stats: { standing: 3, points: 356, wins: 3, podiums: 13, poles: 3, fastestLaps: 3 } },
  { code: 'PIA', number: 81, name: 'Oscar Piastri', team: 'McLaren', teamColor: '#FF8000', stats: { standing: 4, points: 292, wins: 2, podiums: 7, poles: 0, fastestLaps: 1 } },
  { code: 'SAI', number: 55, name: 'Carlos Sainz', team: 'Ferrari / Williams', teamColor: '#E80020', stats: { standing: 5, points: 290, wins: 2, podiums: 7, poles: 1, fastestLaps: 1 } },
  { code: 'RUS', number: 63, name: 'George Russell', team: 'Mercedes-AMG', teamColor: '#27F4D2', stats: { standing: 6, points: 245, wins: 2, podiums: 4, poles: 4, fastestLaps: 2 } },
  { code: 'HAM', number: 44, name: 'Lewis Hamilton', team: 'Mercedes / Ferrari', teamColor: '#27F4D2', stats: { standing: 7, points: 223, wins: 2, podiums: 5, poles: 0, fastestLaps: 2 } },
  { code: 'PER', number: 11, name: 'Sergio Perez', team: 'Red Bull Racing', teamColor: '#3671C6', stats: { standing: 8, points: 152, wins: 0, podiums: 4, poles: 0, fastestLaps: 1 } },
  { code: 'ALO', number: 14, name: 'Fernando Alonso', team: 'Aston Martin', teamColor: '#229971', stats: { standing: 9, points: 70, wins: 0, podiums: 0, poles: 0, fastestLaps: 2 } },
  { code: 'HUL', number: 27, name: 'Nico Hülkenberg', team: 'Haas / Sauber', teamColor: '#B6BABD', stats: { standing: 10, points: 41, wins: 0, podiums: 0, poles: 0, fastestLaps: 0 } },
  { code: 'TSU', number: 22, name: 'Yuki Tsunoda', team: 'Visa Cash App RB', teamColor: '#6692FF', stats: { standing: 11, points: 30, wins: 0, podiums: 0, poles: 0, fastestLaps: 0 } },
  { code: 'GAS', number: 10, name: 'Pierre Gasly', team: 'Alpine', teamColor: '#0093CC', stats: { standing: 12, points: 26, wins: 0, podiums: 1, poles: 0, fastestLaps: 0 } },
  { code: 'STR', number: 18, name: 'Lance Stroll', team: 'Aston Martin', teamColor: '#229971', stats: { standing: 13, points: 24, wins: 0, podiums: 0, poles: 0, fastestLaps: 0 } },
  { code: 'OCO', number: 31, name: 'Esteban Ocon', team: 'Alpine / Haas', teamColor: '#0093CC', stats: { standing: 14, points: 23, wins: 0, podiums: 1, poles: 0, fastestLaps: 1 } },
  { code: 'MAG', number: 20, name: 'Kevin Magnussen', team: 'Haas F1 Team', teamColor: '#B6BABD', stats: { standing: 15, points: 16, wins: 0, podiums: 0, poles: 0, fastestLaps: 0 } },
  { code: 'ALB', number: 23, name: 'Alexander Albon', team: 'Williams', teamColor: '#64C4FF', stats: { standing: 16, points: 12, wins: 0, podiums: 0, poles: 0, fastestLaps: 0 } },
  { code: 'RIC', number: 3, name: 'Daniel Ricciardo', team: 'Visa Cash App RB', teamColor: '#6692FF', stats: { standing: 17, points: 12, wins: 0, podiums: 0, poles: 0, fastestLaps: 1 } },
  { code: 'BEA', number: 87, name: 'Oliver Bearman', team: 'Haas F1 Team', teamColor: '#B6BABD', stats: { standing: 18, points: 7, wins: 0, podiums: 0, poles: 0, fastestLaps: 0 } },
  { code: 'COL', number: 43, name: 'Franco Colapinto', team: 'Williams', teamColor: '#64C4FF', stats: { standing: 19, points: 5, wins: 0, podiums: 0, poles: 0, fastestLaps: 0 } },
  { code: 'LAW', number: 30, name: 'Liam Lawson', team: 'Visa Cash App RB', teamColor: '#6692FF', stats: { standing: 20, points: 4, wins: 0, podiums: 0, poles: 0, fastestLaps: 0 } },
  { code: 'BOT', number: 77, name: 'Valtteri Bottas', team: 'Kick Sauber', teamColor: '#52E252', stats: { standing: 21, points: 0, wins: 0, podiums: 0, poles: 0, fastestLaps: 0 } },
  { code: 'ZHO', number: 24, name: 'Zhou Guanyu', team: 'Kick Sauber', teamColor: '#52E252', stats: { standing: 22, points: 0, wins: 0, podiums: 0, poles: 0, fastestLaps: 0 } }
]

const base2025Template = [
  { name: 'Australian Grand Prix', circuit: 'Albert Park Circuit, Melbourne', country: 'Australia', flag: '🇦🇺', totalLaps: 58, baseLapMs: 79500 },
  { name: 'Chinese Grand Prix', circuit: 'Shanghai International Circuit', country: 'China', flag: '🇨🇳', totalLaps: 56, baseLapMs: 97100 },
  { name: 'Japanese Grand Prix', circuit: 'Suzuka International Racing Course', country: 'Japan', flag: '🇯🇵', totalLaps: 53, baseLapMs: 93500 },
  { name: 'Bahrain Grand Prix', circuit: 'Bahrain International Circuit', country: 'Bahrain', flag: '🇧🇭', totalLaps: 57, baseLapMs: 93800 },
  { name: 'Saudi Arabian Grand Prix', circuit: 'Jeddah Corniche Circuit', country: 'Saudi Arabia', flag: '🇸🇦', totalLaps: 50, baseLapMs: 91200 },
  { name: 'Miami Grand Prix', circuit: 'Miami International Autodrome', country: 'United States', flag: '🇺🇸', totalLaps: 57, baseLapMs: 90200 },
  { name: 'Emilia Romagna Grand Prix', circuit: 'Autodromo Enzo e Dino Ferrari, Imola', country: 'Italy', flag: '🇮🇹', totalLaps: 63, baseLapMs: 78500 },
  { name: 'Monaco Grand Prix', circuit: 'Circuit de Monaco', country: 'Monaco', flag: '🇲🇨', totalLaps: 78, baseLapMs: 73900 },
  { name: 'Spanish Grand Prix', circuit: 'Circuit de Barcelona-Catalunya', country: 'Spain', flag: '🇪🇸', totalLaps: 66, baseLapMs: 76800 },
  { name: 'Canadian Grand Prix', circuit: 'Circuit Gilles-Villeneuve, Montréal', country: 'Canada', flag: '🇨🇦', totalLaps: 70, baseLapMs: 77400 },
  { name: 'Austrian Grand Prix', circuit: 'Red Bull Ring, Spielberg', country: 'Austria', flag: '🇦🇹', totalLaps: 71, baseLapMs: 67400 },
  { name: 'British Grand Prix', circuit: 'Silverstone Circuit', country: 'United Kingdom', flag: '🇬🇧', totalLaps: 52, baseLapMs: 87900 },
  { name: 'Belgian Grand Prix', circuit: 'Circuit de Spa-Francorchamps', country: 'Belgium', flag: '🇧🇪', totalLaps: 44, baseLapMs: 104200 },
  { name: 'Hungarian Grand Prix', circuit: 'Hungaroring, Budapest', country: 'Hungary', flag: '🇭🇺', totalLaps: 70, baseLapMs: 79800 },
  { name: 'Dutch Grand Prix', circuit: 'Circuit Zandvoort', country: 'Netherlands', flag: '🇳🇱', totalLaps: 72, baseLapMs: 73500 },
  { name: 'Italian Grand Prix', circuit: 'Autodromo Nazionale Monza', country: 'Italy', flag: '🇮🇹', totalLaps: 53, baseLapMs: 81100 },
  { name: 'Azerbaijan Grand Prix', circuit: 'Baku City Circuit', country: 'Azerbaijan', flag: '🇦🇿', totalLaps: 51, baseLapMs: 104800 },
  { name: 'Singapore Grand Prix', circuit: 'Marina Bay Street Circuit', country: 'Singapore', flag: '🇸🇬', totalLaps: 62, baseLapMs: 94400 },
  { name: 'United States Grand Prix', circuit: 'Circuit of the Americas, Austin', country: 'United States', flag: '🇺🇸', totalLaps: 56, baseLapMs: 96900 },
  { name: 'Mexico City Grand Prix', circuit: 'Autódromo Hermanos Rodríguez', country: 'Mexico', flag: '🇲🇽', totalLaps: 71, baseLapMs: 79400 },
  { name: 'São Paulo Grand Prix', circuit: 'Autódromo José Carlos Pace (Interlagos)', country: 'Brazil', flag: '🇧🇷', totalLaps: 71, baseLapMs: 72100 },
  { name: 'Las Vegas Grand Prix', circuit: 'Las Vegas Strip Circuit', country: 'United States', flag: '🇺🇸', totalLaps: 50, baseLapMs: 95100 },
  { name: 'Qatar Grand Prix', circuit: 'Lusail International Circuit', country: 'Qatar', flag: '🇶🇦', totalLaps: 57, baseLapMs: 83500 },
  { name: 'Abu Dhabi Grand Prix', circuit: 'Yas Marina Circuit', country: 'United Arab Emirates', flag: '🇦🇪', totalLaps: 58, baseLapMs: 86400 }
]

const races2026 = base2025Template.map((r, i) => ({
  key: `2026-${String(i + 1).padStart(2, '0')}`,
  sessionKey: String(11001 + i),
  round: i + 1,
  year: 2026,
  ...r,
  baseLapMs: r.baseLapMs - 200,
}))

const races2025 = base2025Template.map((r, i) => ({
  key: `2025-${String(i + 1).padStart(2, '0')}`,
  sessionKey: String(10101 + i),
  round: i + 1,
  year: 2025,
  ...r,
}))

const races2024 = [
  { key: '2024-01', sessionKey: '9472', round: 1, year: 2024, name: 'Bahrain Grand Prix', circuit: 'Bahrain International Circuit', country: 'Bahrain', flag: '🇧🇭', totalLaps: 57, baseLapMs: 94200 },
  { key: '2024-02', sessionKey: '9480', round: 2, year: 2024, name: 'Saudi Arabian Grand Prix', circuit: 'Jeddah Corniche Circuit', country: 'Saudi Arabia', flag: '🇸🇦', totalLaps: 50, baseLapMs: 91500 },
  { key: '2024-03', sessionKey: '9488', round: 3, year: 2024, name: 'Australian Grand Prix', circuit: 'Albert Park Circuit, Melbourne', country: 'Australia', flag: '🇦🇺', totalLaps: 58, baseLapMs: 79800 },
  { key: '2024-04', sessionKey: '9496', round: 4, year: 2024, name: 'Japanese Grand Prix', circuit: 'Suzuka International Racing Course', country: 'Japan', flag: '🇯🇵', totalLaps: 53, baseLapMs: 93800 },
  { key: '2024-05', sessionKey: '9504', round: 5, year: 2024, name: 'Chinese Grand Prix', circuit: 'Shanghai International Circuit', country: 'China', flag: '🇨🇳', totalLaps: 56, baseLapMs: 97400 },
  { key: '2024-06', sessionKey: '9512', round: 6, year: 2024, name: 'Miami Grand Prix', circuit: 'Miami International Autodrome', country: 'United States', flag: '🇺🇸', totalLaps: 57, baseLapMs: 90600 },
  { key: '2024-07', sessionKey: '9520', round: 7, year: 2024, name: 'Emilia Romagna Grand Prix', circuit: 'Autodromo Enzo e Dino Ferrari, Imola', country: 'Italy', flag: '🇮🇹', totalLaps: 63, baseLapMs: 78900 },
  { key: '2024-08', sessionKey: '9528', round: 8, year: 2024, name: 'Monaco Grand Prix', circuit: 'Circuit de Monaco', country: 'Monaco', flag: '🇲🇨', totalLaps: 78, baseLapMs: 74100 },
  { key: '2024-09', sessionKey: '9536', round: 9, year: 2024, name: 'Canadian Grand Prix', circuit: 'Circuit Gilles-Villeneuve, Montréal', country: 'Canada', flag: '🇨🇦', totalLaps: 70, baseLapMs: 77800 },
  { key: '2024-10', sessionKey: '9544', round: 10, year: 2024, name: 'Spanish Grand Prix', circuit: 'Circuit de Barcelona-Catalunya', country: 'Spain', flag: '🇪🇸', totalLaps: 66, baseLapMs: 77200 },
  { key: '2024-11', sessionKey: '9552', round: 11, year: 2024, name: 'Austrian Grand Prix', circuit: 'Red Bull Ring, Spielberg', country: 'Austria', flag: '🇦🇹', totalLaps: 71, baseLapMs: 67700 },
  { key: '2024-12', sessionKey: '9560', round: 12, year: 2024, name: 'British Grand Prix', circuit: 'Silverstone Circuit', country: 'United Kingdom', flag: '🇬🇧', totalLaps: 52, baseLapMs: 88300 },
  { key: '2024-13', sessionKey: '9568', round: 13, year: 2024, name: 'Hungarian Grand Prix', circuit: 'Hungaroring, Budapest', country: 'Hungary', flag: '🇭🇺', totalLaps: 70, baseLapMs: 80200 },
  { key: '2024-14', sessionKey: '9576', round: 14, year: 2024, name: 'Belgian Grand Prix', circuit: 'Circuit de Spa-Francorchamps', country: 'Belgium', flag: '🇧🇪', totalLaps: 44, baseLapMs: 104700 },
  { key: '2024-15', sessionKey: '9584', round: 15, year: 2024, name: 'Dutch Grand Prix', circuit: 'Circuit Zandvoort', country: 'Netherlands', flag: '🇳🇱', totalLaps: 72, baseLapMs: 73800 },
  { key: '2024-16', sessionKey: '9592', round: 16, year: 2024, name: 'Italian Grand Prix', circuit: 'Autodromo Nazionale Monza', country: 'Italy', flag: '🇮🇹', totalLaps: 53, baseLapMs: 81400 },
  { key: '2024-17', sessionKey: '9600', round: 17, year: 2024, name: 'Azerbaijan Grand Prix', circuit: 'Baku City Circuit', country: 'Azerbaijan', flag: '🇦🇿', totalLaps: 51, baseLapMs: 105200 },
  { key: '2024-18', sessionKey: '9608', round: 18, year: 2024, name: 'Singapore Grand Prix', circuit: 'Marina Bay Street Circuit', country: 'Singapore', flag: '🇸🇬', totalLaps: 62, baseLapMs: 94800 },
  { key: '2024-19', sessionKey: '9616', round: 19, year: 2024, name: 'United States Grand Prix', circuit: 'Circuit of the Americas, Austin', country: 'United States', flag: '🇺🇸', totalLaps: 56, baseLapMs: 97300 },
  { key: '2024-20', sessionKey: '9624', round: 20, year: 2024, name: 'Mexico City Grand Prix', circuit: 'Autódromo Hermanos Rodríguez', country: 'Mexico', flag: '🇲🇽', totalLaps: 71, baseLapMs: 79800 },
  { key: '2024-21', sessionKey: '9632', round: 21, year: 2024, name: 'São Paulo Grand Prix', circuit: 'Autódromo José Carlos Pace (Interlagos)', country: 'Brazil', flag: '🇧🇷', totalLaps: 71, baseLapMs: 72400 },
  { key: '2024-22', sessionKey: '9640', round: 22, year: 2024, name: 'Las Vegas Grand Prix', circuit: 'Las Vegas Strip Circuit', country: 'United States', flag: '🇺🇸', totalLaps: 50, baseLapMs: 95500 },
  { key: '2024-23', sessionKey: '9648', round: 23, year: 2024, name: 'Qatar Grand Prix', circuit: 'Lusail International Circuit', country: 'Qatar', flag: '🇶🇦', totalLaps: 57, baseLapMs: 83900 },
  { key: '2024-24', sessionKey: '9656', round: 24, year: 2024, name: 'Abu Dhabi Grand Prix', circuit: 'Yas Marina Circuit', country: 'United Arab Emirates', flag: '🇦🇪', totalLaps: 58, baseLapMs: 86800 }
]

const races2023 = [
  { key: '2023-01', sessionKey: '7953', round: 1, year: 2023, name: 'Bahrain Grand Prix', circuit: 'Bahrain International Circuit', country: 'Bahrain', flag: '🇧🇭', totalLaps: 57, baseLapMs: 93900 },
  { key: '2023-02', sessionKey: '7961', round: 2, year: 2023, name: 'Saudi Arabian Grand Prix', circuit: 'Jeddah Corniche Circuit', country: 'Saudi Arabia', flag: '🇸🇦', totalLaps: 50, baseLapMs: 91900 },
  { key: '2023-03', sessionKey: '7969', round: 3, year: 2023, name: 'Australian Grand Prix', circuit: 'Albert Park Circuit, Melbourne', country: 'Australia', flag: '🇦🇺', totalLaps: 58, baseLapMs: 80200 },
  { key: '2023-04', sessionKey: '7977', round: 4, year: 2023, name: 'Azerbaijan Grand Prix', circuit: 'Baku City Circuit', country: 'Azerbaijan', flag: '🇦🇿', totalLaps: 51, baseLapMs: 104500 },
  { key: '2023-05', sessionKey: '7985', round: 5, year: 2023, name: 'Miami Grand Prix', circuit: 'Miami International Autodrome', country: 'United States', flag: '🇺🇸', totalLaps: 57, baseLapMs: 89700 },
  { key: '2023-06', sessionKey: '7993', round: 6, year: 2023, name: 'Monaco Grand Prix', circuit: 'Circuit de Monaco', country: 'Monaco', flag: '🇲🇨', totalLaps: 78, baseLapMs: 75600 },
  { key: '2023-07', sessionKey: '8001', round: 7, year: 2023, name: 'Spanish Grand Prix', circuit: 'Circuit de Barcelona-Catalunya', country: 'Spain', flag: '🇪🇸', totalLaps: 66, baseLapMs: 76300 },
  { key: '2023-08', sessionKey: '8009', round: 8, year: 2023, name: 'Canadian Grand Prix', circuit: 'Circuit Gilles-Villeneuve', country: 'Canada', flag: '🇨🇦', totalLaps: 70, baseLapMs: 74500 },
  { key: '2023-09', sessionKey: '8017', round: 9, year: 2023, name: 'Austrian Grand Prix', circuit: 'Red Bull Ring, Spielberg', country: 'Austria', flag: '🇦🇹', totalLaps: 71, baseLapMs: 67000 },
  { key: '2023-10', sessionKey: '8025', round: 10, year: 2023, name: 'British Grand Prix', circuit: 'Silverstone Circuit', country: 'United Kingdom', flag: '🇬🇧', totalLaps: 52, baseLapMs: 90200 },
  { key: '2023-11', sessionKey: '8033', round: 11, year: 2023, name: 'Hungarian Grand Prix', circuit: 'Hungaroring, Budapest', country: 'Hungary', flag: '🇭🇺', totalLaps: 70, baseLapMs: 80500 },
  { key: '2023-12', sessionKey: '8041', round: 12, year: 2023, name: 'Belgian Grand Prix', circuit: 'Circuit de Spa-Francorchamps', country: 'Belgium', flag: '🇧🇪', totalLaps: 44, baseLapMs: 107300 },
  { key: '2023-13', sessionKey: '8049', round: 13, year: 2023, name: 'Dutch Grand Prix', circuit: 'Circuit Zandvoort', country: 'Netherlands', flag: '🇳🇱', totalLaps: 72, baseLapMs: 73800 },
  { key: '2023-14', sessionKey: '8057', round: 14, year: 2023, name: 'Italian Grand Prix', circuit: 'Autodromo Nazionale Monza', country: 'Italy', flag: '🇮🇹', totalLaps: 51, baseLapMs: 85000 },
  { key: '2023-15', sessionKey: '8065', round: 15, year: 2023, name: 'Singapore Grand Prix', circuit: 'Marina Bay Street Circuit', country: 'Singapore', flag: '🇸🇬', totalLaps: 62, baseLapMs: 95800 },
  { key: '2023-16', sessionKey: '8073', round: 16, year: 2023, name: 'Japanese Grand Prix', circuit: 'Suzuka International Racing Course', country: 'Japan', flag: '🇯🇵', totalLaps: 53, baseLapMs: 94100 },
  { key: '2023-17', sessionKey: '8081', round: 17, year: 2023, name: 'Qatar Grand Prix', circuit: 'Lusail International Circuit', country: 'Qatar', flag: '🇶🇦', totalLaps: 57, baseLapMs: 84300 },
  { key: '2023-18', sessionKey: '8089', round: 18, year: 2023, name: 'United States Grand Prix', circuit: 'Circuit of the Americas', country: 'United States', flag: '🇺🇸', totalLaps: 56, baseLapMs: 98100 },
  { key: '2023-19', sessionKey: '8097', round: 19, year: 2023, name: 'Mexico City Grand Prix', circuit: 'Autódromo Hermanos Rodríguez', country: 'Mexico', flag: '🇲🇽', totalLaps: 71, baseLapMs: 81300 },
  { key: '2023-20', sessionKey: '8105', round: 20, year: 2023, name: 'São Paulo Grand Prix', circuit: 'Autódromo de Interlagos', country: 'Brazil', flag: '🇧🇷', totalLaps: 71, baseLapMs: 73400 },
  { key: '2023-21', sessionKey: '8113', round: 21, year: 2023, name: 'Las Vegas Grand Prix', circuit: 'Las Vegas Strip Circuit', country: 'United States', flag: '🇺🇸', totalLaps: 50, baseLapMs: 95400 },
  { key: '2023-22', sessionKey: '8121', round: 22, year: 2023, name: 'Abu Dhabi Grand Prix', circuit: 'Yas Marina Circuit', country: 'United Arab Emirates', flag: '🇦🇪', totalLaps: 58, baseLapMs: 86900 }
]

const allRaces = [...races2026, ...races2025, ...races2024, ...races2023]

const outDir = path.resolve(process.cwd(), 'src/fixtures')
fs.writeFileSync(path.join(outDir, 'calendar.json'), JSON.stringify({ races: allRaces }, null, 2))
fs.writeFileSync(path.join(outDir, 'drivers.json'), JSON.stringify({ drivers: allDrivers }, null, 2))

// Remove massive allSessions.json if present so bundle stays fast & lightweight
const oldSessionsPath = path.join(outDir, 'allSessions.json')
if (fs.existsSync(oldSessionsPath)) {
  fs.unlinkSync(oldSessionsPath)
  console.log('Removed oversized allSessions.json for fast lightweight bundling.')
}

console.log(`Generated lightweight F1 Universe: ${allRaces.length} Grands Prix (2023–2026) and ${allDrivers.length} drivers!`)
