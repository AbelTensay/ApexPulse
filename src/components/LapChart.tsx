import React, { useState } from 'react'
import ReactECharts from 'echarts-for-react'
import type { ComparisonLapRow, DriverInfo } from '@/domain/types'
import { formatLapTime } from '@/domain/formatters'
import { LineChart, Sliders } from 'lucide-react'

interface LapChartProps {
  rows: ComparisonLapRow[]
  driverA: DriverInfo
  driverB: DriverInfo
}

export const LapChart: React.FC<LapChartProps> = ({ rows, driverA, driverB }) => {
  const [filterPitLaps, setFilterPitLaps] = useState(true)

  // Filter or keep pit laps based on user preference
  const chartData = rows.map((r) => {
    const isPit =
      r.driverALap?.isPitInLap ||
      r.driverALap?.isPitOutLap ||
      r.driverBLap?.isPitInLap ||
      r.driverBLap?.isPitOutLap

    const durationA = filterPitLaps && isPit ? null : r.driverADurationMs
    const durationB = filterPitLaps && isPit ? null : r.driverBDurationMs

    return {
      lap: r.lapNumber,
      secA: durationA !== null ? durationA / 1000 : null,
      secB: durationB !== null ? durationB / 1000 : null,
      rawRow: r,
    }
  })

  const laps = chartData.map((d) => `L${d.lap}`)
  const seriesA = chartData.map((d) => d.secA)
  const seriesB = chartData.map((d) => d.secB)

  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      backgroundColor: '#18181b', // zinc-900
      borderColor: '#3f3f46', // zinc-700
      borderWidth: 1,
      textStyle: { color: '#f4f4f5', fontSize: 12 },
      formatter: (params: any) => {
        if (!params || !params.length) return ''
        const dataIndex = params[0].dataIndex
        const row = rows[dataIndex]
        if (!row) return ''

        return `
          <div class="font-sans text-xs">
            <div class="font-bold border-b border-zinc-700 pb-1 mb-1.5 text-zinc-300">
              Lap ${row.lapNumber}
            </div>
            <div class="flex items-center justify-between gap-4 mb-1">
              <span style="color: ${driverA.teamColor}">■ ${driverA.code}</span>
              <span class="font-mono font-bold">${row.formattedTimeA}</span>
            </div>
            <div class="flex items-center justify-between gap-4 mb-1">
              <span style="color: ${driverB.teamColor}">■ ${driverB.code}</span>
              <span class="font-mono font-bold">${row.formattedTimeB}</span>
            </div>
            <div class="border-t border-zinc-800 pt-1 mt-1 text-zinc-400 flex justify-between gap-4">
              <span>Delta (B - A):</span>
              <span class="font-mono font-bold text-zinc-200">${row.formattedDelta}</span>
            </div>
          </div>
        `
      },
    },
    legend: {
      data: [driverA.code, driverB.code],
      textStyle: { color: '#a1a1aa' },
      top: 0,
    },
    grid: {
      top: 40,
      left: 55,
      right: 25,
      bottom: 60,
    },
    xAxis: {
      type: 'category',
      data: laps,
      boundaryGap: false,
      axisLine: { lineStyle: { color: '#3f3f46' } },
      axisLabel: { color: '#71717a', fontSize: 11 },
    },
    yAxis: {
      type: 'value',
      name: 'Lap Time',
      scale: true,
      splitLine: { lineStyle: { color: '#27272a', type: 'dashed' } },
      axisLine: { lineStyle: { color: '#3f3f46' } },
      axisLabel: {
        color: '#71717a',
        fontSize: 11,
        formatter: (valSec: number) => {
          const ms = Math.round(valSec * 1000)
          return formatLapTime(ms)
        },
      },
    },
    dataZoom: [
      {
        type: 'inside',
        start: 0,
        end: 100,
      },
      {
        type: 'slider',
        start: 0,
        end: 100,
        height: 20,
        bottom: 10,
        borderColor: '#3f3f46',
        backgroundColor: '#18181b',
        fillerColor: 'rgba(239, 68, 68, 0.2)',
        textStyle: { color: '#71717a' },
      },
    ],
    series: [
      {
        name: driverA.code,
        type: 'line',
        data: seriesA,
        smooth: true,
        connectNulls: false,
        lineStyle: { color: driverA.teamColor, width: 2.5 },
        itemStyle: { color: driverA.teamColor },
        showSymbol: false,
      },
      {
        name: driverB.code,
        type: 'line',
        data: seriesB,
        smooth: true,
        connectNulls: false,
        lineStyle: { color: driverB.teamColor, width: 2.5 },
        itemStyle: { color: driverB.teamColor },
        showSymbol: false,
      },
    ],
  }

  return (
    <div className="glass-panel rounded-2xl p-5 shadow-2xl space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
        <div>
          <h3 className="text-sm font-bold text-zinc-100 uppercase tracking-wider flex items-center gap-2">
            <LineChart className="w-4 h-4 text-red-500" />
            Pace Evolution & Lap Progression
          </h3>
          <p className="text-[11px] text-zinc-400 mt-0.5">
            Lower is faster. Compares lap times over the course of the race distance.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer select-none bg-zinc-800/80 px-2.5 py-1.5 rounded-lg border border-zinc-700/60 hover:border-zinc-600 transition-colors">
            <Sliders className="w-3.5 h-3.5 text-zinc-400" />
            <span>Clip pit lap spikes</span>
            <input
              type="checkbox"
              checked={filterPitLaps}
              onChange={(e) => setFilterPitLaps(e.target.checked)}
              className="rounded bg-zinc-700 border-zinc-600 text-red-500 focus:ring-0 cursor-pointer"
            />
          </label>
        </div>
      </div>

      <div className="w-full h-[320px]">
        <ReactECharts
          option={option}
          style={{ height: '100%', width: '100%' }}
          notMerge={true}
          opts={{ renderer: 'canvas' }}
        />
      </div>
    </div>
  )
}
