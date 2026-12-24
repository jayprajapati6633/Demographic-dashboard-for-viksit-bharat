"use client"

import { useState } from "react"
import { Download, FileText, Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { GUJARAT_DISTRICTS } from "@/lib/demo-data"

export default function ReportsModule() {
  const [isGenerating, setIsGenerating] = useState(false)

  const handleGenerate = () => {
    setIsGenerating(true)
    setTimeout(() => {
      setIsGenerating(false)
      // Mock download action
      alert("Report generated successfully! (Mock download)")
    }, 2000)
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5 border-b border-slate-100 pb-4">
        <h1 className="text-3xl font-extrabold tracking-tight text-[#101b4d]">Report Generation</h1>
        <p className="text-sm text-slate-500">Generate and export official demographic reports across Gujarat districts</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200/80 bg-white shadow-xs p-6">
          <div className="border-b border-slate-100 pb-4 mb-5">
            <h2 className="text-lg font-bold text-[#101b4d]">Custom Report Builder</h2>
            <p className="text-xs text-slate-500">Configure parameters to export tailored district analytics</p>
          </div>
          <div className="space-y-5">
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-600">Select District</Label>
              <Select defaultValue="all">
                <SelectTrigger className="w-full rounded-xl border-slate-200 bg-white text-xs font-bold text-[#101b4d] h-10 shadow-2xs">
                  <SelectValue placeholder="Select District" />
                </SelectTrigger>
                <SelectContent className="bg-white border-slate-200 rounded-xl shadow-lg max-h-[280px]">
                  <SelectItem value="all">All Districts (Gujarat State Report)</SelectItem>
                  {GUJARAT_DISTRICTS.map(district => (
                    <SelectItem key={district} value={district.toLowerCase()}>
                      {district}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-600">Select Year / Horizon</Label>
              <Select defaultValue="2024">
                <SelectTrigger className="w-full rounded-xl border-slate-200 bg-white text-xs font-bold text-[#101b4d] h-10 shadow-2xs">
                  <SelectValue placeholder="Select Year" />
                </SelectTrigger>
                <SelectContent className="bg-white border-slate-200 rounded-xl shadow-lg">
                  <SelectItem value="2047">2047 (Viksit Bharat Benchmark)</SelectItem>
                  <SelectItem value="2026">2026 (Projected Assessment)</SelectItem>
                  <SelectItem value="2024">2024 (Current)</SelectItem>
                  <SelectItem value="2023">2023</SelectItem>
                  <SelectItem value="2020-2024">2020-2024 (Multi-Year Trend)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-600">Indicators to Include</Label>
              <div className="grid grid-cols-2 gap-3 border border-slate-200 rounded-xl p-4 bg-slate-50/50">
                <div className="flex items-center space-x-2">
                  <Checkbox id="pop" defaultChecked />
                  <label htmlFor="pop" className="text-xs font-medium text-slate-700 cursor-pointer">
                    Population Data
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="edu" defaultChecked />
                  <label htmlFor="edu" className="text-xs font-medium text-slate-700 cursor-pointer">
                    Education & Literacy
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="health" defaultChecked />
                  <label htmlFor="health" className="text-xs font-medium text-slate-700 cursor-pointer">
                    Health Statistics
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="emp" defaultChecked />
                  <label htmlFor="emp" className="text-xs font-medium text-slate-700 cursor-pointer">
                    Employment & LFPR
                  </label>
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-600">Export Format</Label>
              <Select defaultValue="pdf">
                <SelectTrigger className="w-full rounded-xl border-slate-200 bg-white text-xs font-bold text-[#101b4d] h-10 shadow-2xs">
                  <SelectValue placeholder="Select Format" />
                </SelectTrigger>
                <SelectContent className="bg-white border-slate-200 rounded-xl shadow-lg">
                  <SelectItem value="pdf">PDF Institutional Document (.pdf)</SelectItem>
                  <SelectItem value="csv">Data Spreadsheet (.csv)</SelectItem>
                  <SelectItem value="excel">Excel Workbook (.xlsx)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex gap-2 justify-end mt-6 pt-4 border-t border-slate-100">
            <Button variant="outline" className="rounded-xl border-slate-200 bg-white text-slate-700 hover:bg-slate-50 text-xs font-semibold cursor-pointer">
              Preview
            </Button>
            <Button 
              onClick={handleGenerate} 
              disabled={isGenerating} 
              className="rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-5 shadow-xs transition-all cursor-pointer"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Download className="mr-2 h-4 w-4" />
                  Download Report
                </>
              )}
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200/80 bg-white shadow-xs p-6">
            <div className="border-b border-slate-100 pb-4 mb-4">
              <h2 className="text-lg font-bold text-[#101b4d]">Recent Reports</h2>
              <p className="text-xs text-slate-500">Previously generated publications available for immediate download</p>
            </div>
            <div>
              <div className="space-y-3">
                {[
                  { name: "Gujarat_State_Overview_2024.pdf", date: "Oct 12, 2024", size: "2.4 MB" },
                  { name: "Ahmedabad_Demographics_Trend.csv", date: "Oct 10, 2024", size: "840 KB" },
                  { name: "Health_Infrastructure_Comparison.pdf", date: "Oct 05, 2024", size: "1.8 MB" }
                ].map((file, i) => (
                  <div key={i} className="flex items-center justify-between p-3.5 border border-slate-200/70 rounded-xl bg-slate-50/40 hover:bg-blue-50/40 hover:border-blue-200 transition-all">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
                        <FileText className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#101b4d]">{file.name}</p>
                        <p className="text-[11px] text-slate-400">{file.date} • {file.size}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon" className="rounded-xl text-slate-500 hover:text-blue-600 hover:bg-white cursor-pointer shadow-2xs">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
