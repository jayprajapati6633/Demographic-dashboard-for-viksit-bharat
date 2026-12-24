"use client"

import React from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Flag, ArrowRight, ShieldAlert, Sparkles, TrendingUp } from "lucide-react"
import { PredictionResponse } from "@/lib/ml/types"
import { INDICATOR_METADATA } from "@/lib/historical-data"

interface ViksitBharat2047SectionProps {
  prediction: PredictionResponse
}

export function ViksitBharat2047Section({ prediction }: ViksitBharat2047SectionProps) {
  const meta = INDICATOR_METADATA[prediction.indicator]
  const formatFn = meta ? meta.formatValue : (v: number) => String(v)

  const projection2047 = prediction.futureProjections.find((p) => p.year === 2047)?.value ?? prediction.predictedValue
  const latestActual = prediction.latestActualValue

  const totalGrowth2047 = latestActual !== 0 
    ? ((projection2047 - latestActual) / Math.abs(latestActual)) * 100 
    : 0

  return (
    <Card className="glass-panel shadow-sm border-2 border-primary/30 bg-gradient-to-r from-primary/5 via-card to-amber-500/5">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-amber-500/15 to-primary/15 text-primary border border-primary/20">
              <Flag className="h-3.5 w-3.5 text-amber-500" />
              <span>National Vision Horizon</span>
            </div>
            <CardTitle className="text-xl font-extrabold tracking-tight">
              Gujarat 2047 Projection
            </CardTitle>
            <CardDescription className="text-xs">
              Model-based demographic trajectory leading into the centenary of Indian Independence (Viksit Bharat 2047).
            </CardDescription>
          </div>

          <div className="text-right sm:border-l sm:border-border/50 sm:pl-4">
            <span className="text-[11px] uppercase tracking-wider font-semibold text-muted-foreground block">
              Model-Based 2047 Projection
            </span>
            <span className="text-2xl font-black text-gradient">
              {formatFn(projection2047)}
            </span>
            <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold block">
              +{totalGrowth2047.toFixed(1)}% vs. {prediction.latestActualYear}
            </span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Milestone Progression Cards */}
        <div>
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <TrendingUp className="h-3.5 w-3.5 text-primary" />
            <span>Quinquennial Milestone Projections ({prediction.district} • {prediction.indicatorLabel})</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {prediction.futureProjections.map((milestone, idx) => {
              const is2047 = milestone.year === 2047
              return (
                <div
                  key={milestone.year}
                  className={`p-3 rounded-xl border text-center transition-all ${
                    is2047
                      ? "bg-gradient-to-b from-primary/15 to-primary/5 border-primary/40 shadow-sm"
                      : "bg-muted/30 border-border/40 hover:bg-muted/50"
                  }`}
                >
                  <div className="flex items-center justify-center gap-1 text-xs font-bold text-muted-foreground mb-1">
                    <span>{milestone.year}</span>
                    {is2047 && <Sparkles className="h-3 w-3 text-amber-500" />}
                  </div>
                  <div className={`text-base font-extrabold ${is2047 ? "text-primary text-lg" : "text-foreground"}`}>
                    {formatFn(milestone.value)}
                  </div>
                  <div className="text-[10px] text-muted-foreground mt-0.5">
                    {is2047 ? "Viksit Bharat" : `Phase ${idx + 1}`}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Clear Labelling & Mandatory Disclaimer */}
        <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs space-y-1 text-amber-800 dark:text-amber-300">
          <div className="flex items-center gap-2 font-semibold">
            <ShieldAlert className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0" />
            <span>Important Methodological Notice: Model-based projection (NOT Actual 2047 data)</span>
          </div>
          <p className="leading-relaxed text-amber-700 dark:text-amber-400 text-[11px]">
            Predictions are estimates based on available historical data and should not be interpreted as official government projections. The calculations provide a baseline data-driven scenario for research and long-term socio-economic scenario planning.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
