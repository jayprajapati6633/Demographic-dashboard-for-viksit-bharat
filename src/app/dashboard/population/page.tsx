"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Users,
  User,
  TrendingUp,
  ArrowUpRight,
  BarChart3,
  Building2,
  PieChart as PieIcon,
  Search,
  ChevronDown,
  Table as TableIcon,
  Lightbulb,
  ArrowRight,
  Clock,
  Sparkles,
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
  DISTRICT_POPULATION_DATA,
  STATE_POPULATION_TREND,
  TOP_5_DISTRICTS,
  AGE_GROUP_DATA,
  GENDER_DISTRIBUTION,
  RURAL_URBAN_DATA,
  DistrictPopulationRow,
} from "./populationData";

function formatNumber(num: number): string {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export default function PopulationModule() {
  const [selectedDistrict, setSelectedDistrict] = useState<string>("Gujarat (Total)");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const rowsPerPage = 10;

  // Filtered district rows for the table
  const filteredDistricts = useMemo(() => {
    return DISTRICT_POPULATION_DATA.filter((d) =>
      d.district.toLowerCase().includes(searchQuery.toLowerCase().trim())
    );
  }, [searchQuery]);

  const totalPages = Math.ceil(filteredDistricts.length / rowsPerPage);
  const paginatedDistricts = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage;
    return filteredDistricts.slice(start, start + rowsPerPage);
  }, [filteredDistricts, currentPage]);

  // Dynamic growth trend series based on selected district or Gujarat total
  const growthTrendData = useMemo(() => {
    if (selectedDistrict === "Gujarat (Total)") {
      return STATE_POPULATION_TREND;
    }

    const row = DISTRICT_POPULATION_DATA.find(
      (d) => d.district.toLowerCase() === selectedDistrict.toLowerCase()
    );
    if (!row) return STATE_POPULATION_TREND;

    const p2001 = Number((row.pop2001 / 1_000_000).toFixed(2));
    const p2011 = Number((row.pop2011 / 1_000_000).toFixed(2));
    const p2021 = Number((row.pop2021 / 1_000_000).toFixed(2));
    const rate = row.growth / 100;
    const p2031 = Number((p2021 * (1 + rate * 0.75)).toFixed(2));
    const p2041 = Number((p2031 * (1 + rate * 0.55)).toFixed(2));
    const p2047 = Number((p2041 * (1 + rate * 0.35)).toFixed(2));

    return [
      { year: "2001", value: p2001, displayValue: `${p2001}M`, isPredicted: false },
      { year: "2011", value: p2011, displayValue: `${p2011}M`, isPredicted: false },
      { year: "2021", value: p2021, displayValue: `${p2021}M`, isPredicted: false },
      { year: "2031", value: p2031, displayValue: `${p2031}M`, isPredicted: true },
      { year: "2041", value: p2041, displayValue: `${p2041}M`, isPredicted: true },
      { year: "2047", value: p2047, displayValue: `${p2047}M`, isPredicted: true },
    ];
  }, [selectedDistrict]);

  const maxTopPop = 10;

  return (
    <div className="flex flex-col gap-6 pb-12">
      {/* ================= 1. HEADER BANNER ================= */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between border-b border-slate-200/80 pb-5">
        {/* Left: Icon + Breadcrumb + Title + Subtitle */}
        <div className="flex items-start gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-md shadow-blue-600/20">
            <Users size={24} />
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-0.5">
              <Link href="/dashboard" className="hover:text-blue-600 transition">
                Home
              </Link>
              <span>&gt;</span>
              <span className="font-semibold text-slate-700">Population</span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#101b4d]">
              Population
            </h1>
            <p className="mt-0.5 text-xs sm:text-sm text-slate-500">
              Explore Gujarat&apos;s population distribution, growth trends and district-wise comparison.
            </p>
          </div>
        </div>

        {/* Right: Towards a Developed Gujarat / Viksit Bharat 2047 Banner */}
        <div className="self-start lg:self-auto">
          <ViksitHeaderBadge />
        </div>
      </div>

      {/* ================= 2. TOP METRIC CARDS ROW ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Population */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4.5 shadow-xs transition hover:border-blue-300 hover:shadow-md">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Users size={20} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-600">Total Population</p>
                <p className="text-[11px] text-slate-400 font-medium">(2021)</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 border border-emerald-200/80">
              <span>↑ 11.7%</span>
            </span>
          </div>
          <div className="mt-3.5 flex items-baseline justify-between">
            <p className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-[#101b4d]">
              70.1 Million
            </p>
            <span className="text-[10px] font-medium text-slate-400">from 2011 to 2021</span>
          </div>
          <p className="mt-1 text-[11px] text-slate-400 font-medium">Census 2021</p>
        </div>

        {/* Card 2: Male Population */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4.5 shadow-xs transition hover:border-sky-300 hover:shadow-md">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                <User size={20} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-600">Male Population</p>
                <p className="text-[11px] text-slate-400 font-medium">(2021)</p>
              </div>
            </div>
            <span className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-700 border border-blue-200/80">
              51.8%
            </span>
          </div>
          <div className="mt-3.5">
            <p className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-[#101b4d]">
              36.3 Million
            </p>
          </div>
          <p className="mt-1 text-[11px] text-slate-400 font-medium">Census 2021</p>
        </div>

        {/* Card 3: Female Population */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4.5 shadow-xs transition hover:border-pink-300 hover:shadow-md">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-pink-50 text-pink-600">
                <User size={20} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-600">Female Population</p>
                <p className="text-[11px] text-slate-400 font-medium">(2021)</p>
              </div>
            </div>
            <span className="inline-flex items-center rounded-full bg-pink-50 px-2.5 py-0.5 text-[11px] font-bold text-pink-700 border border-pink-200/80">
              48.2%
            </span>
          </div>
          <div className="mt-3.5">
            <p className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-[#101b4d]">
              33.8 Million
            </p>
          </div>
          <p className="mt-1 text-[11px] text-slate-400 font-medium">Census 2021</p>
        </div>

        {/* Card 4: Population Density */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4.5 shadow-xs transition hover:border-orange-300 hover:shadow-md">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                <Users size={20} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-600">Population Density</p>
                <p className="text-[11px] text-slate-400 font-medium">(2021)</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 border border-emerald-200/80">
              <span>↑ 17.3%</span>
            </span>
          </div>
          <div className="mt-3.5 flex items-baseline justify-between">
            <p className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-[#101b4d]">
              308 per sq. km
            </p>
            <span className="text-[10px] font-medium text-slate-400">from 2011 to 2021</span>
          </div>
          <p className="mt-1 text-[11px] text-slate-400 font-medium">Census 2021</p>
        </div>
      </div>

      {/* ================= 3. SECOND ROW (3 CARDS) ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Card 1: Population Growth Trend (col-span-5) */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <TrendingUp size={18} className="text-blue-600" />
              <h2 className="text-sm font-bold text-[#101b4d]">
                Population Growth Trend
              </h2>
            </div>

            {/* Dropdown selector */}
            <div className="relative">
              <select
                aria-label="Select Region or District"
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                className="appearance-none cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 pr-7 text-xs font-semibold text-slate-700 shadow-2xs hover:border-blue-400 focus:outline-none"
              >
                <option value="Gujarat (Total)">Gujarat (Total)</option>
                {DISTRICT_POPULATION_DATA.map((d) => (
                  <option key={d.district} value={d.district}>
                    {d.district}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={14}
                className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>
          </div>

          {/* Bar Chart with values on top */}
          <div className="h-[270px] w-full mt-3">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsBarChart
                data={growthTrendData}
                margin={{ top: 25, right: 10, left: -22, bottom: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                <XAxis
                  dataKey="year"
                  axisLine={false}
                  tickLine={false}
                  tick={({ x, y, payload }) => {
                    const isPred = payload.value >= 2031;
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
                            y={24}
                            textAnchor="middle"
                            fill="#8b5cf6"
                            fontSize={8}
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
                  domain={[0, (dataMax: number) => Math.max(100, Math.ceil(dataMax * 1.15))]}
                  unit="M"
                />
                <Tooltip
                  cursor={{ fill: "rgba(59, 130, 246, 0.05)" }}
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="rounded-xl border border-slate-200 bg-white p-2.5 text-xs shadow-lg">
                          <p className="font-bold text-[#101b4d]">
                            Year {data.year} {data.isPredicted ? "(Predicted)" : ""}
                          </p>
                          <p className="mt-1 text-blue-600 font-bold">
                            Population: {data.displayValue}
                          </p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={48}>
                  {growthTrendData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.isPredicted ? "#8b5cf6" : "#3b82f6"}
                    />
                  ))}
                  <LabelList
                    dataKey="displayValue"
                    position="top"
                    fill="#101b4d"
                    fontSize={11}
                    fontWeight={700}
                  />
                </Bar>
              </RechartsBarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-[10px] text-slate-400 text-center mt-1">
            Population (Millions)
          </p>
        </div>

        {/* Card 2: Population by Gender (col-span-4) */}
        <div className="lg:col-span-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <Users size={18} className="text-blue-600" />
            <h2 className="text-sm font-bold text-[#101b4d]">
              Population by Gender (2021)
            </h2>
          </div>

          <div className="flex items-center justify-around py-3">
            {/* Donut Chart with Center Hole Text */}
            <div className="relative flex items-center justify-center h-44 w-44">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={GENDER_DISTRIBUTION}
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={78}
                    paddingAngle={2}
                    dataKey="population"
                  >
                    {GENDER_DISTRIBUTION.map((entry, index) => (
                      <Cell key={`gender-cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-base font-extrabold text-[#101b4d]">70.1M</span>
                <span className="text-[10px] font-medium text-slate-400">Total</span>
              </div>
            </div>

            {/* Right Legend */}
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2.5">
                <span className="mt-1 h-3 w-3 shrink-0 rounded-sm bg-blue-600" />
                <div>
                  <p className="text-xs font-bold text-slate-700">Male</p>
                  <p className="text-sm font-extrabold text-[#101b4d]">36.3M</p>
                  <p className="text-[10px] text-slate-400 font-semibold">(51.8%)</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <span className="mt-1 h-3 w-3 shrink-0 rounded-sm bg-pink-500" />
                <div>
                  <p className="text-xs font-bold text-slate-700">Female</p>
                  <p className="text-sm font-extrabold text-[#101b4d]">33.8M</p>
                  <p className="text-[10px] text-slate-400 font-semibold">(48.2%)</p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
            <span>Sex Ratio:</span>
            <span className="font-bold text-slate-700">931 females / 1,000 males</span>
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
                Gujarat&apos;s population has grown by{" "}
                <span className="font-bold text-[#101b4d]">11.7%</span> from 2011 to 2021.
              </p>
            </div>

            <div className="flex items-start gap-2.5 rounded-xl bg-slate-50/80 p-2.5 transition hover:bg-violet-50/60">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-700">
                <Users size={15} />
              </div>
              <p className="text-xs text-slate-600 leading-snug">
                Male population (<span className="font-bold text-[#101b4d]">51.8%</span>) is
                higher than female population (<span className="font-bold text-[#101b4d]">48.2%</span>).
              </p>
            </div>

            <div className="flex items-start gap-2.5 rounded-xl bg-slate-50/80 p-2.5 transition hover:bg-orange-50/60">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-orange-100 text-orange-700">
                <BarChart3 size={15} />
              </div>
              <p className="text-xs text-slate-600 leading-snug">
                <span className="font-bold text-[#101b4d]">Ahmedabad, Surat and Vadodara</span> are
                the top 3 most populous districts.
              </p>
            </div>

            <div className="flex items-start gap-2.5 rounded-xl bg-slate-50/80 p-2.5 transition hover:bg-blue-50/60">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                <Building2 size={15} />
              </div>
              <p className="text-xs text-slate-600 leading-snug">
                Urban population accounts for{" "}
                <span className="font-bold text-[#101b4d]">42.6%</span> of total population.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ================= 4. THIRD ROW (3 EQUAL CARDS) ================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Card 1: Population by Age Group (2021) */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <Clock size={17} className="text-blue-600" />
            <h2 className="text-sm font-bold text-[#101b4d]">
              Population by Age Group (2021)
            </h2>
          </div>

          <div className="flex items-center justify-between py-2">
            {/* Donut Chart */}
            <div className="relative flex items-center justify-center h-44 w-44 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={AGE_GROUP_DATA}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={76}
                    paddingAngle={2}
                    dataKey="population"
                  >
                    {AGE_GROUP_DATA.map((entry, index) => (
                      <Cell key={`age-cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-base font-extrabold text-[#101b4d]">70.1M</span>
                <span className="text-[10px] font-medium text-slate-400">Total</span>
              </div>
            </div>

            {/* Right Legend */}
            <div className="flex flex-col gap-1.5 min-w-[130px]">
              {AGE_GROUP_DATA.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-[11px] gap-2">
                  <div className="flex items-center gap-1.5">
                    <span
                      className="h-2.5 w-2.5 rounded-sm shrink-0"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-slate-600 font-medium truncate max-w-[80px]">
                      {item.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 font-bold text-[#101b4d]">
                    <span>{item.percent}%</span>
                    <span className="text-slate-400 font-normal text-[10px]">{item.population}M</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
            <span>Working Age (15-59):</span>
            <span className="font-bold text-emerald-600">67.2%</span>
          </div>
        </div>

        {/* Card 2: Top 5 Districts by Population (2021) */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <BarChart3 size={17} className="text-blue-600" />
            <h2 className="text-sm font-bold text-[#101b4d]">
              Top 5 Districts by Population (2021)
            </h2>
          </div>

          {/* Horizontal Bar Chart List */}
          <div className="flex flex-col gap-3 py-3">
            {TOP_5_DISTRICTS.map((district) => (
              <div key={district.name} className="flex items-center gap-2.5">
                <span className="w-24 text-xs font-semibold text-slate-600 truncate">
                  {district.name}
                </span>
                <div className="flex-1 h-6 bg-slate-100/90 rounded-md overflow-hidden relative">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-md transition-all duration-500"
                    style={{
                      width: `${(district.population / maxTopPop) * 100}%`,
                    }}
                  />
                </div>
                <span className="w-14 text-right text-xs font-bold text-[#101b4d]">
                  {district.display}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
            <span>Top 5 Share:</span>
            <span className="font-bold text-blue-700">38.3% of Gujarat</span>
          </div>
        </div>

        {/* Card 3: Rural vs Urban Population (2021) */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <Building2 size={17} className="text-blue-600" />
            <h2 className="text-sm font-bold text-[#101b4d]">
              Rural vs Urban Population (2021)
            </h2>
          </div>

          <div className="flex items-center justify-around py-2">
            {/* Donut Chart */}
            <div className="relative flex items-center justify-center h-44 w-44">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={RURAL_URBAN_DATA}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={76}
                    paddingAngle={3}
                    dataKey="population"
                  >
                    {RURAL_URBAN_DATA.map((entry, index) => (
                      <Cell key={`urban-cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-base font-extrabold text-[#101b4d]">70.1M</span>
                <span className="text-[10px] font-medium text-slate-400">Total</span>
              </div>
            </div>

            {/* Right Legend */}
            <div className="flex flex-col gap-3.5">
              <div className="flex items-start gap-2.5">
                <span className="mt-1 h-3 w-3 shrink-0 rounded-sm bg-blue-600" />
                <div>
                  <div className="flex items-center gap-1.5">
                    <p className="text-xs font-bold text-slate-700">Urban Population</p>
                    <span className="rounded-full bg-blue-50 px-1.5 py-0.2 text-[10px] font-bold text-blue-700">
                      42.6%
                    </span>
                  </div>
                  <p className="text-sm font-extrabold text-[#101b4d]">29.9M</p>
                  <p className="text-[10px] text-slate-400 font-semibold">(42.6%)</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <span className="mt-1 h-3 w-3 shrink-0 rounded-sm bg-emerald-500" />
                <div>
                  <div className="flex items-center gap-1.5">
                    <p className="text-xs font-bold text-slate-700">Rural Population</p>
                    <span className="rounded-full bg-emerald-50 px-1.5 py-0.2 text-[10px] font-bold text-emerald-700">
                      57.4%
                    </span>
                  </div>
                  <p className="text-sm font-extrabold text-[#101b4d]">40.2M</p>
                  <p className="text-[10px] text-slate-400 font-semibold">(57.4%)</p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
            <span>Urbanization Pace:</span>
            <span className="font-bold text-emerald-600">+5.2% per decade</span>
          </div>
        </div>
      </div>

      {/* ================= 5. FOURTH ROW: DISTRICT-WISE TABLE ================= */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs">
        {/* Table Header with Search */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <TableIcon size={16} />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#101b4d]">
                District-wise Population Data
              </h2>
              <p className="text-xs text-slate-500">
                Census decadal enumeration and projected demographic metrics across all 33 districts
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
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-9 pr-3 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none shadow-2xs"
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
                <th className="py-3 px-3">Population (2001)</th>
                <th className="py-3 px-3">Population (2011)</th>
                <th className="py-3 px-3">Population (2021)</th>
                <th className="py-3 px-3">Growth (2011-2021)</th>
                <th className="py-3 px-3">Population Density (per sq.km)</th>
                <th className="py-3 px-3">Urban Population (%)</th>
                <th className="py-3 px-3">Rural Population (%)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {paginatedDistricts.map((row) => (
                <tr
                  key={row.district}
                  className="transition hover:bg-blue-50/40"
                >
                  <td className="py-3 px-3 text-slate-400 font-semibold">{row.id}</td>
                  <td className="py-3 px-3 font-bold text-[#101b4d]">
                    <Link
                      href={`/dashboard/districts?district=${encodeURIComponent(row.district)}`}
                      className="hover:text-blue-600 transition"
                    >
                      {row.district}
                    </Link>
                  </td>
                  <td className="py-3 px-3 text-slate-600">
                    {formatNumber(row.pop2001)}
                  </td>
                  <td className="py-3 px-3 text-slate-600">
                    {formatNumber(row.pop2011)}
                  </td>
                  <td className="py-3 px-3 font-bold text-[#101b4d]">
                    {formatNumber(row.pop2021)}
                  </td>
                  <td className="py-3 px-3">
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 border border-emerald-200/70">
                      ↑ {row.growth}%
                    </span>
                  </td>
                  <td className="py-3 px-3 text-slate-600">{formatNumber(row.density)}</td>
                  <td className="py-3 px-3 font-semibold text-blue-700">
                    {row.urbanPercent}%
                  </td>
                  <td className="py-3 px-3 text-slate-600">{row.ruralPercent}%</td>
                </tr>
              ))}

              {paginatedDistricts.length === 0 && (
                <tr>
                  <td colSpan={9} className="py-8 text-center text-slate-400">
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
                    ? "bg-blue-600 text-white"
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
