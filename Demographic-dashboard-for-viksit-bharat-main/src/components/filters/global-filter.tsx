"use client"

import { useState } from "react"
import { Filter, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { GUJARAT_DISTRICTS } from "@/lib/demo-data"

export interface FilterState {
  year: string;
  district: string;
  gender: string;
  regionType: string;
}

interface GlobalFilterProps {
  onFilterChange?: (filters: FilterState) => void
}

export function GlobalFilter({ onFilterChange }: GlobalFilterProps) {
  const [filters, setFilters] = useState<FilterState>({
    year: "2026",
    district: "all",
    gender: "all",
    regionType: "all"
  })

  const handleChange = (key: keyof FilterState, value: string | null | undefined) => {
    setFilters(prev => ({ ...prev, [key]: value || "" }))
  }

  const handleApply = () => {
    if (onFilterChange) onFilterChange(filters)
  }

  const handleReset = () => {
    const defaultFilters = { year: "2026", district: "all", gender: "all", regionType: "all" }
    setFilters(defaultFilters)
    if (onFilterChange) onFilterChange(defaultFilters)
  }

  return (
    <div className="rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50/60 via-indigo-50/30 to-white p-4 mb-6 shadow-2xs">
      <div className="flex items-center text-xs font-bold uppercase tracking-wider text-[#101b4d] mb-3">
        <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-blue-600 text-white shadow-2xs mr-2.5">
          <Filter className="h-3.5 w-3.5" />
        </span>
        <span>Demographic Data Filters</span>
      </div>
      <div className="flex flex-col md:flex-row gap-3 items-end">
        <div className="space-y-1 flex-1 min-w-[140px] w-full">
          <label className="text-[11px] font-semibold text-slate-500 ml-1">Year</label>
          <Select value={filters.year} onValueChange={(val) => handleChange("year", val)}>
            <SelectTrigger className="bg-white border-slate-200 text-xs font-bold text-[#101b4d] rounded-xl h-10 shadow-2xs hover:border-blue-300 focus:ring-2 focus:ring-blue-500/20">
              <SelectValue placeholder="Select Year" />
            </SelectTrigger>
            <SelectContent className="bg-white border border-slate-200 rounded-xl shadow-lg">
              <SelectItem value="2026">2026 (Est)</SelectItem>
              <SelectItem value="2024">2024</SelectItem>
              <SelectItem value="2023">2023</SelectItem>
              <SelectItem value="2011">2011 (Census)</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-1 flex-1 min-w-[160px] w-full">
          <label className="text-[11px] font-semibold text-slate-500 ml-1">District</label>
          <Select value={filters.district} onValueChange={(val) => handleChange("district", val)}>
            <SelectTrigger className="bg-white border-slate-200 text-xs font-bold text-[#101b4d] rounded-xl h-10 shadow-2xs hover:border-blue-300 focus:ring-2 focus:ring-blue-500/20">
              <SelectValue placeholder="All Districts" />
            </SelectTrigger>
            <SelectContent className="bg-white border border-slate-200 rounded-xl shadow-lg max-h-[300px]">
              <SelectItem value="all">All Districts (Gujarat)</SelectItem>
              {GUJARAT_DISTRICTS.map(district => (
                <SelectItem key={district} value={district.toLowerCase()}>
                  {district}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-1 flex-1 min-w-[140px] w-full">
          <label className="text-[11px] font-semibold text-slate-500 ml-1">Gender</label>
          <Select value={filters.gender} onValueChange={(val) => handleChange("gender", val)}>
            <SelectTrigger className="bg-white border-slate-200 text-xs font-bold text-[#101b4d] rounded-xl h-10 shadow-2xs hover:border-blue-300 focus:ring-2 focus:ring-blue-500/20">
              <SelectValue placeholder="All Genders" />
            </SelectTrigger>
            <SelectContent className="bg-white border border-slate-200 rounded-xl shadow-lg">
              <SelectItem value="all">All Genders</SelectItem>
              <SelectItem value="male">Male</SelectItem>
              <SelectItem value="female">Female</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1 flex-1 min-w-[140px] w-full">
          <label className="text-[11px] font-semibold text-slate-500 ml-1">Region Type</label>
          <Select value={filters.regionType} onValueChange={(val) => handleChange("regionType", val)}>
            <SelectTrigger className="bg-white border-slate-200 text-xs font-bold text-[#101b4d] rounded-xl h-10 shadow-2xs hover:border-blue-300 focus:ring-2 focus:ring-blue-500/20">
              <SelectValue placeholder="All Regions" />
            </SelectTrigger>
            <SelectContent className="bg-white border border-slate-200 rounded-xl shadow-lg">
              <SelectItem value="all">All Regions</SelectItem>
              <SelectItem value="urban">Urban</SelectItem>
              <SelectItem value="rural">Rural</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2 mt-4 md:mt-0 w-full md:w-auto">
          <Button 
            onClick={handleApply} 
            className="flex-1 md:flex-initial rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs h-10 px-5 shadow-xs transition-all cursor-pointer"
          >
            Apply Filters
          </Button>
          <Button 
            onClick={handleReset} 
            variant="outline" 
            size="icon" 
            title="Reset Filters"
            className="rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-rose-600 h-10 w-10 transition-all cursor-pointer shadow-2xs"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
