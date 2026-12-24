"use client"

import React from "react"
import { Sparkles, Loader2, AlertCircle, CheckCircle2, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { GUJARAT_DISTRICTS } from "@/lib/demo-data"
import { DemographicIndicator } from "@/lib/ml/types"
import { INDICATOR_METADATA } from "@/lib/historical-data"

interface PredictionControlsProps {
  district: string
  setDistrict: (d: string) => void
  indicator: DemographicIndicator
  setIndicator: (i: DemographicIndicator) => void
  targetYear: number
  setTargetYear: (y: number) => void
  onGenerate: () => void
  isLoading: boolean
  insufficientDataError?: string | null
}

const AVAILABLE_YEARS = [2026, 2031, 2036, 2041, 2047]

const INDICATOR_OPTIONS: { id: DemographicIndicator; label: string; hasData: boolean }[] = [
  { id: 'population', label: 'Population', hasData: true },
  { id: 'literacy', label: 'Literacy Rate', hasData: true },
  { id: 'urbanization', label: 'Urbanization', hasData: true },
  { id: 'employment', label: 'Employment', hasData: false },
  { id: 'education', label: 'Education', hasData: false },
  { id: 'health', label: 'Health', hasData: false },
]

export function PredictionControls({
  district,
  setDistrict,
  indicator,
  setIndicator,
  targetYear,
  setTargetYear,
  onGenerate,
  isLoading,
  insufficientDataError
}: PredictionControlsProps) {
  const currentIndicatorMeta = INDICATOR_METADATA[indicator]
  const isSelectedIndicatorUnsupported = !currentIndicatorMeta?.hasSufficientData

  return (
    <div className="glass-panel p-5 rounded-2xl shadow-sm border border-primary/20 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-semibold text-primary">
          <Sparkles className="h-4 w-4" />
          <span>Demographic Prediction Controls</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        {/* District Selector */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Gujarat District
          </label>
          <div className="relative">
            <select
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className="w-full h-10 px-3 pr-8 rounded-xl border border-input bg-background/70 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/40 appearance-none cursor-pointer transition-all shadow-sm"
              id="district-select"
            >
              {GUJARAT_DISTRICTS.map((d) => (
                <option key={d} value={d} className="bg-background text-foreground">
                  {d}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          </div>
        </div>

        {/* Indicator Selector */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Demographic Indicator
          </label>
          <div className="relative">
            <select
              value={indicator}
              onChange={(e) => setIndicator(e.target.value as DemographicIndicator)}
              className="w-full h-10 px-3 pr-8 rounded-xl border border-input bg-background/70 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/40 appearance-none cursor-pointer transition-all shadow-sm"
              id="indicator-select"
            >
              <optgroup label="Sufficient Historical Data Available">
                {INDICATOR_OPTIONS.filter((opt) => opt.hasData).map((opt) => (
                  <option key={opt.id} value={opt.id} className="bg-background text-foreground">
                    ✓ {opt.label}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Insufficient Historical Data">
                {INDICATOR_OPTIONS.filter((opt) => !opt.hasData).map((opt) => (
                  <option key={opt.id} value={opt.id} className="bg-background text-muted-foreground">
                    ⚠ {opt.label} (Insufficient Data)
                  </option>
                ))}
              </optgroup>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          </div>
        </div>

        {/* Prediction Year */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Prediction Year
          </label>
          <div className="relative">
            <select
              value={targetYear}
              onChange={(e) => setTargetYear(Number(e.target.value))}
              className="w-full h-10 px-3 pr-8 rounded-xl border border-input bg-background/70 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/40 appearance-none cursor-pointer transition-all shadow-sm"
              id="year-select"
            >
              {AVAILABLE_YEARS.map((yr) => (
                <option key={yr} value={yr} className="bg-background text-foreground">
                  {yr} {yr === 2047 ? "⭐ Viksit Bharat Milestone" : ""}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          </div>
        </div>

        {/* Primary Action Button */}
        <div>
          <Button
            onClick={onGenerate}
            disabled={isLoading || isSelectedIndicatorUnsupported}
            className="w-full h-10 rounded-xl font-semibold gap-2 shadow-md hover:shadow-lg transition-all"
            id="generate-prediction-btn"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Computing Model...</span>
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                <span>Generate Prediction</span>
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Indicator Status Notification */}
      {isSelectedIndicatorUnsupported ? (
        <div className="flex items-center gap-2 p-3 text-xs bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20 rounded-xl">
          <AlertCircle className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
          <span>
            <strong>Insufficient Historical Data:</strong> Prediction cannot be generated because sufficient historical multi-year records are not available for <strong>{currentIndicatorMeta?.label}</strong>. Please select Population, Literacy, or Urbanization.
          </span>
        </div>
      ) : (
        <div className="flex items-center gap-2 p-2.5 text-xs text-muted-foreground bg-muted/40 rounded-xl">
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span>
            Verified historical Census records (2001, 2011) and baseline estimates are ready for <strong>{district}</strong> ({currentIndicatorMeta?.label}).
          </span>
        </div>
      )}

      {/* General Error Banner */}
      {insufficientDataError && (
        <div className="flex items-center gap-2 p-3 text-xs bg-destructive/15 text-destructive border border-destructive/20 rounded-xl">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{insufficientDataError}</span>
        </div>
      )}
    </div>
  )
}