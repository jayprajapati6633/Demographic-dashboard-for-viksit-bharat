"use client"

import React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  TrendingUp, 
  TrendingDown, 
  Calendar, 
  Sparkles, 
  History, 
  Target, 
  MapPin, 
  Layers 
} from "lucide-react"
import { PredictionResponse } from "@/lib/ml/types"

interface PredictionSummaryCardsProps {
  prediction: PredictionResponse
}

export function PredictionSummaryCards({ prediction }: PredictionSummaryCardsProps) {
  const isPositiveGrowth = prediction.growthPercentage >= 0

  return (
    <div className="space-y-6">
      {/* 4 KPI Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {/* Latest Actual Value */}
        <Card className="glass-panel card-hover-effect border-t-4 border-t-blue-500 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-1 pt-4 px-4 space-y-0">
            <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Latest Actual ({prediction.latestActualYear})
            </CardTitle>
            <div className="p-1.5 bg-blue-500/10 rounded-lg">
              <History className="h-3.5 w-3.5 text-blue-500" />
            </div>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <div className="text-xl font-bold text-foreground">
              {prediction.latestActualFormatted}
            </div>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              Verified historical record
            </p>
          </CardContent>
        </Card>

        {/* Predicted Value */}
        <Card className="glass-panel card-hover-effect border-t-4 border-t-primary shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-1 pt-4 px-4 space-y-0">
            <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Predicted Value ({prediction.predictionYear})
            </CardTitle>
            <div className="p-1.5 bg-primary/10 rounded-lg">
              <Target className="h-3.5 w-3.5 text-primary" />
            </div>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <div className="text-xl font-bold text-primary">
              {prediction.predictedValueFormatted}
            </div>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              Target year projection
            </p>
          </CardContent>
        </Card>

        {/* Estimated Growth % */}
        <Card className="glass-panel card-hover-effect border-t-4 border-t-emerald-500 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-1 pt-4 px-4 space-y-0">
            <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Est. Growth %
            </CardTitle>
            <div className={`p-1.5 rounded-lg ${isPositiveGrowth ? 'bg-emerald-500/10' : 'bg-rose-500/10'}`}>
              {isPositiveGrowth ? (
                <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />
              ) : (
                <TrendingDown className="h-3.5 w-3.5 text-rose-500" />
              )}
            </div>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <div className={`text-xl font-bold ${isPositiveGrowth ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
              {prediction.growthPercentageFormatted}
            </div>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              Change from {prediction.latestActualYear}
            </p>
          </CardContent>
        </Card>

        {/* Prediction Year */}
        <Card className="glass-panel card-hover-effect border-t-4 border-t-amber-500 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-1 pt-4 px-4 space-y-0">
            <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Prediction Year
            </CardTitle>
            <div className="p-1.5 bg-amber-500/10 rounded-lg">
              <Calendar className="h-3.5 w-3.5 text-amber-500" />
            </div>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <div className="text-xl font-bold text-amber-600 dark:text-amber-400">
              {prediction.predictionYear}
            </div>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              {prediction.predictionYear === 2047 ? "Viksit Bharat Goal" : "Milestone Year"}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Structured Prediction Certificate Card (Section 5) */}
      <div className="glass-panel p-5 rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/5 via-transparent to-primary/5">
        <div className="flex items-center justify-between border-b border-border/50 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-primary/10 text-primary">
              <Sparkles className="h-4 w-4" />
            </div>
            <h3 className="font-bold text-base text-foreground tracking-tight">AI Prediction Result</h3>
          </div>
          <span className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary font-medium border border-primary/20">
            Verified Dataset Driven
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 text-sm">
          <div>
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <MapPin className="h-3 w-3" /> District:
            </span>
            <p className="font-semibold text-foreground text-base mt-0.5">{prediction.district}</p>
          </div>

          <div>
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <Layers className="h-3 w-3" /> Indicator:
            </span>
            <p className="font-semibold text-foreground text-base mt-0.5">{prediction.indicatorLabel}</p>
          </div>

          <div>
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <Calendar className="h-3 w-3" /> Prediction Year:
            </span>
            <p className="font-semibold text-primary text-base mt-0.5">{prediction.predictionYear}</p>
          </div>

          <div>
            <span className="text-xs text-muted-foreground">Predicted Value:</span>
            <p className="font-bold text-primary text-base mt-0.5">{prediction.predictedValueFormatted}</p>
          </div>

          <div>
            <span className="text-xs text-muted-foreground">Change from latest actual:</span>
            <p className={`font-bold text-base mt-0.5 ${isPositiveGrowth ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
              {prediction.growthPercentageFormatted}
            </p>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-border/40 flex items-center justify-end text-xs text-muted-foreground">
          <span>Input Observations: <strong className="text-foreground">{prediction.historicalData.length} census points</strong></span>
        </div>
      </div>
    </div>
  )
}
