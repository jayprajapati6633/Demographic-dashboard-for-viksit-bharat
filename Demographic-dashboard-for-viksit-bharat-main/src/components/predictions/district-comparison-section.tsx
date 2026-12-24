"use client"

import React, { useState, useEffect, useCallback } from "react"
import { useTheme } from "next-themes"
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { GitCompare, Loader2, AlertCircle, Plus, X } from "lucide-react"
import { DemographicIndicator, ComparisonResponse } from "@/lib/ml/types"
import { GUJARAT_DISTRICTS } from "@/lib/demo-data"
import { INDICATOR_METADATA } from "@/lib/historical-data"

const COMPARISON_COLORS = ["#3b82f6", "#10b981", "#f59e0b"]

export function DistrictComparisonSection() {
  const { theme } = useTheme()
  const isDark = theme === "dark"

  const [selectedDistricts, setSelectedDistricts] = useState<string[]>(["Ahmedabad", "Surat", "Rajkot"])
  const [indicator, setIndicator] = useState<DemographicIndicator>("population")
  const [comparisonData, setComparisonData] = useState<ComparisonResponse | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchComparison = useCallback(async (districts: string[], ind: DemographicIndicator) => {
    if (districts.length === 0) return

    setIsLoading(true)
    setError(null)

    try {
      const res = await fetch("/api/predictions/compare", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          districts,
          indicator: ind,
          years: [2026, 2031, 2036, 2041, 2047]
        })
      })

      const data = await res.json()

      if (!res.ok || !data.success) {
        setError(data.error || "Unable to generate district comparison.")
        setComparisonData(null)
      } else {
        setComparisonData(data)
      }
    } catch {
      setError("Network or server failure while comparing districts.")
      setComparisonData(null)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchComparison(selectedDistricts, indicator)
  }, [fetchComparison, selectedDistricts, indicator])

  const handleAddDistrict = (distName: string) => {
    if (selectedDistricts.length >= 3) return
    if (!selectedDistricts.includes(distName)) {
      const updated = [...selectedDistricts, distName]
      setSelectedDistricts(updated)
    }
  }

  const handleRemoveDistrict = (distName: string) => {
    if (selectedDistricts.length <= 1) return
    const updated = selectedDistricts.filter(d => d !== distName)
    setSelectedDistricts(updated)
  }

  const meta = INDICATOR_METADATA[indicator]

  return (
    <Card className="glass-panel shadow-sm border border-border/50">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-primary/10 text-primary">
                <GitCompare className="h-4 w-4" />
              </div>
              <CardTitle className="text-lg font-bold">
                Compare District Demographic Projections
              </CardTitle>
            </div>
            <CardDescription className="text-xs">
              Select up to 3 Gujarat districts to compare multi-year projection trajectories up to 2047.
            </CardDescription>
          </div>

          {/* Indicator selector */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-muted-foreground">Indicator:</span>
            <select
              value={indicator}
              onChange={(e) => setIndicator(e.target.value as DemographicIndicator)}
              className="h-8 px-2.5 rounded-lg border border-input bg-background/80 text-xs font-medium focus:ring-1 focus:ring-primary/40 cursor-pointer"
            >
              <option value="population">Population</option>
              <option value="literacy">Literacy Rate</option>
              <option value="urbanization">Urbanization</option>
            </select>
          </div>
        </div>

        {/* Selected District Chips */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-xs text-muted-foreground mr-1">Comparing:</span>
          {selectedDistricts.map((dist, idx) => (
            <span
              key={dist}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border transition-all"
              style={{
                backgroundColor: `${COMPARISON_COLORS[idx % COMPARISON_COLORS.length]}15`,
                borderColor: `${COMPARISON_COLORS[idx % COMPARISON_COLORS.length]}40`,
                color: COMPARISON_COLORS[idx % COMPARISON_COLORS.length]
              }}
            >
              <span
                className="h-2 w-2 rounded-full inline-block"
                style={{ backgroundColor: COMPARISON_COLORS[idx % COMPARISON_COLORS.length] }}
              />
              {dist}
              {selectedDistricts.length > 1 && (
                <button
                  onClick={() => handleRemoveDistrict(dist)}
                  className="hover:opacity-75 transition-opacity ml-0.5"
                  title="Remove district"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
            </span>
          ))}

          {selectedDistricts.length < 3 && (
            <div className="relative inline-block">
              <select
                onChange={(e) => {
                  if (e.target.value) {
                    handleAddDistrict(e.target.value)
                    e.target.value = ""
                  }
                }}
                className="h-7 px-2.5 rounded-full border border-dashed border-primary/40 bg-primary/5 text-primary text-xs font-medium cursor-pointer hover:bg-primary/10 transition-colors"
                defaultValue=""
              >
                <option value="" disabled>+ Add District ({3 - selectedDistricts.length} remaining)</option>
                {GUJARAT_DISTRICTS.filter(d => !selectedDistricts.includes(d)).map(d => (
                  <option key={d} value={d} className="bg-background text-foreground">
                    {d}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent>
        {isLoading ? (
          <div className="h-[300px] flex flex-col items-center justify-center gap-2 text-muted-foreground text-sm">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
            <span>Calculating comparative regression models...</span>
          </div>
        ) : error ? (
          <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-xs flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        ) : comparisonData && comparisonData.combinedChartData.length > 0 ? (
          <div className="space-y-4">
            <div className="h-[320px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={comparisonData.combinedChartData}
                  margin={{ top: 20, right: 30, left: 10, bottom: 10 }}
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
                    axisLine={false}
                    dy={5}
                  />
                  <YAxis
                    stroke={isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.5)"}
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(v) => {
                      if (indicator === 'population') {
                        return v >= 1000000 ? `${(v / 1000000).toFixed(1)}M` : `${v}`
                      }
                      return `${v}${meta?.unit || ''}`
                    }}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "12px",
                      border: `1px solid ${isDark ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.1)"}`,
                      backgroundColor: isDark ? "rgba(15,15,15,0.85)" : "rgba(255,255,255,0.9)",
                      backdropFilter: "blur(10px)",
                      color: isDark ? "#fff" : "#000"
                    }}
                    formatter={(val: unknown) => {
                      if (typeof val === 'number') {
                        return meta?.formatValue(val) ?? String(val)
                      }
                      return String(val)
                    }}
                  />
                  <Legend wrapperStyle={{ paddingTop: "15px", fontSize: "12px" }} />
                  {comparisonData.districts.map((dist, idx) => (
                    <Line
                      key={dist}
                      type="monotone"
                      dataKey={dist}
                      stroke={COMPARISON_COLORS[idx % COMPARISON_COLORS.length]}
                      strokeWidth={2.5}
                      dot={{ r: 4, fill: COMPARISON_COLORS[idx % COMPARISON_COLORS.length] }}
                      activeDot={{ r: 6 }}
                    />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Comparison Data Table */}
            <div className="overflow-x-auto rounded-xl border border-border/40">
              <table className="w-full text-xs text-left">
                <thead className="bg-muted/40 text-muted-foreground uppercase text-[10px] tracking-wider border-b border-border/40">
                  <tr>
                    <th className="py-2.5 px-4 font-semibold">District</th>
                    {comparisonData.years.map(yr => (
                      <th key={yr} className="py-2.5 px-3 font-semibold text-right">{yr}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {comparisonData.series.map((s, idx) => (
                    <tr key={s.district} className="hover:bg-muted/20 transition-colors">
                      <td className="py-2.5 px-4 font-bold flex items-center gap-2">
                        <span
                          className="h-2 w-2 rounded-full inline-block"
                          style={{ backgroundColor: COMPARISON_COLORS[idx % COMPARISON_COLORS.length] }}
                        />
                        {s.district}
                      </td>
                      {s.data.map(d => (
                        <td key={d.year} className="py-2.5 px-3 text-right font-medium">
                          {d.formatted}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : null}
      </CardContent>
    </Card>
  )
}
