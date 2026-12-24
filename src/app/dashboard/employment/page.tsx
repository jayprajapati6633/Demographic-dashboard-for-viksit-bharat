"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Briefcase,
  Users,
  User,
  Building2,
  TrendingUp,
  TrendingDown,
  LineChart as LineChartIcon,
  Search,
  ChevronDown,
  Table as TableIcon,
  Lightbulb,
  ArrowRight,
  Trophy,
} from "lucide-react";
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LabelList,
  PieChart,
  Pie,
} from "recharts";

import { ViksitHeaderBadge } from "@/components/layout/ViksitHeaderBadge";
import {
  DISTRICT_EMPLOYMENT_DATA,
  EMPLOYMENT_RATE_TREND,
  EMPLOYMENT_BY_SECTOR,
  TOP_DISTRICTS_EMPLOYMENT,
  EMPLOYMENT_BY_AREA,
  EMPLOYMENT_BY_GENDER,
  DistrictEmploymentRow,
} from "./employmentData";

// Helper for deterministic comma formatting (avoids hydration mismatch between SSR & browser locales)
function formatNumber(num: number): string {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export default function EmploymentDashboardPage() {
  // District search & pagination state
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState<keyof DistrictEmploymentRow>("employmentRate");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;

  // Filter and sort table rows
  const filteredRows = useMemo(() => {
    return DISTRICT_EMPLOYMENT_DATA.filter((row) =>
      row.district.toLowerCase().includes(searchTerm.toLowerCase().trim())
    ).sort((a, b) => {
      const aVal = a[sortField];
      const bVal = b[sortField];
      if (typeof aVal === "string" && typeof bVal === "string") {
        return sortDirection === "asc"
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal);
      }
      return sortDirection === "asc"
        ? (aVal as number) - (bVal as number)
        : (bVal as number) - (aVal as number);
    });
  }, [searchTerm, sortField, sortDirection]);

  // Pagination calculation
  const totalPages = Math.ceil(filteredRows.length / rowsPerPage) || 1;
  const paginatedRows = useMemo(() => {
    const startIndex = (currentPage - 1) * rowsPerPage;
    return filteredRows.slice(startIndex, startIndex + rowsPerPage);
  }, [filteredRows, currentPage, rowsPerPage]);

  const handleSort = (field: keyof DistrictEmploymentRow) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("desc");
    }
    setCurrentPage(1);
  };

  return (
    <div className="flex flex-col gap-6 p-1 md:p-2 lg:p-4 text-slate-800">
      {/* ================= 1. PAGE HEADER ================= */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          {/* Breadcrumb */}
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Link href="/dashboard" className="transition hover:text-blue-600">
              Home
            </Link>
            <span>&gt;</span>
            <span className="font-semibold text-slate-700">Employment</span>
          </div>

          {/* Title with Briefcase Icon */}
          <div className="mt-2 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-500 text-white shadow-md shadow-orange-500/20">
              <Briefcase size={24} className="stroke-[2.2]" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-[#101b4d]">
                Employment
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Explore Gujarat&apos;s employment trends, workforce distribution and sector-wise analysis.
              </p>
            </div>
          </div>
        </div>

        {/* Right Viksit Bharat 2047 Monument Skyline Badge */}
        <ViksitHeaderBadge />
      </div>

      {/* ================= 2. FIRST ROW: 4 TOP KPI CARDS ================= */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {/* Card 1: Total Workforce */}
        <div className="group rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition hover:border-blue-200 hover:shadow-md">
          <div className="flex items-start justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Users size={22} className="stroke-[2.2]" />
            </div>
            <div className="flex flex-col items-end">
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-600 border border-emerald-100">
                <TrendingUp size={12} /> ↑ 12.4%
              </span>
              <span className="text-[10px] text-slate-400 mt-0.5">from 2011 to 2021</span>
            </div>
          </div>
          <div className="mt-4">
            <span className="text-xs font-semibold text-slate-500">
              Total Workforce <span className="font-normal text-slate-400">(2021)</span>
            </span>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black tracking-tight text-[#101b4d]">
                26.8 Million
              </span>
            </div>
            <span className="text-[11px] text-slate-400 mt-1 block font-medium">
              15+ years population
            </span>
          </div>
        </div>

        {/* Card 2: Employment Rate */}
        <div className="group rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition hover:border-orange-200 hover:shadow-md">
          <div className="flex items-start justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
              <Briefcase size={22} className="stroke-[2.2]" />
            </div>
            <div className="flex flex-col items-end">
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-600 border border-emerald-100">
                <TrendingUp size={12} /> ↑ 6.8%
              </span>
              <span className="text-[10px] text-slate-400 mt-0.5">from 2011 to 2021</span>
            </div>
          </div>
          <div className="mt-4">
            <span className="text-xs font-semibold text-slate-500">
              Employment Rate <span className="font-normal text-slate-400">(2021)</span>
            </span>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black tracking-tight text-[#101b4d]">
                45.3%
              </span>
            </div>
            <span className="text-[11px] text-slate-400 mt-1 block font-medium">
              Share of employed persons
            </span>
          </div>
        </div>

        {/* Card 3: Unemployment Rate */}
        <div className="group rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition hover:border-pink-200 hover:shadow-md">
          <div className="flex items-start justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-pink-50 text-pink-600">
              <User size={22} className="stroke-[2.2]" />
            </div>
            <div className="flex flex-col items-end">
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-600 border border-emerald-100">
                <TrendingDown size={12} /> ↓ 2.1%
              </span>
              <span className="text-[10px] text-slate-400 mt-0.5">from 2011 to 2021</span>
            </div>
          </div>
          <div className="mt-4">
            <span className="text-xs font-semibold text-slate-500">
              Unemployment Rate <span className="font-normal text-slate-400">(2021)</span>
            </span>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black tracking-tight text-[#101b4d]">
                6.2%
              </span>
            </div>
            <span className="text-[11px] text-slate-400 mt-1 block font-medium">
              Share of unemployed persons
            </span>
          </div>
        </div>

        {/* Card 4: Major Employment Sector */}
        <div className="group rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition hover:border-amber-200 hover:shadow-md">
          <div className="flex items-start justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
              <Building2 size={22} className="stroke-[2.2]" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-xs font-semibold text-slate-500">
              Major Employment Sector <span className="font-normal text-slate-400">(2021)</span>
            </span>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black tracking-tight text-[#101b4d]">
                Services (38.6%)
              </span>
            </div>
            <span className="text-[11px] text-slate-400 mt-1 block font-medium">
              Highest share
            </span>
          </div>
        </div>
      </div>

      {/* ================= 3. SECOND ROW: 3 COLUMNS (5/12, 4/12, 3/12) ================= */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Column 1 (5/12): Employment Rate Trend (Gujarat) */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs lg:col-span-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="text-blue-600">
                <LineChartIcon size={18} />
              </div>
              <h2 className="text-sm font-bold text-[#101b4d]">
                Employment Rate Trend (Gujarat)
              </h2>
            </div>
            {/* Custom Legend matching reference */}
            <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium text-slate-600 shrink-0">
              <div className="flex items-center gap-1.5 whitespace-nowrap">
                <span className="h-2.5 w-3 rounded-xs bg-[#60a5fa]"></span>
                <span>Employment Rate</span>
              </div>
              <div className="flex items-center gap-1.5 whitespace-nowrap">
                <span className="inline-block text-[#a855f7] font-bold">--•--</span>
                <span>Unemployment Rate</span>
              </div>
            </div>
          </div>

          <div className="h-[270px] w-full mt-3">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={EMPLOYMENT_RATE_TREND}
                margin={{ top: 25, right: 15, left: -20, bottom: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                <XAxis
                  dataKey="year"
                  axisLine={false}
                  tickLine={false}
                  interval={0}
                  tick={({ x, y, payload }) => {
                    const isPred = payload.value >= "2031";
                    return (
                      <g transform={`translate(${x},${y})`}>
                        <text
                          x={0}
                          y={12}
                          textAnchor="middle"
                          fill="#475569"
                          fontSize={11}
                          fontWeight={600}
                        >
                          {payload.value}
                        </text>
                        {isPred && (
                          <text
                            x={0}
                            y={23}
                            textAnchor="middle"
                            fill="#8b5cf6"
                            fontSize={8.5}
                            fontWeight={600}
                          >
                            (Predicted)
                          </text>
                        )}
                      </g>
                    );
                  }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748b", fontSize: 10 }}
                  domain={[0, 85]}
                  ticks={[0, 20, 40, 60, 80]}
                />
                <Tooltip
                  cursor={{ fill: "rgba(59, 130, 246, 0.05)" }}
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="rounded-xl border border-slate-200 bg-white p-2.5 text-xs shadow-lg space-y-1">
                          <p className="font-bold text-[#101b4d]">Year {label}</p>
                          <p className="text-blue-600 font-bold">Employment: {payload[0]?.value}%</p>
                          <p className="text-purple-600 font-bold">Unemployment: {payload[1]?.value}%</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="employmentRate" fill="#60a5fa" radius={[4, 4, 0, 0]} maxBarSize={32} isAnimationActive={false}>
                  <LabelList
                    dataKey="empLabel"
                    position="top"
                    fill="#101b4d"
                    fontSize={10}
                    fontWeight={700}
                  />
                </Bar>
                <Line
                  type="monotone"
                  dataKey="unemploymentRate"
                  stroke="#a855f7"
                  strokeWidth={2}
                  dot={{ r: 4, fill: "#a855f7" }}
                  isAnimationActive={false}
                >
                  <LabelList
                    dataKey="unempLabel"
                    position="top"
                    offset={8}
                    fill="#a855f7"
                    fontSize={10}
                    fontWeight={700}
                  />
                </Line>
              </ComposedChart>
            </ResponsiveContainer>
          </div>
          <p className="text-[10px] text-slate-400 text-center mt-1">
            Percentage (%)
          </p>
        </div>

        {/* Column 2 (4/12): Employment by Sector (2021) */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs lg:col-span-4 flex flex-col justify-between">
          <div className="flex items-center gap-2">
            <div className="text-blue-600">
              <Building2 size={18} />
            </div>
            <h2 className="text-sm font-bold text-[#101b4d]">
              Employment by Sector (2021)
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-2 my-auto py-2">
            {/* Donut Chart with center label */}
            <div className="relative h-[200px] md:col-span-5 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={EMPLOYMENT_BY_SECTOR}
                    cx="50%"
                    cy="50%"
                    innerRadius={54}
                    outerRadius={78}
                    paddingAngle={3}
                    dataKey="percent"
                    isAnimationActive={false}
                  >
                    {EMPLOYMENT_BY_SECTOR.map((entry, index) => (
                      <Cell key={`sector-cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="rounded-xl border border-slate-200 bg-white p-2.5 text-xs shadow-lg">
                            <p className="font-bold text-[#101b4d]">{data.name}</p>
                            <p className="font-semibold text-slate-600">
                              {data.percent}% ({data.count})
                            </p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>

              {/* Bold Center Text */}
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-2xl font-black text-[#101b4d] tracking-tight">
                  26.8M
                </span>
                <span className="text-[10px] font-semibold text-slate-400">
                  Total Workforce
                </span>
              </div>
            </div>

            {/* Sector Breakdown Legend List */}
            <div className="space-y-2 md:col-span-7 pl-1">
              {EMPLOYMENT_BY_SECTOR.map((sector) => (
                <div key={sector.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: sector.color }}
                    ></span>
                    <span className="text-slate-600 font-medium">{sector.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-800">{sector.percent}%</span>
                    <span className="text-slate-400 text-[11px] min-w-[38px] text-right">{sector.count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
            <span>Primary Sector:</span>
            <span className="font-bold text-orange-600">Services (38.6%)</span>
          </div>
        </div>

        {/* Column 3 (3/12): Key Insights */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs lg:col-span-3 flex flex-col justify-between">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Lightbulb size={18} className="text-amber-500 fill-amber-400" />
              <h2 className="text-sm font-bold text-[#101b4d]">Key Insights</h2>
            </div>
            <Link
              href="/dashboard/reports"
              className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-0.5"
            >
              View Details <ArrowRight size={12} />
            </Link>
          </div>

          <div className="space-y-2.5 my-auto py-2">
            {/* Item 1 */}
            <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-2.5 transition hover:bg-white hover:shadow-xs">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600">
                <TrendingUp size={15} />
              </div>
              <p className="text-xs text-slate-600 leading-snug">
                Employment rate increased from <strong className="text-slate-900">42.1%</strong> in 2011 to <strong className="text-slate-900">45.3%</strong> in 2021.
              </p>
            </div>

            {/* Item 2 */}
            <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-2.5 transition hover:bg-white hover:shadow-xs">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                <Users size={15} />
              </div>
              <p className="text-xs text-slate-600 leading-snug">
                Services sector provides <strong className="text-slate-900">38.6%</strong> of total employment.
              </p>
            </div>

            {/* Item 3 */}
            <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-2.5 transition hover:bg-white hover:shadow-xs">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                <TrendingDown size={15} />
              </div>
              <p className="text-xs text-slate-600 leading-snug">
                Unemployment rate decreased from <strong className="text-slate-900">8.6%</strong> to <strong className="text-slate-900">6.2%</strong>.
              </p>
            </div>

            {/* Item 4 */}
            <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-2.5 transition hover:bg-white hover:shadow-xs">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-purple-100 text-purple-600">
                <Building2 size={15} />
              </div>
              <p className="text-xs text-slate-600 leading-snug">
                Manufacturing and Agriculture together account for <strong className="text-slate-900">48.2%</strong> of total employment.
              </p>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-400 text-center">
            Updated via Gujarat Bureau of Economics (2021)
          </div>
        </div>
      </div>

      {/* ================= 4. THIRD ROW: 3 EQUAL COLUMNS ================= */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {/* Column 1: Employment by Gender (2021) */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center gap-2">
            <div className="text-pink-600">
              <Users size={18} />
            </div>
            <h2 className="text-sm font-bold text-[#101b4d]">
              Employment by Gender (2021)
            </h2>
          </div>

          <div className="space-y-6 my-auto py-5">
            {/* Male */}
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-2">
                <span>Male</span>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-[#101b4d] text-sm">{EMPLOYMENT_BY_GENDER.malePercent}%</span>
                  <span className="text-slate-500 font-medium text-xs">{EMPLOYMENT_BY_GENDER.maleCount}</span>
                </div>
              </div>
              <div className="h-9 w-full rounded-xl bg-slate-100 overflow-hidden p-0.5">
                <div
                  className="h-full rounded-lg bg-[#3b82f6] transition-all duration-500"
                  style={{ width: `${EMPLOYMENT_BY_GENDER.malePercent}%` }}
                ></div>
              </div>
            </div>

            {/* Female */}
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-2">
                <span>Female</span>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-[#101b4d] text-sm">{EMPLOYMENT_BY_GENDER.femalePercent}%</span>
                  <span className="text-slate-500 font-medium text-xs">{EMPLOYMENT_BY_GENDER.femaleCount}</span>
                </div>
              </div>
              <div className="h-9 w-full rounded-xl bg-slate-100 overflow-hidden p-0.5">
                <div
                  className="h-full rounded-lg bg-[#f43f5e] transition-all duration-500"
                  style={{ width: `${EMPLOYMENT_BY_GENDER.femalePercent}%` }}
                ></div>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
            <span>Gender Gap:</span>
            <span className="font-bold text-purple-600">50.4% difference</span>
          </div>
        </div>

        {/* Column 2: Employment by Area (2021) */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center gap-2">
            <div className="text-blue-600">
              <Building2 size={18} />
            </div>
            <h2 className="text-sm font-bold text-[#101b4d]">
              Employment by Area (2021)
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-2 my-auto py-3">
            {/* Donut Chart */}
            <div className="relative h-[180px] md:col-span-6 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={EMPLOYMENT_BY_AREA}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="percent"
                    isAnimationActive={false}
                  >
                    {EMPLOYMENT_BY_AREA.map((entry, index) => (
                      <Cell key={`area-cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="rounded-xl border border-slate-200 bg-white p-2.5 text-xs shadow-lg">
                            <p className="font-bold text-[#101b4d]">{data.name}</p>
                            <p className="font-semibold text-slate-600">
                              {data.percent}% ({data.count})
                            </p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>

              {/* Bold Center Text */}
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-xl font-black text-[#101b4d] tracking-tight">
                  26.8M
                </span>
                <span className="text-[10px] font-semibold text-slate-400">
                  Total
                </span>
              </div>
            </div>

            {/* Legend */}
            <div className="space-y-4 md:col-span-6 pl-2">
              {EMPLOYMENT_BY_AREA.map((area) => (
                <div key={area.name} className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: area.color }}
                    ></span>
                    <span className="text-xs text-slate-700 font-bold">{area.name}</span>
                  </div>
                  <div className="flex items-center gap-3 pl-4.5">
                    <span className="text-sm font-extrabold text-[#101b4d]">{area.percent}%</span>
                    <span className="text-xs font-semibold text-slate-500">{area.count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
            <span>Rural Dominance:</span>
            <span className="font-bold text-emerald-600">+14.8% higher in villages</span>
          </div>
        </div>

        {/* Column 3: Top 5 Districts by Employment Rate (2021) */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="text-amber-500">
                <Trophy size={18} />
              </div>
              <h2 className="text-sm font-bold text-[#101b4d]">
                Top 5 Districts by Employment Rate (2021)
              </h2>
            </div>
            <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-500 bg-slate-50 px-2 py-1 rounded-lg border border-slate-200 cursor-pointer">
              <span>Employment Rate</span>
              <ChevronDown size={12} />
            </div>
          </div>

          {/* Horizontal Green Bars */}
          <div className="space-y-3.5 my-auto py-3">
            {TOP_DISTRICTS_EMPLOYMENT.map((item) => (
              <div key={item.district} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-medium text-slate-600">
                  <span className="font-semibold text-slate-700">{item.district}</span>
                  <span className="font-extrabold text-[#101b4d]">{item.rateLabel}</span>
                </div>
                <div className="h-4 w-full rounded-md bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-md bg-[#34d399] transition-all duration-500"
                    style={{ width: `${(item.rate / 70) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
            <span>Highest District:</span>
            <span className="font-bold text-emerald-600">Gandhinagar (62.8%)</span>
          </div>
        </div>
      </div>

      {/* ================= 5. FOURTH ROW: DISTRICT-WISE TABLE ================= */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs">
        {/* Table Header with Search */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <TableIcon size={18} />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#101b4d]">
                District-wise Employment Indicators (2021)
              </h2>
              <p className="text-xs text-slate-400">
                Workforce, employment and sector-wise distribution across all 33 districts
              </p>
            </div>
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              placeholder="Search district..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-9 pr-3 text-xs text-slate-700 placeholder-slate-400 transition hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Responsive Table */}
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[950px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/50 text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                <th className="py-3 px-3 w-10">#</th>
                <th
                  onClick={() => handleSort("district")}
                  className="py-3 px-3 cursor-pointer hover:text-blue-600"
                >
                  District {sortField === "district" && (sortDirection === "asc" ? "↑" : "↓")}
                </th>
                <th
                  onClick={() => handleSort("workforce")}
                  className="py-3 px-3 cursor-pointer hover:text-blue-600 text-right"
                >
                  Workforce (15+ years) {sortField === "workforce" && (sortDirection === "asc" ? "↑" : "↓")}
                </th>
                <th
                  onClick={() => handleSort("employedPersons")}
                  className="py-3 px-3 cursor-pointer hover:text-blue-600 text-right"
                >
                  Employed Persons {sortField === "employedPersons" && (sortDirection === "asc" ? "↑" : "↓")}
                </th>
                <th
                  onClick={() => handleSort("employmentRate")}
                  className="py-3 px-3 cursor-pointer hover:text-blue-600 text-right"
                >
                  Employment Rate (%) {sortField === "employmentRate" && (sortDirection === "asc" ? "↑" : "↓")}
                </th>
                <th
                  onClick={() => handleSort("unemploymentRate")}
                  className="py-3 px-3 cursor-pointer hover:text-blue-600 text-right"
                >
                  Unemployment Rate (%) {sortField === "unemploymentRate" && (sortDirection === "asc" ? "↑" : "↓")}
                </th>
                <th
                  onClick={() => handleSort("agriculture")}
                  className="py-3 px-3 cursor-pointer hover:text-blue-600 text-right"
                >
                  Agriculture (%) {sortField === "agriculture" && (sortDirection === "asc" ? "↑" : "↓")}
                </th>
                <th
                  onClick={() => handleSort("manufacturing")}
                  className="py-3 px-3 cursor-pointer hover:text-blue-600 text-right"
                >
                  Manufacturing (%) {sortField === "manufacturing" && (sortDirection === "asc" ? "↑" : "↓")}
                </th>
                <th
                  onClick={() => handleSort("services")}
                  className="py-3 px-3 cursor-pointer hover:text-blue-600 text-right"
                >
                  Services (%) {sortField === "services" && (sortDirection === "asc" ? "↑" : "↓")}
                </th>
                <th
                  onClick={() => handleSort("construction")}
                  className="py-3 px-3 cursor-pointer hover:text-blue-600 text-right"
                >
                  Construction (%) {sortField === "construction" && (sortDirection === "asc" ? "↑" : "↓")}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {paginatedRows.length > 0 ? (
                paginatedRows.map((row) => (
                  <tr
                    key={row.id}
                    className="transition hover:bg-blue-50/40 font-medium text-slate-700"
                  >
                    <td className="py-3.5 px-3 text-slate-400 text-[11px]">{row.id}</td>
                    <td className="py-3.5 px-3 font-bold text-[#101b4d]">
                      {row.district}
                    </td>
                    <td className="py-3.5 px-3 text-right font-semibold text-slate-800">
                      {formatNumber(row.workforce)}
                    </td>
                    <td className="py-3.5 px-3 text-right font-semibold text-slate-800">
                      {formatNumber(row.employedPersons)}
                    </td>
                    <td className="py-3.5 px-3 text-right">
                      <span className="inline-block rounded-md bg-blue-50 px-2 py-0.5 text-xs font-bold text-blue-700">
                        {row.employmentRate}%
                      </span>
                    </td>
                    <td className="py-3.5 px-3 text-right text-slate-600 font-semibold">
                      {row.unemploymentRate}%
                    </td>
                    <td className="py-3.5 px-3 text-right text-slate-600 font-semibold">
                      {row.agriculture}%
                    </td>
                    <td className="py-3.5 px-3 text-right text-slate-600 font-semibold">
                      {row.manufacturing}%
                    </td>
                    <td className="py-3.5 px-3 text-right text-slate-600 font-semibold">
                      {row.services}%
                    </td>
                    <td className="py-3.5 px-3 text-right text-slate-600 font-semibold">
                      {row.construction}%
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={10} className="py-8 text-center text-slate-400">
                    No districts found matching &ldquo;{searchTerm}&rdquo;
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Table Pagination */}
        <div className="mt-4 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-4 sm:flex-row text-xs text-slate-500 font-medium">
          <div>
            Showing{" "}
            <span className="font-bold text-slate-800">
              {filteredRows.length === 0 ? 0 : (currentPage - 1) * rowsPerPage + 1}
            </span>{" "}
            to{" "}
            <span className="font-bold text-slate-800">
              {Math.min(currentPage * rowsPerPage, filteredRows.length)}
            </span>{" "}
            of <span className="font-bold text-slate-800">{filteredRows.length}</span> districts
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold transition hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
              <button
                key={pageNum}
                onClick={() => setCurrentPage(pageNum)}
                className={`h-7 w-7 rounded-lg text-xs font-bold transition ${
                  currentPage === pageNum
                    ? "bg-blue-600 text-white shadow-xs"
                    : "border border-slate-200 hover:bg-slate-50 text-slate-600"
                }`}
              >
                {pageNum}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold transition hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
