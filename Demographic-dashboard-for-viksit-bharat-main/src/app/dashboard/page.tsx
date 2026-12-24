"use client"

import React, { useState } from "react"
import {
  Users,
  GraduationCap,
  Briefcase,
  HeartPulse,
  Building2,
  BarChart3,
  BookOpen,
  Search,
  LayoutGrid,
} from "lucide-react"
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  PieChart,
  Pie,
} from "recharts"

// 1. Population Trend (Gujarat) Data
const populationTrendData = [
  { year: "2001", sub: "", population: 50.7, label: "50.7M" },
  { year: "2011", sub: "", population: 60.4, label: "60.4M" },
  { year: "2026", sub: "(Baseline)", population: 72.7, label: "72.7M" },
  { year: "2031", sub: "(Predicted)", population: 78.2, label: "78.2M" },
  { year: "2047", sub: "(Predicted)", population: 88.5, label: "88.5M" },
]

// 2. Key Indicators (2026 Baseline) Data
const keyIndicatorsData = [
  { name: "Literacy Rate", sub: "", value: 85.4, color: "#38bdf8", label: "85.4%" },
  { name: "Employment Rate", sub: "", value: 46.8, color: "#10b981", label: "46.8%" },
  { name: "Urban Population", sub: "", value: 48.2, color: "#f97316", label: "48.2%" },
  { name: "Healthcare Access", sub: "(Hospitals/10L)", value: 17.1, color: "#8b5cf6", label: "17.1%" },
]

// 3. Population by Gender (2026 Baseline) Data
const genderData = [
  { name: "Male", value: 37.4, percentage: "51.4%", count: "37.4M", color: "#38bdf8" },
  { name: "Female", value: 35.3, percentage: "48.6%", count: "35.3M", color: "#f43f5e" },
]

// 4. Employment by Sector (2026 Baseline) Data
const sectorData = [
  { name: "Services", value: 13.82, percentage: "40.5%", count: "13.82M", color: "#3b82f6" },
  { name: "Manufacturing", value: 10.15, percentage: "29.7%", count: "10.15M", color: "#06b6d4" },
  { name: "Agriculture", value: 2.39, percentage: "7.0%", count: "2.39M", color: "#10b981" },
  { name: "Construction", value: 3.92, percentage: "11.5%", count: "3.92M", color: "#f97316" },
  { name: "Others", value: 3.86, percentage: "11.3%", count: "3.86M", color: "#ec4899" },
]

// 5. Top 5 Districts by Population (2026 Baseline)
const top5Districts = [
  { name: "Ahmedabad", population: "9.18M", widthPercent: 100, color: "from-purple-600 to-indigo-600" },
  { name: "Surat", population: "7.85M", widthPercent: 85.5, color: "from-purple-500 to-indigo-500" },
  { name: "Vadodara", population: "5.14M", widthPercent: 56.0, color: "from-purple-400 to-indigo-400" },
  { name: "Rajkot", population: "3.14M", widthPercent: 34.2, color: "from-purple-300 to-indigo-300" },
  { name: "Bhavnagar", population: "2.38M", widthPercent: 25.9, color: "from-purple-200 to-indigo-200" },
]

// 6. District-wise Key Indicators (2026 Baseline) Table Data
const allDistrictsData = [
  { id: 1, district: "Ahmedabad", population: "8,719,397", literacy: 89.5, employment: 56.7, urban: 86.7, sexRatio: 915, hospitals: 142 },
  { id: 2, district: "Surat", population: "7,208,000", literacy: 87.2, employment: 58.4, urban: 81.2, sexRatio: 918, hospitals: 126 },
  { id: 3, district: "Vadodara", population: "4,917,024", literacy: 85.6, employment: 51.2, urban: 76.4, sexRatio: 922, hospitals: 118 },
  { id: 4, district: "Rajkot", population: "2,079,166", literacy: 84.1, employment: 54.1, urban: 68.2, sexRatio: 934, hospitals: 102 },
  { id: 5, district: "Bhavnagar", population: "2,123,547", literacy: 82.4, employment: 49.6, urban: 62.1, sexRatio: 942, hospitals: 95 },
  { id: 6, district: "Gandhinagar", population: "1,391,753", literacy: 87.1, employment: 52.3, urban: 43.1, sexRatio: 920, hospitals: 84 },
  { id: 7, district: "Jamnagar", population: "1,407,635", literacy: 80.4, employment: 50.8, urban: 51.3, sexRatio: 938, hospitals: 76 },
  { id: 8, district: "Junagadh", population: "1,525,605", literacy: 79.8, employment: 48.9, urban: 33.1, sexRatio: 952, hospitals: 71 },
  { id: 9, district: "Anand", population: "2,092,745", literacy: 84.4, employment: 53.2, urban: 30.3, sexRatio: 921, hospitals: 88 },
  { id: 10, district: "Bharuch", population: "1,551,019", literacy: 81.5, employment: 55.4, urban: 33.8, sexRatio: 924, hospitals: 82 },
  { id: 11, district: "Kutch", population: "2,092,371", literacy: 70.6, employment: 54.8, urban: 34.8, sexRatio: 908, hospitals: 79 },
  { id: 12, district: "Mehsana", population: "2,035,064", literacy: 83.6, employment: 51.7, urban: 25.3, sexRatio: 926, hospitals: 85 },
  { id: 13, district: "Panchmahal", population: "1,642,268", literacy: 70.9, employment: 47.1, urban: 14.0, sexRatio: 949, hospitals: 64 },
  { id: 14, district: "Banaskantha", population: "3,120,506", literacy: 65.3, employment: 48.2, urban: 13.3, sexRatio: 936, hospitals: 92 },
  { id: 15, district: "Amreli", population: "1,514,190", literacy: 74.2, employment: 46.5, urban: 25.5, sexRatio: 964, hospitals: 68 },
  { id: 16, district: "Valsad", population: "1,705,678", literacy: 78.6, employment: 52.9, urban: 37.2, sexRatio: 922, hospitals: 74 },
  { id: 17, district: "Sabarkantha", population: "1,388,671", literacy: 76.6, employment: 49.3, urban: 17.5, sexRatio: 950, hospitals: 66 },
  { id: 18, district: "Surendranagar", population: "1,756,268", literacy: 72.8, employment: 51.0, urban: 28.3, sexRatio: 930, hospitals: 70 },
  { id: 19, district: "Dahod", population: "2,127,086", literacy: 58.8, employment: 45.8, urban: 9.0, sexRatio: 986, hospitals: 58 },
  { id: 20, district: "Navsari", population: "1,329,672", literacy: 83.8, employment: 50.4, urban: 30.8, sexRatio: 961, hospitals: 67 },
  { id: 21, district: "Kheda", population: "2,299,885", literacy: 82.6, employment: 51.8, urban: 22.8, sexRatio: 940, hospitals: 80 },
  { id: 22, district: "Patan", population: "1,343,734", literacy: 72.3, employment: 48.7, urban: 20.9, sexRatio: 935, hospitals: 62 },
  { id: 23, district: "Porbandar", population: "585,449", literacy: 75.8, employment: 47.9, urban: 48.8, sexRatio: 950, hospitals: 42 },
  { id: 24, district: "Morbi", population: "960,329", literacy: 80.2, employment: 57.1, urban: 37.6, sexRatio: 925, hospitals: 59 },
  { id: 25, district: "Gir Somnath", population: "1,217,477", literacy: 76.5, employment: 49.2, urban: 28.1, sexRatio: 960, hospitals: 61 },
  { id: 26, district: "Devbhumi Dwarka", population: "752,484", literacy: 71.4, employment: 48.0, urban: 28.7, sexRatio: 945, hospitals: 48 },
  { id: 27, district: "Aravalli", population: "1,039,918", literacy: 74.5, employment: 47.6, urban: 12.1, sexRatio: 954, hospitals: 52 },
  { id: 28, district: "Botad", population: "652,556", literacy: 73.2, employment: 50.1, urban: 33.2, sexRatio: 931, hospitals: 46 },
  { id: 29, district: "Mahisagar", population: "994,624", literacy: 71.9, employment: 46.8, urban: 9.6, sexRatio: 955, hospitals: 50 },
  { id: 30, district: "Chhota Udepur", population: "1,071,831", literacy: 65.2, employment: 48.9, urban: 7.2, sexRatio: 978, hospitals: 49 },
  { id: 31, district: "Narmada", population: "590,297", literacy: 72.3, employment: 49.5, urban: 10.5, sexRatio: 961, hospitals: 41 },
  { id: 32, district: "Tapi", population: "807,022", literacy: 68.3, employment: 51.2, urban: 9.8, sexRatio: 1007, hospitals: 44 },
  { id: 33, district: "Dang", population: "228,291", literacy: 75.2, employment: 50.4, urban: 10.8, sexRatio: 1006, hospitals: 28 },
]

export default function DashboardOverviewPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredDistricts = allDistrictsData.filter((d) =>
    d.district.toLowerCase().includes(searchTerm.toLowerCase().trim())
  )

  return (
    <div className="space-y-4 sm:space-y-5 pb-8">
      {/* 1. TOP HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#101b4d] tracking-tight">
            Overview
          </h1>
          <p className="text-xs sm:text-[13px] text-slate-500 mt-0.5">
            Explore key demographic and socioeconomic indicators of Gujarat across all districts.
          </p>
        </div>

        {/* Right Banner Card with Indian Tricolor Wave & Gujarat Heritage Silhouette */}
        <div className="rounded-2xl border border-blue-100 bg-gradient-to-r from-sky-50/90 via-blue-50/70 to-amber-50/30 p-2.5 sm:p-3 pr-2 flex items-center justify-between gap-3 shadow-2xs shrink-0 max-w-sm sm:max-w-md relative overflow-hidden">
          <div className="space-y-0.5 pl-1.5 z-10">
            <p className="text-[10px] font-semibold text-slate-500 tracking-tight">
              Towards a Developed Gujarat
            </p>
            <p className="text-[15px] sm:text-[16px] font-black text-blue-900 leading-tight tracking-tight">
              Viksit Bharat 2047
            </p>
          </div>
          <div className="relative h-12 sm:h-13 w-32 sm:w-40 shrink-0 rounded-xl overflow-hidden shadow-2xs border border-white/60">
            <img
              src="/overview_banner_art.jpg"
              alt="Viksit Bharat Gujarat Skyline Banner"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </div>

      {/* 2. ROW 1: 5 KEY METRIC CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-3.5">
        {/* Card 1: Total Population */}
        <div className="rounded-2xl border border-[#dbe8fd] bg-[#f0f6ff] p-3.5 sm:p-4 shadow-2xs flex items-center gap-3 transition-all hover:shadow-xs">
          <div className="h-10 w-10 shrink-0 rounded-xl bg-[#2563eb] text-white flex items-center justify-center shadow-xs">
            <Users className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-slate-600 truncate">Total Population (2026 Proj.)</p>
            <p className="text-[17px] sm:text-[19px] font-black text-[#101b4d] tracking-tight leading-tight mt-0.5">
              72.7 Million
            </p>
            <p className="text-[10px] font-semibold text-emerald-600 mt-0.5">
              ↑ 20.3% <span className="font-normal text-slate-500">from Census 2011</span>
            </p>
          </div>
        </div>

        {/* Card 2: Literacy Rate */}
        <div className="rounded-2xl border border-[#d1fae5] bg-[#ecfdf5] p-3.5 sm:p-4 shadow-2xs flex items-center gap-3 transition-all hover:shadow-xs">
          <div className="h-10 w-10 shrink-0 rounded-xl bg-[#10b981] text-white flex items-center justify-center shadow-xs">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-slate-600 truncate">Literacy Rate (2026 Est.)</p>
            <p className="text-[17px] sm:text-[19px] font-black text-[#101b4d] tracking-tight leading-tight mt-0.5">
              85.4%
            </p>
            <p className="text-[10px] font-semibold text-emerald-600 mt-0.5">
              ↑ 7.4% <span className="font-normal text-slate-500">from Census 2011</span>
            </p>
          </div>
        </div>

        {/* Card 3: Employment Rate */}
        <div className="rounded-2xl border border-[#fed7aa] bg-[#fff7ed] p-3.5 sm:p-4 shadow-2xs flex items-center gap-3 transition-all hover:shadow-xs">
          <div className="h-10 w-10 shrink-0 rounded-xl bg-[#f97316] text-white flex items-center justify-center shadow-xs">
            <Briefcase className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-slate-600 truncate">Employment Rate (2026 Est.)</p>
            <p className="text-[17px] sm:text-[19px] font-black text-[#101b4d] tracking-tight leading-tight mt-0.5">
              46.8%
            </p>
            <p className="text-[10px] font-semibold text-emerald-600 mt-0.5">
              ↑ 1.5% <span className="font-normal text-slate-500">from Census 2011</span>
            </p>
          </div>
        </div>

        {/* Card 4: Healthcare Access */}
        <div className="rounded-2xl border border-[#ffe4e6] bg-[#fff1f2] p-3.5 sm:p-4 shadow-2xs flex items-center gap-3 transition-all hover:shadow-xs">
          <div className="h-10 w-10 shrink-0 rounded-xl bg-[#f43f5e] text-white flex items-center justify-center shadow-xs">
            <HeartPulse className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-slate-600 truncate">Healthcare Access (2026 Est.)</p>
            <p className="text-[17px] sm:text-[19px] font-black text-[#101b4d] tracking-tight leading-tight mt-0.5">
              1,240
            </p>
            <p className="text-[10px] font-normal text-slate-500 mt-0.5">Hospitals in Gujarat</p>
          </div>
        </div>

        {/* Card 5: Urban Population */}
        <div className="rounded-2xl border border-[#f3e8ff] bg-[#faf5ff] p-3.5 sm:p-4 shadow-2xs flex items-center gap-3 transition-all hover:shadow-xs">
          <div className="h-10 w-10 shrink-0 rounded-xl bg-[#a855f7] text-white flex items-center justify-center shadow-xs">
            <Building2 className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-slate-600 truncate">Urban Population (2026 Est.)</p>
            <p className="text-[17px] sm:text-[19px] font-black text-[#101b4d] tracking-tight leading-tight mt-0.5">
              48.2%
            </p>
            <p className="text-[10px] font-semibold text-emerald-600 mt-0.5">
              ↑ 5.6% <span className="font-normal text-slate-500">from Census 2011</span>
            </p>
          </div>
        </div>
      </div>

      {/* 3. ROW 2: THREE CHARTS (Population Trend, Key Indicators, Population by Gender) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-4">
        {/* Chart 1: Population Trend (Gujarat) */}
        <div className="lg:col-span-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-2">
            <div className="text-blue-600">
              <Users className="h-4 w-4" />
            </div>
            <h2 className="text-xs sm:text-[13px] font-bold text-slate-800">
              Population Trend (Gujarat)
            </h2>
          </div>

          <div className="h-[210px] w-full mt-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={populationTrendData}
                margin={{ top: 20, right: 10, left: -20, bottom: 12 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis
                  dataKey="year"
                  stroke="#64748b"
                  fontSize={9}
                  tickLine={false}
                  axisLine={{ stroke: "#e2e8f0" }}
                  interval={0}
                  tick={(props: any) => {
                    const { x, y, payload } = props
                    const item = populationTrendData.find((d) => d.year === payload.value)
                    return (
                      <g transform={`translate(${x},${y})`}>
                        <text
                          x={0}
                          y={0}
                          dy={10}
                          textAnchor="middle"
                          fill="#64748b"
                          fontSize={9}
                          fontWeight={500}
                        >
                          {payload.value}
                        </text>
                        {item?.sub && (
                          <text
                            x={0}
                            y={0}
                            dy={21}
                            textAnchor="middle"
                            fill="#94a3b8"
                            fontSize={7.5}
                          >
                            {item.sub}
                          </text>
                        )}
                      </g>
                    )
                  }}
                />
                <YAxis
                  stroke="#64748b"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  domain={[0, 90]}
                  ticks={[0, 20, 40, 60, 80]}
                  label={{
                    value: "Population (Millions)",
                    angle: -90,
                    position: "insideLeft",
                    offset: 25,
                    fontSize: 9,
                    fill: "#94a3b8",
                  }}
                />
                <Tooltip
                  cursor={{ fill: "rgba(56, 189, 248, 0.08)" }}
                  contentStyle={{
                    borderRadius: "10px",
                    border: "1px solid #e2e8f0",
                    fontSize: "11px",
                    padding: "6px 10px",
                  }}
                  formatter={(val: any) => [`${val} Million`, "Population"]}
                />
                <Bar
                  dataKey="population"
                  fill="#60a5fa"
                  radius={[5, 5, 0, 0]}
                  label={{
                    position: "top",
                    fill: "#1e293b",
                    fontSize: 9.5,
                    fontWeight: 700,
                    formatter: (v: any) => `${v}M`,
                  }}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Key Indicators (2021) */}
        <div className="lg:col-span-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-2">
            <div className="text-blue-600">
              <BarChart3 className="h-4 w-4" />
            </div>
            <h2 className="text-xs sm:text-[13px] font-bold text-slate-800">
              Key Indicators (2026 Baseline)
            </h2>
          </div>

          <div className="h-[210px] w-full mt-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={keyIndicatorsData}
                margin={{ top: 20, right: 10, left: -25, bottom: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis
                  dataKey="name"
                  stroke="#64748b"
                  fontSize={8.5}
                  tickLine={false}
                  axisLine={{ stroke: "#e2e8f0" }}
                  interval={0}
                  tick={(props: any) => {
                    const { x, y, payload } = props
                    const item = keyIndicatorsData.find((d) => d.name === payload.value)
                    return (
                      <g transform={`translate(${x},${y})`}>
                        <text
                          x={0}
                          y={0}
                          dy={10}
                          textAnchor="middle"
                          fill="#64748b"
                          fontSize={8.5}
                          fontWeight={500}
                        >
                          {payload.value}
                        </text>
                        {item?.sub && (
                          <text
                            x={0}
                            y={0}
                            dy={21}
                            textAnchor="middle"
                            fill="#94a3b8"
                            fontSize={7.5}
                          >
                            {item.sub}
                          </text>
                        )}
                      </g>
                    )
                  }}
                />
                <YAxis
                  stroke="#64748b"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  domain={[0, 100]}
                  ticks={[0, 20, 40, 60, 80, 100]}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: "10px",
                    border: "1px solid #e2e8f0",
                    fontSize: "11px",
                    padding: "6px 10px",
                  }}
                  formatter={(val: any) => [`${val}%`, "Value"]}
                />
                <Bar
                  dataKey="value"
                  radius={[5, 5, 0, 0]}
                  label={{
                    position: "top",
                    fill: "#1e293b",
                    fontSize: 9.5,
                    fontWeight: 700,
                    formatter: (v: any) => `${v}%`,
                  }}
                >
                  {keyIndicatorsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Population by Gender (2021) */}
        <div className="lg:col-span-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-2">
            <div className="text-rose-500">
              <Users className="h-4 w-4" />
            </div>
            <h2 className="text-xs sm:text-[13px] font-bold text-slate-800">
              Population by Gender (2026 Baseline)
            </h2>
          </div>

          <div className="flex items-center justify-between h-[210px] w-full px-2">
            {/* Donut Chart with Centered Total */}
            <div className="relative h-full w-[55%] flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={genderData}
                    cx="50%"
                    cy="50%"
                    innerRadius={48}
                    outerRadius={72}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {genderData.map((entry, index) => (
                      <Cell key={`gender-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      borderRadius: "10px",
                      border: "1px solid #e2e8f0",
                      fontSize: "11px",
                      padding: "6px 10px",
                    }}
                    formatter={(val: any, name: any, item: any) => [
                      `${val}M (${item.payload.percentage})`,
                      name,
                    ]}
                  />
                </PieChart>
              </ResponsiveContainer>
              {/* Centered Stat */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-[16px] font-black text-slate-900 leading-none">
                  70.1M
                </span>
                <span className="text-[10px] font-semibold text-slate-400 mt-0.5">
                  Total
                </span>
              </div>
            </div>

            {/* Legend on Right Side */}
            <div className="w-[45%] flex flex-col justify-center space-y-3.5 pl-2">
              <div className="flex items-start gap-2">
                <span className="h-3 w-3 rounded-full bg-[#38bdf8] shrink-0 mt-0.5" />
                <div>
                  <div className="text-[11px] font-bold text-slate-800 leading-tight">
                    Male
                  </div>
                  <div className="text-[11px] font-extrabold text-slate-900 mt-0.5">
                    51.1%{" "}
                    <span className="text-slate-400 font-semibold text-[10px]">
                      35.8M
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <span className="h-3 w-3 rounded-full bg-[#f43f5e] shrink-0 mt-0.5" />
                <div>
                  <div className="text-[11px] font-bold text-slate-800 leading-tight">
                    Female
                  </div>
                  <div className="text-[11px] font-extrabold text-slate-900 mt-0.5">
                    48.9%{" "}
                    <span className="text-slate-400 font-semibold text-[10px]">
                      34.3M
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. ROW 3: THREE WIDGETS (Employment by Sector, Education Overview, Top 5 Districts) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-4">
        {/* Widget 1: Employment by Sector (2021) */}
        <div className="lg:col-span-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-2">
            <div className="text-blue-600">
              <Building2 className="h-4 w-4" />
            </div>
            <h2 className="text-xs sm:text-[13px] font-bold text-slate-800">
              Employment by Sector (2026 Baseline)
            </h2>
          </div>

          <div className="flex items-center justify-between h-[210px] w-full px-1">
            {/* Donut Chart with Centered Total */}
            <div className="relative h-full w-[48%] flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sectorData}
                    cx="50%"
                    cy="50%"
                    innerRadius={44}
                    outerRadius={68}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {sectorData.map((entry, index) => (
                      <Cell key={`sector-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      borderRadius: "10px",
                      border: "1px solid #e2e8f0",
                      fontSize: "11px",
                      padding: "6px 10px",
                    }}
                    formatter={(val: any, name: any, item: any) => [
                      `${val}M (${item.payload.percentage})`,
                      name,
                    ]}
                  />
                </PieChart>
              </ResponsiveContainer>
              {/* Centered Stat */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-[15px] font-black text-slate-900 leading-none">
                  31.8M
                </span>
                <span className="text-[9.5px] font-semibold text-slate-400 mt-0.5">
                  Employed
                </span>
              </div>
            </div>

            {/* Detailed Legend on Right Side */}
            <div className="w-[52%] flex flex-col justify-center space-y-1.5 pl-1">
              {sectorData.map((s) => (
                <div key={s.name} className="flex items-center justify-between text-[10.5px]">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span
                      className="h-2.5 w-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: s.color }}
                    />
                    <span className="font-semibold text-slate-700 truncate">{s.name}</span>
                  </div>
                  <div className="font-extrabold text-slate-900 ml-1 text-right shrink-0">
                    {s.percentage}{" "}
                    <span className="text-slate-400 font-medium text-[9.5px]">
                      {s.count}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Widget 2: Education Overview (2021) */}
        <div className="lg:col-span-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-2">
            <div className="text-pink-600">
              <GraduationCap className="h-4 w-4" />
            </div>
            <h2 className="text-xs sm:text-[13px] font-bold text-slate-800">
              Education Overview (2026 Baseline)
            </h2>
          </div>

          <div className="space-y-2.5 my-auto">
            {/* Item 1 */}
            <div className="rounded-xl border border-blue-100/60 bg-blue-50/40 p-2.5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                  <BookOpen className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-black text-slate-900 leading-tight">78.0%</p>
                  <p className="text-[10px] text-slate-500 font-medium">Literacy Rate</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10.5px] font-bold text-emerald-600 leading-tight">↑ 6.8%</p>
                <p className="text-[9.5px] text-slate-400">from 2011</p>
              </div>
            </div>

            {/* Item 2 */}
            <div className="rounded-xl border border-blue-100/60 bg-blue-50/40 p-2.5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                  <Users className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-black text-slate-900 leading-tight">96.2%</p>
                  <p className="text-[10px] text-slate-500 font-medium">Primary School Enrolment</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10.5px] font-bold text-emerald-600 leading-tight">↑ 4.1%</p>
                <p className="text-[9.5px] text-slate-400">from 2011</p>
              </div>
            </div>

            {/* Item 3 */}
            <div className="rounded-xl border border-purple-100/60 bg-purple-50/40 p-2.5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center shrink-0">
                  <Building2 className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-black text-slate-900 leading-tight">23.4%</p>
                  <p className="text-[10px] text-slate-500 font-medium">Gross Enrolment (Higher Ed)</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10.5px] font-bold text-emerald-600 leading-tight">↑ 8.5%</p>
                <p className="text-[9.5px] text-slate-400">from 2011</p>
              </div>
            </div>
          </div>
        </div>

        {/* Widget 3: Top 5 Districts by Population (2021) */}
        <div className="lg:col-span-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-2">
            <div className="text-purple-600">
              <Users className="h-4 w-4" />
            </div>
            <h2 className="text-xs sm:text-[13px] font-bold text-slate-800">
              Top 5 Districts by Population (2026 Baseline)
            </h2>
          </div>

          <div className="space-y-2.5 my-auto">
            {top5Districts.map((d) => (
              <div key={d.name} className="space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-slate-700">{d.name}</span>
                  <span className="font-black text-slate-900">{d.population}</span>
                </div>
                <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden p-0.5">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${d.color} transition-all duration-500`}
                    style={{ width: `${d.widthPercent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 5. ROW 4: DISTRICT-WISE KEY INDICATORS (2021) TABLE */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-2xs">
        {/* Table Header with Search */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <div className="text-blue-600">
              <LayoutGrid className="h-4 w-4" />
            </div>
            <h2 className="text-sm font-bold text-slate-900">
              District-wise Key Indicators (2026 Baseline)
            </h2>
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400 pointer-events-none" />
            <input
              type="text"
              placeholder="Search district..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="h-8 w-full rounded-xl border border-slate-200 bg-slate-50/50 pl-8 pr-3 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
            />
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto rounded-xl border border-slate-100">
          <table className="w-full text-left border-collapse text-[11.5px]">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200/80 text-[10.5px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-2.5 px-3 text-center w-10">#</th>
                <th className="py-2.5 px-4 font-bold text-slate-700">District</th>
                <th className="py-2.5 px-4 text-center font-bold text-slate-700">Population</th>
                <th className="py-2.5 px-4 text-center font-bold text-slate-700">Literacy Rate (%)</th>
                <th className="py-2.5 px-4 text-center font-bold text-slate-700">Employment Rate (%)</th>
                <th className="py-2.5 px-4 text-center font-bold text-slate-700">Urban Population (%)</th>
                <th className="py-2.5 px-4 text-center font-bold text-slate-700">Sex Ratio (Females/1000 Males)</th>
                <th className="py-2.5 px-4 text-center font-bold text-slate-700">Hospitals (Count)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredDistricts.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-6 text-center text-slate-400 text-xs">
                    No districts matching &quot;{searchTerm}&quot;
                  </td>
                </tr>
              ) : (
                filteredDistricts.map((d) => (
                  <tr
                    key={d.id}
                    className="hover:bg-blue-50/30 transition-colors group"
                  >
                    <td className="py-2.5 px-3 text-center font-medium text-slate-400">
                      {d.id}
                    </td>
                    <td className="py-2.5 px-4 font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
                      {d.district}
                    </td>
                    <td className="py-2.5 px-4 text-center font-semibold text-slate-700">
                      {d.population}
                    </td>
                    <td className="py-2.5 px-4 text-center font-medium text-slate-700">
                      {d.literacy.toFixed(1)}
                    </td>
                    <td className="py-2.5 px-4 text-center font-medium text-slate-700">
                      {d.employment.toFixed(1)}
                    </td>
                    <td className="py-2.5 px-4 text-center font-medium text-slate-700">
                      {d.urban.toFixed(1)}
                    </td>
                    <td className="py-2.5 px-4 text-center font-medium text-slate-700">
                      {d.sexRatio}
                    </td>
                    <td className="py-2.5 px-4 text-center font-semibold text-slate-700">
                      {d.hospitals}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
