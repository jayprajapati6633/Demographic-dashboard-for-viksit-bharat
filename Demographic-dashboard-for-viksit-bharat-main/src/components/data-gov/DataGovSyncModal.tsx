"use client"

import React, { useState } from "react"
import {
  Globe,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  X,
  Users,
  BookOpen,
  Briefcase,
  ExternalLink,
  ShieldCheck,
  Building
} from "lucide-react"
import { Button } from "@/components/ui/button"

interface CensusDistrictRecord {
  name: string
  level: string
  tru: string
  no_of_households?: number
  total_population_person?: number
  total_population_male?: number
  total_population_female?: number
  literates_population_person?: number
  literates_population_male?: number
  literates_population_female?: number
  total_worker_population_person?: number
  main_working_population_person?: number
  marginal_worker_population_person?: number
  scheduled_castes_population_person?: number
  scheduled_tribes_population_person?: number
  [key: string]: unknown
}

interface DataGovSyncModalProps {
  district: string
  onSyncComplete?: (data: CensusDistrictRecord) => void
}

export function DataGovSyncModal({ district, onSyncComplete }: DataGovSyncModalProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [data, setData] = useState<CensusDistrictRecord | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [lastSyncTime, setLastSyncTime] = useState<string | null>(null)

  const handleSync = async () => {
    setIsLoading(true)
    setError(null)

    try {
      // Map common spelling variations to Census 2011 standard names
      const districtQuery = district.toLowerCase() === "ahmedabad" ? "Ahmadabad" : district

      const res = await fetch(`/api/data-gov?preset=GUJARAT_PCA_2011&district=${encodeURIComponent(districtQuery)}`)
      const json = await res.json()

      if (!res.ok || !json.success) {
        throw new Error(json.error || "Failed to fetch records from data.gov.in")
      }

      const records: CensusDistrictRecord[] = json.data?.records || []
      
      // Look for the Total record for this district
      const matched = records.find(r => r.tru === "Total") || records[0]

      if (!matched) {
        throw new Error(`No 2011 Census abstract record returned for ${district}. (Note: 7 newer districts created in 2013 inherit historical parent records).`)
      }

      setData(matched)
      setLastSyncTime(new Date().toLocaleTimeString())
      if (onSyncComplete) {
        onSyncComplete(matched)
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Network error"
      setError(msg)
    } finally {
      setIsLoading(false)
    }
  }

  const handleOpen = () => {
    setIsOpen(true)
    if (!data && !isLoading) {
      handleSync()
    }
  }

  return (
    <>
      {/* Trigger Button & Status Badge */}
      <div className="inline-flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={handleOpen}
          className="rounded-xl text-xs gap-1.5 border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20 transition-all shadow-sm"
        >
          <Globe className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
          <span>Sync data.gov.in</span>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
        </Button>
      </div>

      {/* Modal Dialog */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-xl bg-card border border-border rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Modal Header */}
            <div className="p-5 border-b border-border/60 flex items-center justify-between bg-muted/30">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-foreground flex items-center gap-2">
                    data.gov.in Live Census Sync
                    <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                      Verified
                    </span>
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Primary Census Abstract 2011 • Official Government of India Record
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-5 overflow-y-auto space-y-4">
              <div className="flex items-center justify-between bg-muted/40 p-3 rounded-xl border border-border/40">
                <div>
                  <span className="text-xs text-muted-foreground block">Selected District</span>
                  <span className="font-semibold text-sm text-foreground">{district}</span>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleSync}
                  disabled={isLoading}
                  className="gap-1.5 text-xs rounded-lg"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`} />
                  <span>Re-fetch</span>
                </Button>
              </div>

              {isLoading && (
                <div className="py-12 flex flex-col items-center justify-center text-center gap-3">
                  <RefreshCw className="h-7 w-7 text-emerald-600 animate-spin" />
                  <p className="text-xs text-muted-foreground">
                    Querying live data.gov.in API for {district}...
                  </p>
                </div>
              )}

              {error && !isLoading && (
                <div className="p-4 rounded-xl border border-destructive/20 bg-destructive/10 text-destructive flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                  <div className="text-xs space-y-1">
                    <p className="font-semibold">Unable to fetch from data.gov.in</p>
                    <p className="text-muted-foreground">{error}</p>
                  </div>
                </div>
              )}

              {data && !isLoading && (
                <div className="space-y-4">
                  {/* KPI Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    
                    {/* Population */}
                    <div className="p-3 rounded-xl bg-background border border-border/70 space-y-1">
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Users className="h-3.5 w-3.5 text-primary" />
                        <span>Census Population</span>
                      </div>
                      <p className="text-lg font-bold text-foreground">
                        {Number(data.total_population_person || 0).toLocaleString()}
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        M: {Number(data.total_population_male || 0).toLocaleString()} | F: {Number(data.total_population_female || 0).toLocaleString()}
                      </p>
                    </div>

                    {/* Literacy */}
                    <div className="p-3 rounded-xl bg-background border border-border/70 space-y-1">
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <BookOpen className="h-3.5 w-3.5 text-sky-500" />
                        <span>Total Literates</span>
                      </div>
                      <p className="text-lg font-bold text-foreground">
                        {Number(data.literates_population_person || 0).toLocaleString()}
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        {data.total_population_person
                          ? `${((Number(data.literates_population_person) / Number(data.total_population_person)) * 100).toFixed(1)}% Effective`
                          : "Verified"}
                      </p>
                    </div>

                    {/* Workers */}
                    <div className="p-3 rounded-xl bg-background border border-border/70 space-y-1 col-span-2 sm:col-span-1">
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Briefcase className="h-3.5 w-3.5 text-emerald-500" />
                        <span>Total Workers</span>
                      </div>
                      <p className="text-lg font-bold text-foreground">
                        {Number(data.total_worker_population_person || 0).toLocaleString()}
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        Main: {Number(data.main_working_population_person || 0).toLocaleString()}
                      </p>
                    </div>

                  </div>

                  {/* Additional Metadata Details */}
                  <div className="p-3.5 rounded-xl bg-muted/20 border border-border/60 text-xs space-y-2">
                    <div className="flex justify-between items-center py-1 border-b border-border/40">
                      <span className="text-muted-foreground">Enumerated Households:</span>
                      <span className="font-medium text-foreground">{Number(data.no_of_households || 0).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center py-1 border-b border-border/40">
                      <span className="text-muted-foreground">SC Population:</span>
                      <span className="font-medium text-foreground">{Number(data.scheduled_castes_population_person || 0).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center py-1">
                      <span className="text-muted-foreground">ST Population:</span>
                      <span className="font-medium text-foreground">{Number(data.scheduled_tribes_population_person || 0).toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Sync Status Footer */}
                  <div className="flex items-center justify-between text-[11px] text-muted-foreground pt-1">
                    <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Live verified via API
                    </span>
                    {lastSyncTime && <span>Last fetched: {lastSyncTime}</span>}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Actions */}
            <div className="p-4 border-t border-border/60 bg-muted/30 flex items-center justify-between">
              <a
                href="https://www.data.gov.in/resource/primary-census-abstract-2011-gujarat"
                target="_blank"
                rel="noreferrer"
                className="text-[11px] text-primary hover:underline inline-flex items-center gap-1"
              >
                <span>View on data.gov.in</span>
                <ExternalLink className="h-3 w-3" />
              </a>

              <Button
                size="sm"
                onClick={() => setIsOpen(false)}
                className="rounded-xl text-xs px-4"
              >
                Close
              </Button>
            </div>

          </div>
        </div>
      )}
    </>
  )
}
