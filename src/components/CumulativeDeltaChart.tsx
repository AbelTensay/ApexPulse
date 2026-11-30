import React from 'react'
import ReactECharts from 'echarts-for-react'
import type { ComparisonLapRow, DriverInfo } from '@/domain/types'
import { Activity } from 'lucide-react'

interface CumulativeDeltaChartProps {
  rows: ComparisonLapRow[]
  driverA: DriverInfo
  driverB: DriverInfo
}

export const CumulativeDeltaChart: React.FC<CumulativeDeltaChartProps> = ({
  rows,
  driverA,
  driverB,
}) => {
  const laps = rows.map((r) => `L${r.lapNumber}`)
  const cumulativeDeltasSec = rows.map((r) =>
    r.cumulativeDeltaMs !== null ? Number((r.cumulativeDeltaMs / 1000).toFixed(2)) : null,
  )

  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      backgroundColor: '#18181b',
      borderColor: '#3f3f46',
      borderWidth: 1,
      textStyle: { color: '#f4f4f5', fontSize: 12 },
      formatter: (params: any) => {
        if (!params || !params.length) return ''
        const dataIndex = params[0].dataIndex
        const row = rows[dataIndex]
        if (!row || row.cumulativeDeltaMs === null) return ''

        const gapSec = (row.cumulativeDeltaMs / 1000).toFixed(2)
        const leader =
          row.cumulativeDeltaMs > 0
            ? `${driverA.code} leading by +${gapSec}s`
            : row.cumulativeDeltaMs < 0
            ? `${driverB.code} leading by ${gapSec}s`
            : 'Level on cumulative time'

        return `
          <div class="font-sans text-xs">
            <div class="font-bold border-b border-zinc-700 pb-1 mb-1.5 text-zinc-300">
              Lap ${row.lapNumber} Race Gap
            </div>
            <div class="font-mono font-bold text-sm mb-1 text-zinc-100">
              ${leader}
            </div>
            <div class="text-[11px] text-zinc-400">
              Baseline: ${driverA.name} (#${driverA.number})
            </div>
          </div>
        `
      },
    },
    grid: {
      top: 30,
      left: 55,
      right: 25,
      bottom: 55,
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
      name: 'Gap (Seconds)',
      scale: true,
      splitLine: { lineStyle: { color: '#27272a', type: 'dashed' } },
      axisLine: { lineStyle: { color: '#3f3f46' } },
      axisLabel: {
        color: '#71717a',
        fontSize: 11,
        formatter: (val: number) => `${val > 0 ? '+' : ''}${val}s`,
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
        height: 18,
        bottom: 8,
        borderColor: '#3f3f46',
        backgroundColor: '#18181b',
        fillerColor: 'rgba(54, 113, 198, 0.2)',
        textStyle: { color: '#71717a' },
      },
    ],
    series: [
      {
        name: 'Cumulative Gap',
        type: 'line',
        data: cumulativeDeltasSec,
        smooth: true,
        connectNulls: true,
        lineStyle: { color: '#38BDF8', width: 2 },
        itemStyle: { color: '#38BDF8' },
        showSymbol: false,
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(56, 189, 248, 0.28)' },
              { offset: 1, color: 'rgba(56, 189, 248, 0.02)' },
            ],
          },
        },
        markLine: {
          silent: true,
          symbol: 'none',
          data: [
            {
              yAxis: 0,
              lineStyle: { color: '#EF4444', type: 'solid', width: 1.5 },
              label: {
                formatter: `${driverA.code} Baseline`,
                position: 'end',
                color: '#EF4444',
                fontSize: 10,
              },
            },
          ],
        },
      },
    ],
  }

  return (
    <div className="glass-panel rounded-2xl p-5 shadow-2xl space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
        <div>
          <h3 className="text-sm font-bold text-zinc-100 uppercase tracking-wider flex items-center gap-2">
            <Activity className="w-4 h-4 text-sky-400" />
            Cumulative Gap Evolution ({driverB.code} vs {driverA.code})
          </h3>
          <p className="text-[11px] text-zinc-400 mt-0.5">
            Shows how the time gap grew or shrank lap-by-lap relative to the baseline car.
          </p>
        </div>
        <span className="text-xs text-zinc-300 font-mono bg-zinc-800/80 px-2.5 py-1 rounded-lg border border-white/5">
          &gt; 0 = <strong className="text-sky-300">{driverA.code}</strong> leading by +s
        </span>
      </div>

      <div className="w-full h-[260px]">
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
