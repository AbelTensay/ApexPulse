import React, { useState } from 'react'
import { BookOpen, ChevronDown, ChevronUp, Sparkles, HelpCircle } from 'lucide-react'

export const F1BeginnerGuide: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900/40 backdrop-blur-xl shadow-2xl transition-all duration-300 overflow-hidden">
      {/* Clickable Header Bar */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 px-6 hover:bg-white/5 transition-colors cursor-pointer text-left"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-red-500/20 border border-red-500/30 flex items-center justify-center text-red-400">
            <BookOpen className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              New to Formula 1 Telemetry?
              <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-gradient-to-r from-red-500/20 to-purple-500/20 border border-red-500/30 text-red-300 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-400" /> Beginner Field Guide
              </span>
            </h3>
            <p className="text-xs text-zinc-400">
              Click to {isOpen ? 'hide' : 'explore'} key concepts: Delta gaps, tyre strategies, and purple sectors.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-zinc-400">
          <span className="hidden sm:inline">{isOpen ? 'Collapse Guide' : 'Read Guide'}</span>
          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </div>
      </button>

      {/* Expandable Guide Body */}
      {isOpen && (
        <div className="p-6 pt-2 border-t border-white/5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-in fade-in slide-in-from-top-2 duration-200">
          {/* Card 1: Delta Arithmetic */}
          <div className="bg-zinc-950/60 border border-white/5 rounded-xl p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-400 mb-2">
                <HelpCircle className="w-3.5 h-3.5" /> Head-to-Head Delta (Δ)
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed mb-2">
                <strong>Delta</strong> measures the time gap between two drivers.
              </p>
              <ul className="text-[11px] text-zinc-400 space-y-1">
                <li><strong className="text-emerald-400">+0.500s:</strong> Driver B was 0.5s slower than Baseline (Driver A was faster).</li>
                <li><strong className="text-rose-400">-0.300s:</strong> Driver B was 0.3s faster than Baseline.</li>
              </ul>
            </div>
            <div className="mt-3 text-[10px] text-zinc-500 border-t border-zinc-800/80 pt-2 font-mono">
              Formula: Δ = LapTime(B) - LapTime(A)
            </div>
          </div>

          {/* Card 2: Tyre Compounds */}
          <div className="bg-zinc-950/60 border border-white/5 rounded-xl p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
                <HelpCircle className="w-3.5 h-3.5" /> Pirelli Tyre Compounds
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed mb-2">
                Every F1 car must use at least two distinct dry compounds in a Grand Prix:
              </p>
              <ul className="text-[11px] space-y-1.5">
                <li className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 shrink-0" />
                  <span className="text-zinc-300"><strong className="text-white">Soft:</strong> Fastest grip, wears out quickest.</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 shrink-0" />
                  <span className="text-zinc-300"><strong className="text-white">Medium:</strong> Balanced speed and longevity.</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-100 shrink-0" />
                  <span className="text-zinc-300"><strong className="text-white">Hard:</strong> Slowest warmup, lasts 30+ laps.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Card 3: Sectors & Purple */}
          <div className="bg-zinc-950/60 border border-white/5 rounded-xl p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-purple-400 mb-2">
                <HelpCircle className="w-3.5 h-3.5" /> Sectors & Purple Bests
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed mb-2">
                Every Grand Prix circuit is split into three timing zones: <strong>Sector 1, Sector 2, and Sector 3</strong>.
              </p>
              <div className="text-[11px] text-zinc-400 space-y-1.5">
                <p>
                  <span className="px-1.5 py-0.5 rounded bg-purple-950 border border-purple-700 text-purple-300 font-bold font-mono text-[10px] mr-1">
                    PURPLE
                  </span>
                  means the fastest time in that sector across the entire race.
                </p>
                <p>
                  <span className="text-emerald-400 font-bold">Green</span> indicates a driver's personal best sector.
                </p>
              </div>
            </div>
          </div>

          {/* Card 4: Theoretical Best & Clean Pace */}
          <div className="bg-zinc-950/60 border border-white/5 rounded-xl p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">
                <HelpCircle className="w-3.5 h-3.5" /> Theoretical Best & Outliers
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed mb-2">
                <strong>Theoretical Best:</strong> If a driver stitched together their 3 personal best sectors on the same lap, this is the time they would achieve.
              </p>
              <p className="text-[11px] text-zinc-400">
                <strong>Clean Pace:</strong> We filter out Pit In/Out laps and Safety Cars because pit limiter speeds (~80 km/h) add 20+ seconds and distort real racing pace.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
