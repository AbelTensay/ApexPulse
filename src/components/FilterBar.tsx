import React from 'react'
import type { FilterValidationResult, SessionFilterState, TyreCompound } from '@/domain/types'
import { Filter, RotateCcw, AlertTriangle, X } from 'lucide-react'

interface FilterBarProps {
  filters: SessionFilterState
  totalLaps: number
  filteredCount: number
  validation: FilterValidationResult
  onUpdateFilters: (next: SessionFilterState) => void
  onResetFilters: () => void
}

const COMPOUND_OPTIONS: { value: TyreCompound | 'ALL'; label: string }[] = [
  { value: 'ALL', label: 'All Compounds' },
  { value: 'SOFT', label: 'Soft (Red)' },
  { value: 'MEDIUM', label: 'Medium (Yellow)' },
  { value: 'HARD', label: 'Hard (White)' },
  { value: 'INTERMEDIATE', label: 'Intermediate (Green)' },
  { value: 'WET', label: 'Wet (Blue)' },
]

export const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  totalLaps,
  filteredCount,
  validation,
  onUpdateFilters,
  onResetFilters,
}) => {
  const isModified =
    filters.fromLap !== 1 ||
    filters.toLap !== totalLaps ||
    filters.compound !== 'ALL' ||
    filters.onlyCleanLaps ||
    Boolean(filters.activeStintLabel)

  return (
    <div className="glass-panel rounded-2xl p-4 sm:p-5 shadow-xl space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Title & Active Count */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-400">
            <Filter className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2">
              Synchronized Session Filters
              <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded-md bg-sky-500/10 border border-sky-500/20 text-sky-300">
                {validation.isValid ? `${filteredCount} / ${totalLaps} laps` : 'Invalid range'}
              </span>
            </h3>
            <p className="text-[11px] text-slate-400">
              Updates summary cards, charts, and lap table together.
            </p>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Lap Range */}
          <div className="flex items-center gap-2 bg-slate-950/70 border border-sky-500/20 rounded-xl px-3 py-1.5 text-xs">
            <label htmlFor="filter-from-lap" className="text-slate-400 font-medium">
              Laps
            </label>
            <input
              id="filter-from-lap"
              type="number"
              min={1}
              max={totalLaps}
              value={filters.fromLap}
              onChange={(e) =>
                onUpdateFilters({
                  ...filters,
                  fromLap: Number(e.target.value),
                  activeStintLabel: null,
                })
              }
              aria-label="From lap"
              className="w-14 bg-slate-900 border border-sky-500/20 rounded-md px-2 py-1 text-center font-mono text-white focus:outline-none focus:ring-1 focus:ring-sky-400"
            />
            <span className="text-slate-500">to</span>
            <input
              id="filter-to-lap"
              type="number"
              min={1}
              max={totalLaps}
              value={filters.toLap}
              onChange={(e) =>
                onUpdateFilters({
                  ...filters,
                  toLap: Number(e.target.value),
                  activeStintLabel: null,
                })
              }
              aria-label="To lap"
              className="w-14 bg-slate-900 border border-sky-500/20 rounded-md px-2 py-1 text-center font-mono text-white focus:outline-none focus:ring-1 focus:ring-sky-400"
            />
          </div>

          {/* Compound Selector */}
          <select
            aria-label="Filter by tyre compound"
            value={filters.compound}
            onChange={(e) =>
              onUpdateFilters({
                ...filters,
                compound: e.target.value as TyreCompound | 'ALL',
              })
            }
            className="bg-slate-950/70 border border-sky-500/20 hover:border-sky-400/40 text-slate-100 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-sky-400 cursor-pointer"
          >
            {COMPOUND_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value} className="bg-slate-900 text-slate-100">
                {opt.label}
              </option>
            ))}
          </select>

          {/* Clean Pace Toggle */}
          <label className="flex items-center gap-2 text-xs text-slate-200 cursor-pointer select-none bg-slate-950/70 px-3 py-2 rounded-xl border border-sky-500/20 hover:border-sky-400/40 transition-colors">
            <input
              type="checkbox"
              checked={filters.onlyCleanLaps}
              onChange={(e) =>
                onUpdateFilters({
                  ...filters,
                  onlyCleanLaps: e.target.checked,
                })
              }
              className="rounded bg-slate-800 border-sky-500/30 text-sky-500 focus:ring-0 cursor-pointer"
            />
            <span>Clean pace only</span>
          </label>

          {/* Reset Button */}
          {isModified && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 border border-sky-500/30 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Active Stint Pill */}
      {filters.activeStintLabel && (
        <div className="flex items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-300 font-medium">
            Filtered to {filters.activeStintLabel}
            <button
              type="button"
              onClick={onResetFilters}
              aria-label="Clear stint filter"
              className="hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </span>
        </div>
      )}

      {/* Invalid Filter Warning */}
      {!validation.isValid && validation.errorMessage && (
        <div
          role="alert"
          className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-200 text-xs"
        >
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{validation.errorMessage}</span>
          </div>
          <button
            type="button"
            onClick={onResetFilters}
            className="px-2.5 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 font-semibold cursor-pointer"
          >
            Fix Range
          </button>
        </div>
      )}
    </div>
  )
}
