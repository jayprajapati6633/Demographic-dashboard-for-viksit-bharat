"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  HeartPulse,
  Heart,
  Users,
  User,
  Building2,
  Bed,
  Stethoscope,
  TrendingUp,
  Search,
  ChevronDown,
  Table as TableIcon,
  Lightbulb,
  ArrowRight,
  Trophy,
  ShieldCheck,
  Activity,
} from "lucide-react";
import {
  BarChart as RechartsBarChart,
  Bar,
  LineChart,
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
  DISTRICT_HEALTH_DATA,
  HOSPITAL_COUNT_TREND,
  HEALTH_FACILITIES_BY_TYPE,
  MEDICAL_PERSONNEL_TREND,
  MATERNAL_CHILD_INDICATORS,
  TOP_DISTRICTS_HEALTH,
  DistrictHealthRow,
} from "./healthData";

// Safe deterministic comma formatting for numbers (avoids SSR/client hydration differences)
function formatNumber(num: number): string {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export default function HealthDashboardPage() {
  // Search & pagination state
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState<keyof DistrictHealthRow>("hospitalsCount");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;

  // Filter and sort districts
  const filteredRows = useMemo(() => {
    return DISTRICT_HEALTH_DATA.filter((row) =>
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

  const handleSort = (field: keyof DistrictHealthRow) => {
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
            <span className="font-semibold text-slate-700">Health</span>
          </div>

          {/* Title with HeartPulse Icon */}
          <div className="mt-2 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-500 text-white shadow-md shadow-rose-500/20">
              <HeartPulse size={24} className="stroke-[2.2]" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-[#101b4d]">
                Health
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Explore Gujarat&apos;s healthcare infrastructure, health indicators and district-wise comparison.
              </p>
            </div>
          </div>
        </div>

        {/* Right Viksit Bharat 2047 Monument Skyline Badge */}
        <ViksitHeaderBadge />
      </div>

      {/* ================= 2. FIRST ROW: 4 TOP KPI CARDS ================= */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {/* Card 1: Population per Health Facility */}
        <div className="group rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition hover:border-blue-200 hover:shadow-md">
          <div className="flex items-start justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Users size={22} className="stroke-[2.2]" />
            </div>
            <div className="flex flex-col items-end">
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-600 border border-emerald-100">
                <TrendingUp size={12} /> ↑ 15.4%
              </span>
              <span className="text-[10px] text-slate-400 mt-0.5">from 2011 to 2021</span>
            </div>
          </div>
          <div className="mt-4">
            <span className="text-xs font-semibold text-slate-500">
              Population per Health Facility <span className="font-normal text-slate-400">(2021)</span>
            </span>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black tracking-tight text-[#101b4d]">
                1,812
              </span>
            </div>
            <span className="text-[11px] text-slate-400 mt-1 block font-medium">
              People per facility
            </span>
          </div>
        </div>

        {/* Card 2: Total Hospitals */}
        <div className="group rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition hover:border-blue-200 hover:shadow-md">
          <div className="flex items-start justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Building2 size={22} className="stroke-[2.2]" />
            </div>
            <div className="flex flex-col items-end">
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-600 border border-emerald-100">
                <TrendingUp size={12} /> ↑ 22.1%
              </span>
              <span className="text-[10px] text-slate-400 mt-0.5">from 2011 to 2021</span>
            </div>
          </div>
          <div className="mt-4">
            <span className="text-xs font-semibold text-slate-500">
              Total Hospitals <span className="font-normal text-slate-400">(2021)</span>
            </span>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black tracking-tight text-[#101b4d]">
                2,482
              </span>
            </div>
            <span className="text-[11px] text-slate-400 mt-1 block font-medium">
              Public + Private
            </span>
          </div>
        </div>

        {/* Card 3: Total Available Beds */}
        <div className="group rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition hover:border-pink-200 hover:shadow-md">
          <div className="flex items-start justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-pink-50 text-pink-600">
              <Bed size={22} className="stroke-[2.2]" />
            </div>
            <div className="flex flex-col items-end">
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-600 border border-emerald-100">
                <TrendingUp size={12} /> ↑ 28.7%
              </span>
              <span className="text-[10px] text-slate-400 mt-0.5">from 2011 to 2021</span>
            </div>
          </div>
          <div className="mt-4">
            <span className="text-xs font-semibold text-slate-500">
              Total Available Beds <span className="font-normal text-slate-400">(2021)</span>
            </span>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black tracking-tight text-[#101b4d]">
                52,630
              </span>
            </div>
            <span className="text-[11px] text-slate-400 mt-1 block font-medium">
              All Hospitals
            </span>
          </div>
        </div>

        {/* Card 4: Doctors per 1,00,000 Population */}
        <div className="group rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition hover:border-pink-200 hover:shadow-md">
          <div className="flex items-start justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-pink-50 text-pink-600">
              <User size={22} className="stroke-[2.2]" />
            </div>
            <div className="flex flex-col items-end">
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-600 border border-emerald-100">
                <TrendingUp size={12} /> ↑ 19.8%
              </span>
              <span className="text-[10px] text-slate-400 mt-0.5">from 2011 to 2021</span>
            </div>
          </div>
          <div className="mt-4">
            <span className="text-xs font-semibold text-slate-500">
              Doctors per 1,00,000 Population <span className="font-normal text-slate-400">(2021)</span>
            </span>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black tracking-tight text-[#101b4d]">
                108
              </span>
            </div>
            <span className="text-[11px] text-slate-400 mt-1 block font-medium">
              Registered Doctors
            </span>
          </div>
        </div>
      </div>

      {/* ================= 3. SECOND ROW: 3 COLUMNS (5/12, 4/12, 3/12) ================= */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Column 1 (5/12): Number of Hospitals Trend (Gujarat) */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs lg:col-span-5 flex flex-col justify-between">
          <div className="flex items-center gap-2">
            <div className="text-blue-600">
              <Building2 size={18} />
            </div>
            <h2 className="text-sm font-bold text-[#101b4d]">
              Number of Hospitals Trend (Gujarat)
            </h2>
          </div>

          <div className="h-[270px] w-full mt-3">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsBarChart
                data={HOSPITAL_COUNT_TREND}
                margin={{ top: 25, right: 15, left: -10, bottom: 20 }}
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
                  domain={[0, 4200]}
                  ticks={[0, 500, 1000, 1500, 2000, 2500, 3000]}
                />
                <Tooltip
                  cursor={{ fill: "rgba(59, 130, 246, 0.05)" }}
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="rounded-xl border border-slate-200 bg-white p-2.5 text-xs shadow-lg space-y-1">
                          <p className="font-bold text-[#101b4d]">
                            Year {label} {data.isPredicted ? "(Predicted)" : ""}
                          </p>
                          <p className="text-blue-600 font-bold">
                            Total Hospitals: {formatNumber(data.count)}
                          </p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="count" radius={[4, 4, 0, 0]} maxBarSize={36} isAnimationActive={false}>
                  {HOSPITAL_COUNT_TREND.map((entry, index) => (
                    <Cell
                      key={`hosp-cell-${index}`}
                      fill={entry.isPredicted ? "#c084fc" : "#60a5fa"}
                    />
                  ))}
                  <LabelList
                    dataKey="countLabel"
                    position="top"
                    fill="#101b4d"
                    fontSize={10}
                    fontWeight={700}
                  />
                </Bar>
              </RechartsBarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-[10px] text-slate-400 text-center mt-1">
            Number of Hospitals
          </p>
        </div>

        {/* Column 2 (4/12): Health Facilities by Type (2021) */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs lg:col-span-4 flex flex-col justify-between">
          <div className="flex items-center gap-2">
            <div className="text-rose-500">
              <HeartPulse size={18} />
            </div>
            <h2 className="text-sm font-bold text-[#101b4d]">
              Health Facilities by Type (2021)
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-2 my-auto py-2">
            {/* Donut Chart with center label */}
            <div className="relative h-[200px] md:col-span-5 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={HEALTH_FACILITIES_BY_TYPE}
                    cx="50%"
                    cy="50%"
                    innerRadius={54}
                    outerRadius={78}
                    paddingAngle={3}
                    dataKey="percent"
                    isAnimationActive={false}
                  >
                    {HEALTH_FACILITIES_BY_TYPE.map((entry, index) => (
                      <Cell key={`type-cell-${index}`} fill={entry.color} />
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
                  2,482
                </span>
                <span className="text-[10px] font-semibold text-slate-400">
                  Total Facilities
                </span>
              </div>
            </div>

            {/* Facilities Breakdown Legend List */}
            <div className="space-y-2 md:col-span-7 pl-1">
              {HEALTH_FACILITIES_BY_TYPE.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: item.color }}
                    ></span>
                    <span className="text-slate-600 font-medium">{item.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-800">{item.percent}%</span>
                    <span className="text-slate-400 text-[11px] min-w-[36px] text-right">{item.count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
            <span>Primary Provider:</span>
            <span className="font-bold text-blue-700">Government Hospitals (35.2%)</span>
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
            {/* Insight 1 */}
            <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-2.5 transition hover:bg-white hover:shadow-xs">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600">
                <TrendingUp size={15} />
              </div>
              <p className="text-xs text-slate-600 leading-snug">
                Number of hospitals in Gujarat increased by <strong className="text-slate-900">22.1%</strong> from 2011 to 2021.
              </p>
            </div>

            {/* Insight 2 */}
            <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-2.5 transition hover:bg-white hover:shadow-xs">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                <User size={15} />
              </div>
              <p className="text-xs text-slate-600 leading-snug">
                Doctors per 1,00,000 population increased by <strong className="text-slate-900">19.8%</strong> since 2011.
              </p>
            </div>

            {/* Insight 3 */}
            <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-2.5 transition hover:bg-white hover:shadow-xs">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                <Heart size={15} />
              </div>
              <p className="text-xs text-slate-600 leading-snug">
                Maternal mortality ratio reduced by <strong className="text-slate-900">28.3%</strong> from 2011 to 2021.
              </p>
            </div>

            {/* Insight 4 */}
            <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-2.5 transition hover:bg-white hover:shadow-xs">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
                <ShieldCheck size={15} />
              </div>
              <p className="text-xs text-slate-600 leading-snug">
                Child immunization coverage increased to <strong className="text-slate-900">87.4%</strong> in 2021.
              </p>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-400 text-center">
            Updated via Department of Health & Family Welfare (2021)
          </div>
        </div>
      </div>

      {/* ================= 4. THIRD ROW: 3 EQUAL COLUMNS ================= */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {/* Column 1: Doctors, Nurses and Beds Trend */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="text-blue-600">
                <Stethoscope size={18} />
              </div>
              <h2 className="text-sm font-bold text-[#101b4d]">
                Doctors, Nurses and Beds Trend
              </h2>
            </div>
            {/* Custom Legend */}
            <div className="flex items-center gap-2 text-[10px] font-semibold text-slate-600">
              <div className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-xs bg-[#3b82f6]"></span>
                <span>Doctors</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-xs bg-[#ec4899]"></span>
                <span>Nurses</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-xs bg-[#a855f7]"></span>
                <span>Beds</span>
              </div>
            </div>
          </div>

          <div className="h-[210px] w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={MEDICAL_PERSONNEL_TREND}
                margin={{ top: 20, right: 15, left: -25, bottom: 20 }}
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
                          y={11}
                          textAnchor="middle"
                          fill="#475569"
                          fontSize={10}
                          fontWeight={600}
                        >
                          {payload.value}
                        </text>
                        {isPred && (
                          <text
                            x={0}
                            y={20}
                            textAnchor="middle"
                            fill="#8b5cf6"
                            fontSize={7.5}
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
                  domain={[0, 95]}
                  ticks={[0, 20, 40, 60, 80]}
                />
                <Tooltip
                  cursor={{ stroke: "rgba(59, 130, 246, 0.15)" }}
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="rounded-xl border border-slate-200 bg-white p-2.5 text-xs shadow-lg space-y-1">
                          <p className="font-bold text-[#101b4d]">Year {label}</p>
                          <p className="text-purple-600 font-bold">Beds: {payload[0]?.value}K</p>
                          <p className="text-pink-500 font-bold">Nurses: {payload[1]?.value}K</p>
                          <p className="text-blue-600 font-bold">Doctors: {payload[2]?.value}K</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="Beds"
                  stroke="#a855f7"
                  strokeWidth={2}
                  dot={{ r: 3.5, fill: "#a855f7" }}
                  isAnimationActive={false}
                >
                  <LabelList
                    dataKey="bedLabel"
                    position="top"
                    offset={5}
                    fill="#a855f7"
                    fontSize={9.5}
                    fontWeight={700}
                  />
                </Line>
                <Line
                  type="monotone"
                  dataKey="Nurses"
                  stroke="#ec4899"
                  strokeWidth={2}
                  dot={{ r: 3.5, fill: "#ec4899" }}
                  isAnimationActive={false}
                >
                  <LabelList
                    dataKey="nurseLabel"
                    position="top"
                    offset={5}
                    fill="#ec4899"
                    fontSize={9.5}
                    fontWeight={700}
                  />
                </Line>
                <Line
                  type="monotone"
                  dataKey="Doctors"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={{ r: 3.5, fill: "#3b82f6" }}
                  isAnimationActive={false}
                >
                  <LabelList
                    dataKey="docLabel"
                    position="top"
                    offset={5}
                    fill="#3b82f6"
                    fontSize={9.5}
                    fontWeight={700}
                  />
                </Line>
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p className="text-[10px] text-slate-400 text-center mt-1">
            Count (Thousands)
          </p>
        </div>

        {/* Column 2: Maternal and Child Health Indicators (2021) */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center gap-2">
            <div className="text-rose-500">
              <HeartPulse size={18} />
            </div>
            <h2 className="text-sm font-bold text-[#101b4d]">
              Maternal and Child Health Indicators (2021)
            </h2>
          </div>

          <div className="space-y-3 my-auto py-2">
            {MATERNAL_CHILD_INDICATORS.map((item) => (
              <div key={item.indicator} className="space-y-1">
                <div className="flex items-baseline justify-between text-xs font-medium text-slate-600">
                  <div className="flex items-baseline gap-1 truncate max-w-[210px]">
                    <span className="font-semibold text-slate-700">{item.indicator}</span>
                    {item.unit && (
                      <span className="text-[10px] text-slate-400">{item.unit}</span>
                    )}
                  </div>
                  <span className="font-extrabold text-[#101b4d] text-xs shrink-0">
                    {item.valueLabel}
                  </span>
                </div>
                <div className="h-3.5 w-full rounded-md bg-pink-50 overflow-hidden">
                  <div
                    className="h-full rounded-md bg-[#f472b6] transition-all duration-500"
                    style={{ width: `${item.value}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
            <span>Institutional Births:</span>
            <span className="font-bold text-rose-600">92.4% hospital deliveries</span>
          </div>
        </div>

        {/* Column 3: Top 5 Districts by Health Facilities */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="text-amber-500">
                <Trophy size={18} />
              </div>
              <h2 className="text-sm font-bold text-[#101b4d]">
                Top 5 Districts by Health Facilities
              </h2>
            </div>
            <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-500 bg-slate-50 px-2 py-1 rounded-lg border border-slate-200 cursor-pointer">
              <span>By Total Hospitals</span>
              <ChevronDown size={12} />
            </div>
          </div>

          {/* Horizontal Blue Bars */}
          <div className="space-y-3.5 my-auto py-3">
            {TOP_DISTRICTS_HEALTH.map((item) => (
              <div key={item.district} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-medium text-slate-600">
                  <span className="font-semibold text-slate-700">{item.district}</span>
                  <span className="font-extrabold text-[#101b4d]">{item.countLabel}</span>
                </div>
                <div className="h-4 w-full rounded-md bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-md bg-[#60a5fa] transition-all duration-500"
                    style={{ width: `${(item.count / 370) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
            <span>Leading Infrastructure:</span>
            <span className="font-bold text-blue-700">Ahmedabad (342 hospitals)</span>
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
                District-wise Health Indicators (2021)
              </h2>
              <p className="text-xs text-slate-400">
                Healthcare infrastructure and medical personnel across all 33 districts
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
                  onClick={() => handleSort("totalPopulation")}
                  className="py-3 px-3 cursor-pointer hover:text-blue-600 text-right"
                >
                  Total Population (2021) {sortField === "totalPopulation" && (sortDirection === "asc" ? "↑" : "↓")}
                </th>
                <th
                  onClick={() => handleSort("hospitalsCount")}
                  className="py-3 px-3 cursor-pointer hover:text-blue-600 text-right"
                >
                  Hospitals (Count) {sortField === "hospitalsCount" && (sortDirection === "asc" ? "↑" : "↓")}
                </th>
                <th
                  onClick={() => handleSort("phcsCount")}
                  className="py-3 px-3 cursor-pointer hover:text-blue-600 text-right"
                >
                  PHCs (Count) {sortField === "phcsCount" && (sortDirection === "asc" ? "↑" : "↓")}
                </th>
                <th
                  onClick={() => handleSort("chcsCount")}
                  className="py-3 px-3 cursor-pointer hover:text-blue-600 text-right"
                >
                  CHCs (Count) {sortField === "chcsCount" && (sortDirection === "asc" ? "↑" : "↓")}
                </th>
                <th
                  onClick={() => handleSort("bedsCount")}
                  className="py-3 px-3 cursor-pointer hover:text-blue-600 text-right"
                >
                  Beds (Count) {sortField === "bedsCount" && (sortDirection === "asc" ? "↑" : "↓")}
                </th>
                <th
                  onClick={() => handleSort("doctorsPerLakh")}
                  className="py-3 px-3 cursor-pointer hover:text-blue-600 text-right"
                >
                  Doctors (per 1L) {sortField === "doctorsPerLakh" && (sortDirection === "asc" ? "↑" : "↓")}
                </th>
                <th
                  onClick={() => handleSort("nursesPerLakh")}
                  className="py-3 px-3 cursor-pointer hover:text-blue-600 text-right"
                >
                  Nurses (per 1L) {sortField === "nursesPerLakh" && (sortDirection === "asc" ? "↑" : "↓")}
                </th>
                <th
                  onClick={() => handleSort("popPerFacility")}
                  className="py-3 px-3 cursor-pointer hover:text-blue-600 text-right"
                >
                  Population per Health Facility {sortField === "popPerFacility" && (sortDirection === "asc" ? "↑" : "↓")}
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
                      {formatNumber(row.totalPopulation)}
                    </td>
                    <td className="py-3.5 px-3 text-right">
                      <span className="inline-block rounded-md bg-blue-50 px-2 py-0.5 text-xs font-bold text-blue-700">
                        {row.hospitalsCount}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 text-right text-slate-600 font-semibold">
                      {row.phcsCount}
                    </td>
                    <td className="py-3.5 px-3 text-right text-slate-600 font-semibold">
                      {row.chcsCount}
                    </td>
                    <td className="py-3.5 px-3 text-right font-semibold text-slate-800">
                      {formatNumber(row.bedsCount)}
                    </td>
                    <td className="py-3.5 px-3 text-right text-slate-600 font-semibold">
                      {row.doctorsPerLakh}
                    </td>
                    <td className="py-3.5 px-3 text-right text-slate-600 font-semibold">
                      {row.nursesPerLakh}
                    </td>
                    <td className="py-3.5 px-3 text-right font-semibold text-slate-800">
                      {formatNumber(row.popPerFacility)}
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
