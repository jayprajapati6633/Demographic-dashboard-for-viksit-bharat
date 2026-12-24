"use client"

import React from "react"
import { useTheme } from "next-themes"
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
} from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { PredictionDataPoint, PredictionResponse } from "@/lib/ml/types"
import { INDICATOR_METADATA } from "@/lib/historical-data"

interface ActualVsPredictedChartProps {
  prediction: PredictionResponse
}

interface CustomTooltipProps {
  active?: boolean
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  payload?: any[]
  label?: string | number
  unit: string
  formatFn: (v: number) => string
}

function CustomTooltip({ active, payload, label, unit, formatFn }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null

  const dataPoint = payload[0]?.payload as PredictionDataPoint | undefined
  const isFuture = dataPoint ? dataPoint.year >= 2026 : false
  const actualVal = dataPoint?.actual
  const predictedVal = dataPoint?.predicted

  return (
    <div className="glass-panel p-3.5 rounded-xl shadow-xl border border-border/60 text-xs min-w-[200px] backdrop-blur-md">
      <div className="font-bold text-foreground text-sm border-b border-border/40 pb-1.5 mb-2 flex items-center justify-between">
        <span>Year: {label}</span>
        <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
          actualVal !== null && actualVal !== undefined
            ? "bg-blue-500/15 text-blue-600 dark:text-blue-400"
            : "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
        }`}>
          {actualVal !== null && actualVal !== undefined ? "Verified Actual" : "ML Projection"}
        </span>
      </div>

      <div className="space-y-1.5">
        {actualVal !== null && actualVal !== undefined && (
          <div className="flex items-center justify-between text-blue-600 dark:text-blue-400 font-medium">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-blue-500 inline-block" />
              Historical Actual:
            </span>
            <span className="font-bold">{formatFn(actualVal)}</span>
          </div>
        )}

        {predictedVal !== null && predictedVal !== undefined && (
          <div className="flex items-center justify-between text-emerald-600 dark:text-emerald-400 font-medium">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500 inline-block" />
              Predicted Trend:
            </span>
            <span className="font-bold">{formatFn(predictedVal)}</span>
          </div>
        )}
      </div>

      <div className="mt-2 pt-1.5 border-t border-border/40 text-[10px] text-muted-foreground">
        {isFuture ? "Statistical Demographic Projection" : "Source: Census of India verified data"}
      </div>
    </div>
  )
}

export function ActualVsPredictedChart({ prediction }: ActualVsPredictedChartProps) {
  const { theme } = useTheme()
  const isDark = theme === "dark"
  const meta = INDICATOR_METADATA[prediction.indicator]

  const formatFn = meta ? meta.formatValue : (v: number) => String(v)

  // Format chart timeline so Recharts displays smoothly
  const chartData = prediction.chartTimeline.map((item) => ({
    ...item,
    formattedYear: String(item.year)
  }))

  const yAxisFormatter = (val: number) => {
    if (prediction.indicator === 'population') {
      if (val >= 1000000) return `${(val / 1000000).toFixed(1)}M`
      if (val >= 1000) return `${(val / 1000).toFixed(0)}k`
      return `${val}`
    }
    return `${val}${meta?.unit || ''}`
  }

  return (
    <Card className="glass-panel shadow-sm border border-border/50">
      <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between pb-2 gap-2">
        <div>
          <CardTitle className="text-lg font-bold flex items-center gap-2">
            <span>Historical Actual vs. Future Predicted Trajectory</span>
          </CardTitle>
          <CardDescription>
            {prediction.district} • {prediction.indicatorLabel} ({prediction.unit}) • Timeline 2001 - 2047
          </CardDescription>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-6 rounded-full bg-blue-500 inline-block" />
            <span className="text-muted-foreground font-medium">Historical Actual</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-6 rounded-full bg-emerald-500 border border-dashed border-emerald-600 inline-block" />
            <span className="text-muted-foreground font-medium">Future Predicted</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-4">
        <div className="h-[360px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={chartData}
              margin={{ top: 20, right: 30, left: 10, bottom: 20 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke={isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)"}
              />
              <XAxis
                dataKey="year"
                stroke={isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.5)"}
                fontSize={12}
                tickLine={false}
                axisLine={{ stroke: isDark ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.15)" }}
                dy={10}
              />
              <YAxis
                stroke={isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.5)"}
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={yAxisFormatter}
                domain={['auto', 'auto']}
              />
              <Tooltip
                content={
                  <CustomTooltip
                    unit={prediction.unit}
                    formatFn={formatFn}
                  />
                }
              />
              <Legend
                verticalAlign="top"
                align="right"
                height={36}
                wrapperStyle={{ paddingBottom: '10px', fontSize: '12px' }}
              />

              {/* Reference line marking target prediction year */}
              <ReferenceLine
                x={prediction.predictionYear}
                stroke="#f59e0b"
                strokeDasharray="4 4"
                label={{
                  value: `Target: ${prediction.predictionYear}`,
                  position: 'top',
                  fill: '#f59e0b',
                  fontSize: 11,
                  fontWeight: 600
                }}
              />

              {/* Historical actual line (solid) */}
              <Line
                name="Historical Actual"
                type="monotone"
                dataKey="actual"
                stroke="#3b82f6"
                strokeWidth={3}
                connectNulls={false}
                dot={{ r: 5, fill: "#3b82f6", strokeWidth: 2, stroke: isDark ? "#1e293b" : "#ffffff" }}
                activeDot={{ r: 7, fill: "#2563eb" }}
              />

              {/* Predicted line (dashed) */}
              <Line
                name="Future Predicted"
                type="linear"
                dataKey="predicted"
                stroke="#10b981"
                strokeWidth={3}
                strokeDasharray="6 6"
                connectNulls={true}
                dot={{ r: 5, fill: "#10b981", strokeWidth: 2, stroke: isDark ? "#1e293b" : "#ffffff" }}
                activeDot={{ r: 7, fill: "#059669" }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground border-t border-border/40 pt-3">
          <span>X-Axis: Timeline Milestone Years</span>
          <span>Y-Axis: {prediction.indicatorLabel} ({prediction.unit})</span>
        </div>
      </CardContent>
    </Card>
  )
}
