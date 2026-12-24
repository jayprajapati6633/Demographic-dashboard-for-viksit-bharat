"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  GraduationCap,
  BookOpen,
  School,
  TrendingUp,
  Users,
  User,
  Building2,
  BarChart3,
  Search,
  ChevronDown,
  Table as TableIcon,
  Lightbulb,
  ArrowRight,
  BookMarked,
  CheckCircle2,
} from "lucide-react";
import {
  BarChart as RechartsBarChart,
  Bar,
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
  DISTRICT_EDUCATION_DATA,
  LITERACY_RATE_TREND,
  SCHOOL_ENROLMENT_LEVELS,
  TOP_DISTRICTS_LITERACY,
  LITERACY_GENDER_BARS,
  RURAL_URBAN_LITERACY_BARS,
  DistrictEducationRow,
} from "./educationData";

function formatNumber(num: number): string {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export default function EducationModule() {
  const [districtFilter, setDistrictFilter] = useState<string>("Top 5 Districts");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const rowsPerPage = 10;

  // Filtered district rows for the table
  const filteredDistricts = useMemo(() => {
    return DISTRICT_EDUCATION_DATA.filter((d) =>
      d.district.toLowerCase().includes(searchQuery.toLowerCase().trim())
    );
  }, [searchQuery]);

  const totalPages = Math.ceil(filteredDistricts.length / rowsPerPage);
  const paginatedDistricts = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage;
    return filteredDistricts.slice(start, start + rowsPerPage);
  }, [filteredDistricts, currentPage]);

  // District literacy bars (Top 5 vs Top 10)
  const displayDistrictLiteracy = useMemo(() => {
    if (districtFilter === "Top 10 Districts") {
      return DISTRICT_EDUCATION_DATA.slice(0, 10).map((d) => ({
        district: d.district,
        rate: d.literacyRate,
      }));
    }
    return TOP_DISTRICTS_LITERACY;
  }, [districtFilter]);

  return (
    <div className="flex flex-col gap-6 pb-12">
      {/* ================= 1. HEADER BANNER ================= */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between border-b border-slate-200/80 pb-5">
        {/* Left: Icon + Breadcrumb + Title + Subtitle */}
        <div className="flex items-start gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-md shadow-emerald-600/20">
            <GraduationCap size={24} />
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-0.5">
              <Link href="/dashboard" className="hover:text-emerald-600 transition">
                Home
              </Link>
              <span>&gt;</span>
              <span className="font-semibold text-slate-700">Education</span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#101b4d]">
              Education
            </h1>
            <p className="mt-0.5 text-xs sm:text-sm text-slate-500">
              Explore Gujarat&apos;s education indicators including literacy, school enrollment and higher education.
            </p>
          </div>
        </div>

        {/* Right: Towards a Developed Gujarat Banner */}
        <div className="self-start lg:self-auto">
          <ViksitHeaderBadge />
        </div>
      </div>

      {/* ================= 2. TOP METRIC CARDS ROW ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Literacy Rate */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4.5 shadow-xs transition hover:border-blue-300 hover:shadow-md">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Users size={20} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-600">Literacy Rate</p>
                <p className="text-[11px] text-slate-400 font-medium">(2021)</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 border border-emerald-200/80">
              <span>↑ 4.2%</span>
            </span>
          </div>
          <div className="mt-3.5 flex items-baseline justify-between">
            <p className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-[#101b4d]">
              78.0%
            </p>
            <span className="text-[10px] font-medium text-slate-400">from 2011 to 2021</span>
          </div>
          <p className="mt-1 text-[11px] text-slate-400 font-medium">Census 2021</p>
        </div>

        {/* Card 2: Male Literacy Rate */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4.5 shadow-xs transition hover:border-sky-300 hover:shadow-md">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                <BookOpen size={20} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-600">Male Literacy Rate</p>
                <p className="text-[11px] text-slate-400 font-medium">(2021)</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 border border-emerald-200/80">
              <span>↑ 3.1%</span>
            </span>
          </div>
          <div className="mt-3.5 flex items-baseline justify-between">
            <p className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-[#101b4d]">
              85.8%
            </p>
            <span className="text-[10px] font-medium text-slate-400">from 2011 to 2021</span>
          </div>
          <p className="mt-1 text-[11px] text-slate-400 font-medium">Census 2021</p>
        </div>

        {/* Card 3: Female Literacy Rate */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4.5 shadow-xs transition hover:border-pink-300 hover:shadow-md">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-pink-50 text-pink-600">
                <User size={20} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-600">Female Literacy Rate</p>
                <p className="text-[11px] text-slate-400 font-medium">(2021)</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 border border-emerald-200/80">
              <span>↑ 5.8%</span>
            </span>
          </div>
          <div className="mt-3.5 flex items-baseline justify-between">
            <p className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-[#101b4d]">
              70.2%
            </p>
            <span className="text-[10px] font-medium text-slate-400">from 2011 to 2021</span>
          </div>
          <p className="mt-1 text-[11px] text-slate-400 font-medium">Census 2021</p>
        </div>

        {/* Card 4: Total Enrolment */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4.5 shadow-xs transition hover:border-orange-300 hover:shadow-md">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                <School size={20} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-600">Total Enrolment</p>
                <p className="text-[11px] text-slate-400 font-medium">(2021)</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 border border-emerald-200/80">
              <span>↑ 12.6%</span>
            </span>
          </div>
          <div className="mt-3.5 flex items-baseline justify-between">
            <p className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-[#101b4d]">
              18.7 Million
            </p>
            <span className="text-[10px] font-medium text-slate-400">from 2011 to 2021</span>
          </div>
          <p className="mt-1 text-[11px] text-slate-400 font-medium">All Levels</p>
        </div>
      </div>

      {/* ================= 3. SECOND ROW (3 CARDS) ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Card 1: Literacy Rate Trend (Gujarat) (col-span-5) */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <TrendingUp size={18} className="text-blue-600" />
              <h2 className="text-sm font-bold text-[#101b4d]">
                Literacy Rate Trend (Gujarat)
              </h2>
            </div>

            {/* Custom Legend */}
            <div className="flex items-center gap-3 text-[11px] font-semibold">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-blue-500" />
                <span className="text-slate-600">Male</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-pink-400" />
                <span className="text-slate-600">Female</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-purple-400" />
                <span className="text-slate-600">Total</span>
              </div>
            </div>
          </div>

          {/* Grouped Bar Chart */}
          <div className="h-[270px] w-full mt-3">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsBarChart
                data={LITERACY_RATE_TREND}
                margin={{ top: 25, right: 10, left: -22, bottom: 15 }}
                barGap={4}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                <XAxis
                  dataKey="year"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#475569", fontSize: 11, fontWeight: 600 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748b", fontSize: 10 }}
                  domain={[0, 105]}
                  ticks={[0, 20, 40, 60, 80, 100]}
                />
                <Tooltip
                  cursor={{ fill: "rgba(59, 130, 246, 0.05)" }}
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="rounded-xl border border-slate-200 bg-white p-2.5 text-xs shadow-lg space-y-1">
                          <p className="font-bold text-[#101b4d]">Census Year {label}</p>
                          <p className="text-blue-600 font-bold">Male: {payload[0]?.value}%</p>
                          <p className="text-pink-500 font-bold">Female: {payload[1]?.value}%</p>
                          <p className="text-purple-600 font-bold">Total: {payload[2]?.value}%</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="Male" fill="#60a5fa" radius={[4, 4, 0, 0]} maxBarSize={28} isAnimationActive={false}>
                  <LabelList
                    dataKey="maleLabel"
                    position="top"
                    fill="#101b4d"
                    fontSize={10}
                    fontWeight={700}
                  />
                </Bar>
                <Bar dataKey="Female" fill="#f472b6" radius={[4, 4, 0, 0]} maxBarSize={28} isAnimationActive={false}>
                  <LabelList
                    dataKey="femaleLabel"
                    position="top"
                    fill="#101b4d"
                    fontSize={10}
                    fontWeight={700}
                  />
                </Bar>
                <Bar dataKey="Total" fill="#c084fc" radius={[4, 4, 0, 0]} maxBarSize={28} isAnimationActive={false}>
                  <LabelList
                    dataKey="totalLabel"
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
            Literacy Rate (%)
          </p>
        </div>

        {/* Card 2: School Enrolment by Level (col-span-4) */}
        <div className="lg:col-span-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <School size={18} className="text-blue-600" />
            <h2 className="text-sm font-bold text-[#101b4d]">
              School Enrolment by Level (2021)
            </h2>
          </div>

          <div className="flex items-center justify-between py-2">
            {/* Donut Chart */}
            <div className="relative flex items-center justify-center h-44 w-44 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={SCHOOL_ENROLMENT_LEVELS}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={76}
                    paddingAngle={2}
                    dataKey="percent"
                  >
                    {SCHOOL_ENROLMENT_LEVELS.map((entry, index) => (
                      <Cell key={`level-cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-base font-extrabold text-[#101b4d]">18.7M</span>
                <span className="text-[10px] font-medium text-slate-400">Total Enrolment</span>
              </div>
            </div>

            {/* Right Legend */}
            <div className="flex flex-col gap-1.5 min-w-[130px]">
              {SCHOOL_ENROLMENT_LEVELS.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-[11px] gap-2">
                  <div className="flex items-center gap-1.5">
                    <span
                      className="h-2.5 w-2.5 rounded-sm shrink-0"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-slate-600 font-medium truncate max-w-[85px]">
                      {item.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 font-bold text-[#101b4d]">
                    <span>{item.percent}%</span>
                    <span className="text-slate-400 font-normal text-[10px]">{item.count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
            <span>Primary Share:</span>
            <span className="font-bold text-blue-700">42.3% of total students</span>
          </div>
        </div>

        {/* Card 3: Key Insights (col-span-3) */}
        <div className="lg:col-span-3 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Lightbulb size={18} className="text-amber-500" />
              <h2 className="text-sm font-bold text-[#101b4d]">Key Insights</h2>
            </div>
            <Link
              href="/dashboard/districts"
              className="text-[11px] font-semibold text-blue-600 hover:text-blue-800 transition flex items-center gap-0.5"
            >
              <span>View Details</span>
              <ArrowRight size={12} />
            </Link>
          </div>

          {/* 4 Insight Tiles */}
          <div className="flex flex-col gap-2.5 py-2">
            <div className="flex items-start gap-2.5 rounded-xl bg-slate-50/80 p-2.5 transition hover:bg-emerald-50/60">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                <TrendingUp size={15} />
              </div>
              <p className="text-xs text-slate-600 leading-snug">
                Gujarat&apos;s literacy rate increased from{" "}
                <span className="font-bold text-[#101b4d]">74.0%</span> in 2011 to{" "}
                <span className="font-bold text-[#101b4d]">78.0%</span> in 2021.
              </p>
            </div>

            <div className="flex items-start gap-2.5 rounded-xl bg-slate-50/80 p-2.5 transition hover:bg-blue-50/60">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                <User size={15} />
              </div>
              <p className="text-xs text-slate-600 leading-snug">
                Male literacy rate is <span className="font-bold text-[#101b4d]">85.8%</span>, higher
                than female literacy rate (<span className="font-bold text-[#101b4d]">70.2%</span>).
              </p>
            </div>

            <div className="flex items-start gap-2.5 rounded-xl bg-slate-50/80 p-2.5 transition hover:bg-purple-50/60">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-purple-100 text-purple-700">
                <BookMarked size={15} />
              </div>
              <p className="text-xs text-slate-600 leading-snug">
                Primary education accounts for{" "}
                <span className="font-bold text-[#101b4d]">42.3%</span> of total enrolment.
              </p>
            </div>

            <div className="flex items-start gap-2.5 rounded-xl bg-slate-50/80 p-2.5 transition hover:bg-orange-50/60">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-orange-100 text-orange-700">
                <BarChart3 size={15} />
              </div>
              <p className="text-xs text-slate-600 leading-snug">
                Higher education enrolment increased by{" "}
                <span className="font-bold text-[#101b4d]">18.5%</span> since 2011.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ================= 4. THIRD ROW (3 EQUAL CARDS) ================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Card 1: District-wise Literacy Rate (2021) */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <BarChart3 size={17} className="text-blue-600" />
              <h2 className="text-sm font-bold text-[#101b4d]">
                District-wise Literacy Rate (2021)
              </h2>
            </div>

            {/* Dropdown */}
            <div className="relative">
              <select
                aria-label="Filter Districts"
                value={districtFilter}
                onChange={(e) => setDistrictFilter(e.target.value)}
                className="appearance-none cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1 pr-6 text-xs font-semibold text-slate-700 shadow-2xs hover:border-blue-400 focus:outline-none"
              >
                <option value="Top 5 Districts">Top 5 Districts</option>
                <option value="Top 10 Districts">Top 10 Districts</option>
              </select>
              <ChevronDown
                size={13}
                className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>
          </div>

          {/* Vertical Bar Chart with Values */}
          <div className="h-[210px] w-full mt-3">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsBarChart
                data={displayDistrictLiteracy}
                margin={{ top: 20, right: 10, left: -25, bottom: 15 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                <XAxis
                  dataKey="district"
                  interval={0}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#475569", fontSize: 10, fontWeight: 600 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748b", fontSize: 10 }}
                  domain={[0, 105]}
                  ticks={[0, 20, 40, 60, 80, 100]}
                />
                <Tooltip
                  cursor={{ fill: "rgba(59, 130, 246, 0.05)" }}
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="rounded-xl border border-slate-200 bg-white p-2 text-xs shadow-lg">
                          <p className="font-bold text-[#101b4d]">{data.district}</p>
                          <p className="text-blue-600 font-bold">Literacy: {data.rate}%</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="rate" fill="#3b82f6" radius={[4, 4, 0, 0]} maxBarSize={36} isAnimationActive={false}>
                  <LabelList
                    dataKey="rateLabel"
                    position="top"
                    fill="#101b4d"
                    fontSize={10}
                    fontWeight={700}
                  />
                </Bar>
              </RechartsBarChart>
            </ResponsiveContainer>
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
            <span>Leading District:</span>
            <span className="font-bold text-blue-700">Ahmedabad (89.5%)</span>
          </div>
        </div>

        {/* Card 2: Literacy Rate by Gender (2021) */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <Users size={17} className="text-blue-600" />
            <h2 className="text-sm font-bold text-[#101b4d]">
              Literacy Rate by Gender (2021)
            </h2>
          </div>

          {/* Horizontal Bar Chart List */}
          <div className="flex flex-col justify-center gap-4 py-4 my-auto">
            {LITERACY_GENDER_BARS.map((item) => (
              <div key={item.category} className="flex items-center gap-3">
                <span className="w-16 text-xs font-semibold text-slate-600 truncate">
                  {item.category}
                </span>
                <div className="flex-1 h-7 bg-slate-100/90 rounded-md overflow-hidden relative">
                  <div
                    className="h-full rounded-md transition-all duration-500"
                    style={{
                      width: `${item.rate}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
                <span className="w-12 text-right text-xs font-bold text-[#101b4d]">
                  {item.rate}%
                </span>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
            <span>Gender Gap:</span>
            <span className="font-bold text-purple-700">15.6% difference</span>
          </div>
        </div>

        {/* Card 3: Rural vs Urban Literacy Rate (2021) */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <Building2 size={17} className="text-blue-600" />
            <h2 className="text-sm font-bold text-[#101b4d]">
              Rural vs Urban Literacy Rate (2021)
            </h2>
          </div>

          {/* 2 Vertical Comparison Bars */}
          <div className="h-[210px] w-full mt-3">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsBarChart
                data={RURAL_URBAN_LITERACY_BARS}
                margin={{ top: 20, right: 30, left: -25, bottom: 15 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                <XAxis
                  dataKey="area"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#475569", fontSize: 11, fontWeight: 600 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748b", fontSize: 10 }}
                  domain={[0, 105]}
                  ticks={[0, 20, 40, 60, 80, 100]}
                />
                <Tooltip
                  cursor={{ fill: "rgba(59, 130, 246, 0.05)" }}
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="rounded-xl border border-slate-200 bg-white p-2 text-xs shadow-lg">
                          <p className="font-bold text-[#101b4d]">{data.area}</p>
                          <p className="text-blue-600 font-bold">Literacy: {data.rate}%</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="rate" radius={[6, 6, 0, 0]} maxBarSize={48} isAnimationActive={false}>
                  {RURAL_URBAN_LITERACY_BARS.map((entry, index) => (
                    <Cell key={`ru-cell-${index}`} fill={entry.color} />
                  ))}
                  <LabelList
                    dataKey="rateLabel"
                    position="top"
                    fill="#101b4d"
                    fontSize={11}
                    fontWeight={700}
                  />
                </Bar>
              </RechartsBarChart>
            </ResponsiveContainer>
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
            <span>Urban Advantage:</span>
            <span className="font-bold text-emerald-600">+15.2% higher in cities</span>
          </div>
        </div>
      </div>

      {/* ================= 5. FOURTH ROW: DISTRICT-WISE TABLE ================= */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs">
        {/* Table Header with Search */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
              <TableIcon size={16} />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#101b4d]">
                District-wise Education Indicators (2021)
              </h2>
              <p className="text-xs text-slate-500">
                Literacy rates, gender-wise attainment and enrolment parameters across all 33 districts
              </p>
            </div>
          </div>

          {/* Search Box */}
          <div className="relative min-w-[220px]">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              placeholder="Search district..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-9 pr-3 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none shadow-2xs"
            />
          </div>
        </div>

        {/* The Data Table */}
        <div className="overflow-x-auto mt-2">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                <th className="py-3 px-3">#</th>
                <th className="py-3 px-3">District</th>
                <th className="py-3 px-3">Literacy Rate (%)</th>
                <th className="py-3 px-3">Male Literacy (%)</th>
                <th className="py-3 px-3">Female Literacy (%)</th>
                <th className="py-3 px-3">Total Enrolment</th>
                <th className="py-3 px-3">School Enrolment Ratio (%)</th>
                <th className="py-3 px-3">Higher Education Enrolment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {paginatedDistricts.map((row) => (
                <tr
                  key={row.district}
                  className="transition hover:bg-emerald-50/40"
                >
                  <td className="py-3 px-3 text-slate-400 font-semibold">{row.id}</td>
                  <td className="py-3 px-3 font-bold text-[#101b4d]">
                    <Link
                      href={`/dashboard/districts?district=${encodeURIComponent(row.district)}`}
                      className="hover:text-emerald-600 transition"
                    >
                      {row.district}
                    </Link>
                  </td>
                  <td className="py-3 px-3">
                    <span className="inline-flex items-center rounded-full bg-blue-50 px-2 py-0.5 text-xs font-bold text-blue-700 border border-blue-200/60">
                      {row.literacyRate}%
                    </span>
                  </td>
                  <td className="py-3 px-3 text-slate-600">{row.maleLiteracy}%</td>
                  <td className="py-3 px-3 text-slate-600">{row.femaleLiteracy}%</td>
                  <td className="py-3 px-3 font-semibold text-[#101b4d]">
                    {formatNumber(row.totalEnrolment)}
                  </td>
                  <td className="py-3 px-3">
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 border border-emerald-200/70">
                      {row.enrolmentRatio}%
                    </span>
                  </td>
                  <td className="py-3 px-3 text-slate-600 font-medium">
                    {formatNumber(row.higherEdEnrolment)}
                  </td>
                </tr>
              ))}

              {filteredDistricts.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-400">
                    No districts matching &quot;{searchQuery}&quot;
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Table Pagination Controls */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100 text-xs text-slate-500">
          <span>
            Showing {(currentPage - 1) * rowsPerPage + 1} to{" "}
            {Math.min(currentPage * rowsPerPage, filteredDistricts.length)} of{" "}
            {filteredDistricts.length} districts
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="rounded-lg border border-slate-200 px-3 py-1 font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-40 transition"
            >
              Previous
            </button>
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setCurrentPage(i + 1)}
                className={`h-7 w-7 rounded-lg text-xs font-bold transition ${
                  currentPage === i + 1
                    ? "bg-emerald-600 text-white"
                    : "border border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="rounded-lg border border-slate-200 px-3 py-1 font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-40 transition"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
