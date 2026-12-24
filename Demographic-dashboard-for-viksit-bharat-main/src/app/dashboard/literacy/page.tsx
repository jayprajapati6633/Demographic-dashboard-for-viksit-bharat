import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, BookText, GraduationCap, ArrowUpRight } from "lucide-react"

import { GlobalFilter } from "@/components/filters/global-filter"
import { getAggregatedData, DEMO_DATA_2024 } from "@/lib/demo-data"
import { BarChart } from "@/components/charts/bar-chart"

export default function LiteracyModule() {
  const aggregatedData = getAggregatedData(DEMO_DATA_2024)
  const avgMaleLit = DEMO_DATA_2024.reduce((acc, curr) => acc + curr.education.maleLiteracy, 0) / DEMO_DATA_2024.length
  const avgFemaleLit = DEMO_DATA_2024.reduce((acc, curr) => acc + curr.education.femaleLiteracy, 0) / DEMO_DATA_2024.length
  
  const literacyComparisonData = DEMO_DATA_2024
    .sort((a, b) => b.education.literacyRate - a.education.literacyRate)
    .slice(0, 10)
    .map(d => ({
      name: d.district,
      Male: d.education.maleLiteracy,
      Female: d.education.femaleLiteracy
    }))

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5 border-b border-slate-100 pb-4">
        <h1 className="text-3xl font-extrabold tracking-tight text-[#101b4d]">Literacy Analytics</h1>
        <p className="text-sm text-slate-500">In-depth analysis of literacy rates across gender and district in Gujarat</p>
      </div>

      <GlobalFilter />

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4.5 shadow-xs transition hover:border-emerald-200 hover:shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Overall Literacy Rate</span>
            <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl">
              <GraduationCap className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl sm:text-3xl font-extrabold text-[#101b4d] tracking-tight">{aggregatedData.avgLiteracy.toFixed(1)}%</div>
            <p className="text-xs text-slate-400 flex items-center mt-1">
              <ArrowUpRight className="h-3 w-3 mr-1 text-emerald-600" />
              <span className="text-emerald-600 font-semibold mr-1">+0.5%</span> from last year
            </p>
          </div>
        </div>
        
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4.5 shadow-xs transition hover:border-blue-200 hover:shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Male Literacy Rate</span>
            <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
              <BookOpen className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl sm:text-3xl font-extrabold text-[#101b4d] tracking-tight">{avgMaleLit.toFixed(1)}%</div>
            <p className="text-xs text-slate-400 flex items-center mt-1">
              <ArrowUpRight className="h-3 w-3 mr-1 text-emerald-600" />
              <span className="text-emerald-600 font-semibold mr-1">+0.2%</span> from last year
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-4.5 shadow-xs transition hover:border-pink-200 hover:shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Female Literacy Rate</span>
            <div className="p-2.5 bg-pink-50 text-pink-600 rounded-xl">
              <BookText className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl sm:text-3xl font-extrabold text-[#101b4d] tracking-tight">{avgFemaleLit.toFixed(1)}%</div>
            <p className="text-xs text-slate-400 flex items-center mt-1">
              <ArrowUpRight className="h-3 w-3 mr-1 text-emerald-600" />
              <span className="text-emerald-600 font-semibold mr-1">+1.1%</span> from last year
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-1">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
          <div className="mb-4">
            <h3 className="text-base font-bold text-[#101b4d]">Male vs Female Literacy (Top 10 Districts)</h3>
            <p className="text-xs text-slate-500">Comparative literacy by administrative region</p>
          </div>
          <div className="h-[400px]">
             <BarChart data={literacyComparisonData} xKey="name" yKey="Male" color="#2563eb" />
          </div>
        </div>
      </div>
    </div>
  )
}
