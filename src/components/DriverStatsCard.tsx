import React from 'react'
import type { DriverInfo } from '@/domain/types'
import { Trophy, Award, Flag, Zap, Crown } from 'lucide-react'

interface DriverStatsCardProps {
  driverA: DriverInfo
  driverB: DriverInfo
}

export const DriverStatsCard: React.FC<DriverStatsCardProps> = ({ driverA, driverB }) => {
  const statsA = driverA.stats
  const statsB = driverB.stats

  if (!statsA || !statsB) return null

  const statItems = [
    {
      label: 'Championship Standing',
      valA: `P${statsA.standing}`,
      valB: `P${statsB.standing}`,
      numA: 25 - statsA.standing, // higher is better
      numB: 25 - statsB.standing,
      icon: Crown,
      format: (val: string) => val,
    },
    {
      label: 'Championship Points',
      valA: `${statsA.points} pts`,
      valB: `${statsB.points} pts`,
      numA: statsA.points,
      numB: statsB.points,
      icon: Trophy,
      format: (val: string) => val,
    },
    {
      label: 'Grand Prix Wins',
      valA: `${statsA.wins}`,
      valB: `${statsB.wins}`,
      numA: statsA.wins,
      numB: statsB.wins,
      icon: Flag,
      format: (val: string) => `${val} Wins`,
    },
    {
      label: 'Podium Finishes',
      valA: `${statsA.podiums}`,
      valB: `${statsB.podiums}`,
      numA: statsA.podiums,
      numB: statsB.podiums,
      icon: Award,
      format: (val: string) => `${val} Podiums`,
    },
    {
      label: 'Pole Positions',
      valA: `${statsA.poles}`,
      valB: `${statsB.poles}`,
      numA: statsA.poles,
      numB: statsB.poles,
      icon: Zap,
      format: (val: string) => `${val} Poles`,
    },
  ]

  return (
    <div className="glass-panel rounded-2xl p-6 shadow-2xl space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-500/20 pb-3">
        <div>
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Trophy className="w-4 h-4 text-amber-400" />
            Season Head-to-Head Statistics
          </h3>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Official season championship standing, podium tally, and pole position battle.
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs font-bold">
          <span className="flex items-center gap-1.5" style={{ color: driverA.teamColor }}>
            ■ {driverA.name} ({driverA.code})
          </span>
          <span className="text-slate-500">vs</span>
          <span className="flex items-center gap-1.5" style={{ color: driverB.teamColor }}>
            ■ {driverB.name} ({driverB.code})
          </span>
        </div>
      </div>

      {/* Comparative Stat Rows */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5">
        {statItems.map((item) => {
          const Icon = item.icon
          const isLeadA = item.numA > item.numB
          const isLeadB = item.numB > item.numA
          const total = Math.max(1, item.numA + item.numB)
          const pctA = Math.round((item.numA / total) * 100)
          const pctB = 100 - pctA

          return (
            <div
              key={item.label}
              className="bg-slate-950/60 border border-sky-500/15 rounded-xl p-3.5 flex flex-col justify-between hover:border-sky-500/30 transition-all shadow-md"
            >
              <div>
                <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider truncate">
                    {item.label}
                  </span>
                  <Icon className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                </div>

                <div className="flex items-center justify-between font-mono font-black text-sm my-1">
                  <span
                    className={isLeadA ? 'text-white font-extrabold' : 'text-slate-400'}
                    style={isLeadA ? { color: driverA.teamColor } : {}}
                  >
                    {item.valA}
                  </span>
                  <span className="text-slate-600 text-[10px]">vs</span>
                  <span
                    className={isLeadB ? 'text-white font-extrabold' : 'text-slate-400'}
                    style={isLeadB ? { color: driverB.teamColor } : {}}
                  >
                    {item.valB}
                  </span>
                </div>
              </div>

              {/* Comparative Progress Bar */}
              <div className="w-full h-1.5 bg-slate-800 rounded-full flex overflow-hidden mt-3">
                <div
                  style={{ width: `${pctA}%`, backgroundColor: driverA.teamColor }}
                  className="h-full transition-all duration-500"
                />
                <div
                  style={{ width: `${pctB}%`, backgroundColor: driverB.teamColor }}
                  className="h-full transition-all duration-500"
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
