"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import Link from "next/link";
import {
  BarChart2,
  Users,
  GraduationCap,
  Briefcase,
  Building2,
  Stethoscope,
  TrendingDown,
  Search,
  ChevronDown,
  Table as TableIcon,
  X,
  Trash2,
  BarChart3,
  Check,
  Loader2,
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
  DISTRICT_PROFILES,
  ALL_GUJARAT_DISTRICTS,
  GUJARAT_TOTAL_METRICS,
  getDistrictProfile,
  DistrictComparisonProfile,
} from "./comparisonData";

// Helper for deterministic comma formatting (avoids hydration mismatch)
function formatNumber(num: number): string {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

const ALL_INDICATORS = [
  "Population",
  "Education",
  "Employment",
  "Health",
  "Literacy",
  "Urbanization",
];

const THEME_COLORS = ["#3b82f6", "#10b981", "#f97316"];

export default function ComparisonDashboardPage() {
  // Selected districts (up to 3) - updates immediately on click or via 'Compare Districts' button
  const [selectedDistricts, setSelectedDistricts] = useState<string[]>([
    "Ahmedabad",
    "Surat",
    "Vadodara",
  ]);
  const [selectedIndicators, setSelectedIndicators] = useState<string[]>(ALL_INDICATORS);

  // Generation loading state for the 'Compare Districts' button
  const [isGenerating, setIsGenerating] = useState(false);

  // District dropdown toggle & search
  const [isDistrictDropdownOpen, setIsDistrictDropdownOpen] = useState(false);
  const [districtSearchInput, setDistrictSearchInput] = useState("");
  const districtDropdownRef = useRef<HTMLDivElement>(null);

  // Indicators dropdown toggle
  const [isIndicatorDropdownOpen, setIsIndicatorDropdownOpen] = useState(false);
  const indicatorDropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        districtDropdownRef.current &&
        !districtDropdownRef.current.contains(event.target as Node)
      ) {
        setIsDistrictDropdownOpen(false);
      }
      if (
        indicatorDropdownRef.current &&
        !indicatorDropdownRef.current.contains(event.target as Node)
      ) {
        setIsIndicatorDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Selected district for Sector Breakdown donut chart
  const [sectorDistrict, setSectorDistrict] = useState<string>("Ahmedabad");

  // Filtered districts list for selector dropdown
  const filteredAvailableDistricts = useMemo(() => {
    return ALL_GUJARAT_DISTRICTS.filter((d) =>
      d.toLowerCase().includes(districtSearchInput.toLowerCase().trim())
    );
  }, [districtSearchInput]);

  // Resolved profiles for the selected districts (updates IMMEDIATELY upon any selection)
  const currentProfiles = useMemo(() => {
    return selectedDistricts.map((dName, idx) => {
      const prof = getDistrictProfile(dName);
      return {
        ...prof,
        themeColor: THEME_COLORS[idx % THEME_COLORS.length],
      };
    });
  }, [selectedDistricts]);

  // Add / remove district from selection (IMMEDIATE real-time update)
  const toggleDistrict = (districtName: string) => {
    let nextDistricts: string[];
    if (selectedDistricts.includes(districtName)) {
      if (selectedDistricts.length > 1) {
        nextDistricts = selectedDistricts.filter((d) => d !== districtName);
      } else {
        return;
      }
    } else {
      if (selectedDistricts.length < 3) {
        nextDistricts = [...selectedDistricts, districtName];
      } else {
        // If 3 are already selected, replace the 3rd one so clicking always takes immediate effect
        nextDistricts = [selectedDistricts[0], selectedDistricts[1], districtName];
      }
    }
    setSelectedDistricts(nextDistricts);
    if (!nextDistricts.includes(sectorDistrict)) {
      setSectorDistrict(nextDistricts[0] || "Ahmedabad");
    }
  };

  const removeDistrict = (districtName: string) => {
    if (selectedDistricts.length > 1) {
      const nextDistricts = selectedDistricts.filter((d) => d !== districtName);
      setSelectedDistricts(nextDistricts);
      if (!nextDistricts.includes(sectorDistrict)) {
        setSectorDistrict(nextDistricts[0] || "Ahmedabad");
      }
    }
  };

  const clearAllDistricts = () => {
    setSelectedDistricts(["Ahmedabad"]);
    setSectorDistrict("Ahmedabad");
    setSelectedIndicators(ALL_INDICATORS);
  };

  // Primary action: Generate comparison when pressing 'Compare Districts' button (Photo 2)
  const handleCompareDistricts = () => {
    setIsDistrictDropdownOpen(false);
    setIsIndicatorDropdownOpen(false);
    setIsGenerating(true);

    // Smooth animation feedback
    setTimeout(() => {
      setIsGenerating(false);
    }, 350);
  };

  // Grouped Bar Data for Key Indicators Comparison (updates IMMEDIATELY)
  const keyIndicatorsData = useMemo(() => {
    const allIndicators = [
      { name: "Literacy Rate (%)", key: "literacyRate", cat: "Literacy" },
      { name: "Employment Rate (%)", key: "employmentRate", cat: "Employment" },
      { name: "Urban Population (%)", key: "urbanPopulation", cat: "Urbanization" },
      { name: "School Enrolment (%)", key: "schoolEnrolment", cat: "Education" },
    ];

    const activeList = allIndicators.filter(
      (ind) => selectedIndicators.includes(ind.cat) || selectedIndicators.length === 0
    );

    const toShow = activeList.length > 0 ? activeList : allIndicators;

    return toShow.map((ind) => {
      const point: any = { indicator: ind.name };
      currentProfiles.forEach((prof) => {
        point[prof.district] = (prof as any)[ind.key];
        point[`${prof.district}_label`] = `${(prof as any)[ind.key]}`;
      });
      return point;
    });
  }, [currentProfiles, selectedIndicators]);

  // Population Bar Data (updates IMMEDIATELY)
  const populationData = useMemo(() => {
    return currentProfiles.map((p) => ({
      district: p.district,
      populationMillions: p.populationMillions,
      popLabel: `${p.populationMillions}M`,
      color: p.themeColor,
    }));
  }, [currentProfiles]);

  // Resolved sector profile for the single donut chart
  const activeSectorProfile = useMemo(() => {
    return getDistrictProfile(sectorDistrict);
  }, [sectorDistrict]);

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
            <span className="font-semibold text-slate-700">Comparison</span>
          </div>

          {/* Title with Purple Chart Icon */}
          <div className="mt-2 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-purple-600 text-white shadow-md shadow-purple-500/20">
              <BarChart2 size={24} className="stroke-[2.2]" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-[#101b4d]">
                Comparison
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Compare Gujarat districts across key demographic and socioeconomic indicators.
              </p>
            </div>
          </div>
        </div>

        {/* Right Viksit Bharat 2047 Monument Skyline Badge */}
        <ViksitHeaderBadge />
      </div>

      {/* ================= 2. TOP CONTROLS: DISTRICT & INDICATOR SELECTOR ================= */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4.5 shadow-xs">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 items-start">
          {/* Select Districts (Max 3) */}
          <div ref={districtDropdownRef} className="lg:col-span-5 relative">
            <label className="text-xs font-bold text-slate-700 block mb-1.5">
              Select Districts <span className="font-normal text-slate-400">(Max 3)</span>
            </label>
            <div
              onClick={() => setIsDistrictDropdownOpen(!isDistrictDropdownOpen)}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600 cursor-pointer hover:border-slate-300 transition"
            >
              <div className="flex items-center gap-2 text-slate-400">
                <Search size={14} />
                <span>Search and select districts...</span>
              </div>
              <ChevronDown size={14} className="text-slate-400" />
            </div>

            {/* Dropdown Menu (Matches Photo 1 Exactly) */}
            {isDistrictDropdownOpen && (
              <div className="absolute left-0 right-0 top-full mt-1.5 z-40 max-h-60 overflow-y-auto rounded-xl border border-slate-200 bg-white p-2 shadow-2xl">
                <input
                  type="text"
                  placeholder="Type district name..."
                  value={districtSearchInput}
                  onChange={(e) => setDistrictSearchInput(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none mb-1.5 shadow-2xs"
                />
                <div className="space-y-0.5">
                  {filteredAvailableDistricts.map((dName) => {
                    const isSelected = selectedDistricts.includes(dName);
                    return (
                      <div
                        key={dName}
                        onClick={() => toggleDistrict(dName)}
                        className={`flex items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold cursor-pointer transition-colors ${
                          isSelected
                            ? "bg-blue-50/70 text-blue-600 font-bold hover:bg-blue-100/60"
                            : "text-slate-800 hover:bg-slate-50 font-medium"
                        }`}
                      >
                        <span className={isSelected ? "text-blue-600 font-bold" : "text-slate-800"}>
                          {dName}
                        </span>
                        {isSelected && (
                          <Check size={16} className="text-blue-600 stroke-[2.5]" />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Selected District Pills */}
            <div className="flex flex-wrap items-center gap-2 mt-2.5">
              {selectedDistricts.map((dName, idx) => {
                const color = THEME_COLORS[idx % THEME_COLORS.length];
                return (
                  <div
                    key={dName}
                    className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold shadow-2xs"
                    style={{ color: color }}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: color }}
                    ></span>
                    <span>{dName}</span>
                    {selectedDistricts.length > 1 && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          removeDistrict(dName);
                        }}
                        className="ml-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                      >
                        <X size={12} />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Select Indicators */}
          <div ref={indicatorDropdownRef} className="lg:col-span-4 relative">
            <label className="text-xs font-bold text-slate-700 block mb-1.5">
              Select Indicators
            </label>
            <div
              onClick={() => setIsIndicatorDropdownOpen(!isIndicatorDropdownOpen)}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-700 font-semibold cursor-pointer hover:border-slate-300 transition"
            >
              <span>All Indicators ({selectedIndicators.length} selected)</span>
              <ChevronDown size={14} className="text-slate-400" />
            </div>

            {/* Dropdown Menu */}
            {isIndicatorDropdownOpen && (
              <div className="absolute left-0 right-0 top-full mt-1.5 z-30 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                {ALL_INDICATORS.map((ind) => {
                  const isChecked = selectedIndicators.includes(ind);
                  return (
                    <div
                      key={ind}
                      onClick={() => {
                        setSelectedIndicators((prev) =>
                          isChecked
                            ? prev.length > 1
                              ? prev.filter((i) => i !== ind)
                              : prev
                            : [...prev, ind]
                        );
                      }}
                      className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-semibold cursor-pointer transition ${
                        isChecked
                          ? "bg-purple-50 text-purple-700"
                          : "hover:bg-slate-50 text-slate-700"
                      }`}
                    >
                      <span>{ind}</span>
                      {isChecked && <Check size={14} className="text-purple-600 stroke-[2.5]" />}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Indicator Pills */}
            <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
              {selectedIndicators.map((ind) => (
                <span
                  key={ind}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-semibold text-slate-600"
                >
                  {ind}
                  <button
                    onClick={() => {
                      if (selectedIndicators.length > 1) {
                        setSelectedIndicators((prev) => prev.filter((i) => i !== ind));
                      }
                    }}
                    className="text-slate-400 hover:text-slate-600 ml-0.5 cursor-pointer"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons: Compare Districts (Photo 2) */}
          <div className="lg:col-span-3 flex flex-col sm:flex-row lg:flex-col gap-2 pt-5">
            <button
              id="btn-compare-districts"
              onClick={handleCompareDistricts}
              disabled={isGenerating}
              className="flex items-center justify-center gap-2 rounded-full bg-[#1867ff] hover:bg-blue-700 px-6 py-2.5 text-xs font-bold text-white shadow-sm hover:shadow-md transition-all active:scale-95 cursor-pointer disabled:opacity-75"
            >
              {isGenerating ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
                  <span>Generating Comparison...</span>
                </>
              ) : (
                <>
                  <BarChart3 size={15} className="stroke-[2.2]" />
                  <span>Compare Districts</span>
                </>
              )}
            </button>
            <button
              onClick={clearAllDistricts}
              disabled={isGenerating}
              className="flex items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-white px-5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition cursor-pointer"
            >
              <Trash2 size={13} className="text-slate-400" />
              Clear All
            </button>
          </div>
        </div>
      </div>

      {/* Dynamic Status Banner */}
      <div className="flex items-center justify-between text-xs font-medium text-slate-500 bg-blue-50/60 border border-blue-100/80 rounded-xl px-4 py-2">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>
            Comparing <strong className="text-slate-800 font-bold">{selectedDistricts.join(" vs ")}</strong>
          </span>
          <span className="text-slate-400 text-[11px]">
            ({selectedIndicators.length} indicators active)
          </span>
        </div>
        <span className="text-[11px] text-blue-600 font-semibold flex items-center gap-1">
          <Sparkles size={12} /> Live Synchronized Data
        </span>
      </div>

      {/* ================= COMPARISON DASHBOARD BODY ================= */}
      <div
        className={`flex flex-col gap-6 transition-all duration-300 ${
          isGenerating ? "opacity-40 scale-[0.99] pointer-events-none" : "opacity-100 scale-100"
        }`}
      >
        {/* ================= 3. SELECTED DISTRICT SUMMARY CARDS ================= */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {currentProfiles.map((prof) => (
            <div
              key={prof.district}
              className="group rounded-2xl border border-slate-200/90 bg-white p-4.5 shadow-xs transition hover:border-slate-300 hover:shadow-md"
            >
              <div className="flex items-center gap-3">
                <div
                  className="relative h-12 w-12 shrink-0 rounded-full border-2 overflow-hidden shadow-xs"
                  style={{ borderColor: prof.themeColor }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={prof.image}
                    alt={prof.district}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <h3
                    className="text-base font-extrabold tracking-tight"
                    style={{ color: prof.themeColor }}
                  >
                    {prof.district}
                  </h3>
                  <span className="text-[11px] font-semibold text-slate-400 block -mt-0.5">
                    District
                  </span>
                </div>
              </div>

              {/* 3 Metrics */}
              <div className="mt-4 grid grid-cols-3 gap-2 pt-3 border-t border-slate-100">
                {/* Population */}
                <div>
                  <div className="flex items-center gap-1 text-[11px] text-slate-500 font-semibold">
                    <Users size={12} style={{ color: prof.themeColor }} />
                    <span className="font-extrabold text-[#101b4d] text-xs">
                      {prof.populationFormatted}
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-400 block mt-0.5">
                    Population (2021)
                  </span>
                </div>

                {/* Literacy */}
                <div>
                  <div className="flex items-center gap-1 text-[11px] text-slate-500 font-semibold">
                    <GraduationCap size={12} style={{ color: prof.themeColor }} />
                    <span className="font-extrabold text-[#101b4d] text-xs">
                      {prof.literacyRate}%
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-400 block mt-0.5">
                    Literacy Rate
                  </span>
                </div>

                {/* Employment */}
                <div>
                  <div className="flex items-center gap-1 text-[11px] text-slate-500 font-semibold">
                    <Briefcase size={12} style={{ color: prof.themeColor }} />
                    <span className="font-extrabold text-[#101b4d] text-xs">
                      {prof.employmentRate}%
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-400 block mt-0.5">
                    Employment Rate
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ================= 4. ROW 2: COMPARISON CHARTS (KEY INDICATORS & POPULATION) ================= */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left: Key Indicators Comparison (col-span 8) */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs lg:col-span-8 flex flex-col justify-between">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="text-blue-600">
                  <BarChart3 size={18} />
                </div>
                <h2 className="text-sm font-bold text-[#101b4d]">
                  Key Indicators Comparison
                </h2>
              </div>

              {/* Custom Legend */}
              <div className="flex items-center gap-3 text-[11px] font-semibold text-slate-600">
                {currentProfiles.map((p) => (
                  <div key={p.district} className="flex items-center gap-1.5">
                    <span
                      className="h-2.5 w-3 rounded-xs"
                      style={{ backgroundColor: p.themeColor }}
                    ></span>
                    <span>{p.district}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="h-[270px] w-full mt-3">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsBarChart
                  data={keyIndicatorsData}
                  margin={{ top: 25, right: 15, left: -25, bottom: 15 }}
                  barGap={4}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                  <XAxis
                    dataKey="indicator"
                    axisLine={false}
                    tickLine={false}
                    interval={0}
                    tick={{ fill: "#475569", fontSize: 10.5, fontWeight: 600 }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#64748b", fontSize: 10 }}
                    domain={[0, 110]}
                    ticks={[0, 20, 40, 60, 80, 100]}
                  />
                  <Tooltip
                    cursor={{ fill: "rgba(59, 130, 246, 0.05)" }}
                    content={({ active, payload, label }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="rounded-xl border border-slate-200 bg-white p-2.5 text-xs shadow-lg space-y-1">
                            <p className="font-bold text-[#101b4d]">{label}</p>
                            {payload.map((entry: any, idx: number) => (
                              <p
                                key={idx}
                                className="font-bold"
                                style={{ color: entry.color }}
                              >
                                {entry.name}: {entry.value}%
                              </p>
                            ))}
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  {currentProfiles.map((p) => (
                    <Bar
                      key={p.district}
                      dataKey={p.district}
                      name={p.district}
                      fill={p.themeColor}
                      radius={[4, 4, 0, 0]}
                      maxBarSize={28}
                      isAnimationActive={false}
                    >
                      <LabelList
                        dataKey={`${p.district}_label`}
                        position="top"
                        fill="#101b4d"
                        fontSize={10}
                        fontWeight={700}
                      />
                    </Bar>
                  ))}
                </RechartsBarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Right: Population Comparison (col-span 4) */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs lg:col-span-4 flex flex-col justify-between">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="text-blue-600">
                  <Users size={18} />
                </div>
                <h2 className="text-sm font-bold text-[#101b4d]">
                  Population Comparison
                </h2>
              </div>

              {/* Custom Legend */}
              <div className="flex items-center gap-2 text-[10px] font-semibold text-slate-600">
                {currentProfiles.map((p) => (
                  <div key={p.district} className="flex items-center gap-1">
                    <span
                      className="h-2 w-2 rounded-xs"
                      style={{ backgroundColor: p.themeColor }}
                    ></span>
                    <span>{p.district}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="h-[270px] w-full mt-3">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsBarChart
                  data={populationData}
                  margin={{ top: 25, right: 15, left: -20, bottom: 15 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                  <XAxis
                    dataKey="district"
                    axisLine={false}
                    tickLine={false}
                    interval={0}
                    tick={{ fill: "#475569", fontSize: 10.5, fontWeight: 600 }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#64748b", fontSize: 10 }}
                    domain={[0, 11]}
                    ticks={[0, 2, 4, 6, 8, 10]}
                  />
                  <Tooltip
                    cursor={{ fill: "rgba(59, 130, 246, 0.05)" }}
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="rounded-xl border border-slate-200 bg-white p-2.5 text-xs shadow-lg">
                            <p className="font-bold text-[#101b4d]">{data.district}</p>
                            <p className="text-blue-600 font-bold">
                              Population: {data.popLabel}
                            </p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar
                    dataKey="populationMillions"
                    radius={[4, 4, 0, 0]}
                    maxBarSize={44}
                    isAnimationActive={false}
                  >
                    {populationData.map((entry, index) => (
                      <Cell key={`pop-cell-${index}`} fill={entry.color} />
                    ))}
                    <LabelList
                      dataKey="popLabel"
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
              Population (Millions)
            </p>
          </div>
        </div>

        {/* ================= 5. ROW 3: AGE GROUP DISTRIBUTION & EMPLOYMENT BY SECTOR ================= */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left: Age Group Distribution for All Selected Districts (col-span 8) */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs lg:col-span-8 flex flex-col justify-between">
            <div className="flex items-center gap-2">
              <div className="text-blue-600">
                <Users size={18} />
              </div>
              <h2 className="text-sm font-bold text-[#101b4d]">
                Age Group Distribution
              </h2>
            </div>

            {/* Donut Charts side-by-side (adapts to selected count) */}
            <div className={`grid grid-cols-1 md:grid-cols-${Math.min(currentProfiles.length, 3)} gap-4 my-auto py-2`}>
              {currentProfiles.map((prof) => (
                <div
                  key={prof.district}
                  className="flex flex-col items-center justify-between p-2 rounded-xl bg-slate-50/50 border border-slate-100"
                >
                  {/* Donut Chart */}
                  <div className="relative h-[140px] w-[140px] flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={prof.ageDistribution}
                          cx="50%"
                          cy="50%"
                          innerRadius={40}
                          outerRadius={60}
                          paddingAngle={2}
                          dataKey="percent"
                          isAnimationActive={false}
                        >
                          {prof.ageDistribution.map((entry, index) => (
                            <Cell key={`age-cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip
                          content={({ active, payload }) => {
                            if (active && payload && payload.length) {
                              const data = payload[0].payload;
                              return (
                                <div className="rounded-xl border border-slate-200 bg-white p-2 text-xs shadow-lg">
                                  <p className="font-bold text-[#101b4d]">{data.group}</p>
                                  <p className="font-semibold text-slate-600">{data.percent}%</p>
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
                      <span className="text-sm font-black text-[#101b4d]">
                        {prof.populationFormatted}
                      </span>
                      <span className="text-[9px] font-semibold text-slate-400">
                        Total
                      </span>
                    </div>
                  </div>

                  <span className="text-xs font-bold text-[#101b4d] mt-1 mb-2">
                    {prof.district}
                  </span>

                  {/* Micro Legend */}
                  <div className="w-full space-y-1 text-[10.5px]">
                    {prof.ageDistribution.map((item) => (
                      <div
                        key={item.group}
                        className="flex items-center justify-between text-slate-600 font-medium"
                      >
                        <div className="flex items-center gap-1.5 truncate max-w-[85px]">
                          <span
                            className="h-2 w-2 rounded-xs shrink-0"
                            style={{ backgroundColor: item.color }}
                          ></span>
                          <span className="truncate">{item.group}</span>
                        </div>
                        <span className="font-bold text-slate-800">{item.percent}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Employment by Sector (col-span 4) */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs lg:col-span-4 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="text-blue-600">
                  <Briefcase size={18} />
                </div>
                <h2 className="text-sm font-bold text-[#101b4d]">
                  Employment by Sector
                </h2>
              </div>

              {/* Dropdown to toggle which district to view */}
              <div className="relative">
                <select
                  aria-label="Select District for Sector Breakdown"
                  value={sectorDistrict}
                  onChange={(e) => setSectorDistrict(e.target.value)}
                  className="appearance-none cursor-pointer rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 pr-6 text-xs font-semibold text-slate-700 hover:border-slate-300 focus:outline-none"
                >
                  {selectedDistricts.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={12}
                  className="pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-2 my-auto py-2">
              {/* Donut Chart with center label */}
              <div className="relative h-[180px] md:col-span-6 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={activeSectorProfile.sectorDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={74}
                      paddingAngle={3}
                      dataKey="percent"
                      isAnimationActive={false}
                    >
                      {activeSectorProfile.sectorDistribution.map((entry, index) => (
                        <Cell key={`sector-cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload;
                          return (
                            <div className="rounded-xl border border-slate-200 bg-white p-2.5 text-xs shadow-lg">
                              <p className="font-bold text-[#101b4d]">{data.sector}</p>
                              <p className="font-semibold text-slate-600">{data.percent}%</p>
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
                    {activeSectorProfile.employmentRate}%
                  </span>
                  <span className="text-[9.5px] font-semibold text-slate-400">
                    Total Employment
                  </span>
                </div>
              </div>

              {/* Sector Legend */}
              <div className="space-y-2 md:col-span-6 pl-1">
                {activeSectorProfile.sectorDistribution.map((sector) => (
                  <div key={sector.sector} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: sector.color }}
                      ></span>
                      <span className="text-slate-600 font-medium">{sector.sector}</span>
                    </div>
                    <span className="font-bold text-slate-800">{sector.percent}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
              <span>District:</span>
              <span className="font-bold text-blue-700">{sectorDistrict}</span>
            </div>
          </div>
        </div>

        {/* ================= 6. ROW 4: DETAILED COMPARISON TABLE ================= */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs">
          <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <TableIcon size={18} />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#101b4d]">
                Detailed Comparison Table
              </h2>
              <p className="text-xs text-slate-400">
                Cross-district indicator matrix comparing key demographics against state averages
              </p>
            </div>
          </div>

          {/* Comparison Matrix Table */}
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[750px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/50 text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                  <th className="py-3 px-4">Indicator</th>
                  {currentProfiles.map((p) => (
                    <th
                      key={p.district}
                      className="py-3 px-4 text-right"
                      style={{ color: p.themeColor }}
                    >
                      {p.district}
                    </th>
                  ))}
                  <th className="py-3 px-4 text-right text-slate-800 font-bold">
                    Gujarat (Total)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {/* Row 1: Population */}
                {selectedIndicators.includes("Population") && (
                  <tr className="transition hover:bg-slate-50/50 font-medium text-slate-700">
                    <td className="py-3 px-4 font-semibold text-slate-800 flex items-center gap-2">
                      <Users size={14} className="text-blue-500" />
                      <span>Population (2021)</span>
                    </td>
                    {currentProfiles.map((p) => (
                      <td key={p.district} className="py-3 px-4 text-right font-bold text-slate-800">
                        {formatNumber(p.population)}
                      </td>
                    ))}
                    <td className="py-3 px-4 text-right font-extrabold text-[#101b4d]">
                      {formatNumber(GUJARAT_TOTAL_METRICS.population)}
                    </td>
                  </tr>
                )}

                {/* Row 2: Literacy Rate */}
                {selectedIndicators.includes("Literacy") && (
                  <tr className="transition hover:bg-slate-50/50 font-medium text-slate-700">
                    <td className="py-3 px-4 font-semibold text-slate-800 flex items-center gap-2">
                      <GraduationCap size={14} className="text-emerald-500" />
                      <span>Literacy Rate (%)</span>
                    </td>
                    {currentProfiles.map((p) => (
                      <td key={p.district} className="py-3 px-4 text-right font-bold text-slate-800">
                        {p.literacyRate}
                      </td>
                    ))}
                    <td className="py-3 px-4 text-right font-extrabold text-[#101b4d]">
                      {GUJARAT_TOTAL_METRICS.literacyRate}
                    </td>
                  </tr>
                )}

                {/* Row 3: Employment Rate */}
                {selectedIndicators.includes("Employment") && (
                  <tr className="transition hover:bg-slate-50/50 font-medium text-slate-700">
                    <td className="py-3 px-4 font-semibold text-slate-800 flex items-center gap-2">
                      <Briefcase size={14} className="text-orange-500" />
                      <span>Employment Rate (%)</span>
                    </td>
                    {currentProfiles.map((p) => (
                      <td key={p.district} className="py-3 px-4 text-right font-bold text-slate-800">
                        {p.employmentRate}
                      </td>
                    ))}
                    <td className="py-3 px-4 text-right font-extrabold text-[#101b4d]">
                      {GUJARAT_TOTAL_METRICS.employmentRate}
                    </td>
                  </tr>
                )}

                {/* Row 4: Unemployment Rate */}
                {selectedIndicators.includes("Employment") && (
                  <tr className="transition hover:bg-slate-50/50 font-medium text-slate-700">
                    <td className="py-3 px-4 font-semibold text-slate-800 flex items-center gap-2">
                      <TrendingDown size={14} className="text-pink-500" />
                      <span>Unemployment Rate (%)</span>
                    </td>
                    {currentProfiles.map((p) => (
                      <td key={p.district} className="py-3 px-4 text-right font-bold text-slate-800">
                        {p.unemploymentRate}
                      </td>
                    ))}
                    <td className="py-3 px-4 text-right font-extrabold text-[#101b4d]">
                      {GUJARAT_TOTAL_METRICS.unemploymentRate}
                    </td>
                  </tr>
                )}

                {/* Row 5: Urban Population */}
                {selectedIndicators.includes("Urbanization") && (
                  <tr className="transition hover:bg-slate-50/50 font-medium text-slate-700">
                    <td className="py-3 px-4 font-semibold text-slate-800 flex items-center gap-2">
                      <Building2 size={14} className="text-violet-500" />
                      <span>Urban Population (%)</span>
                    </td>
                    {currentProfiles.map((p) => (
                      <td key={p.district} className="py-3 px-4 text-right font-bold text-slate-800">
                        {p.urbanPopulation}
                      </td>
                    ))}
                    <td className="py-3 px-4 text-right font-extrabold text-[#101b4d]">
                      {GUJARAT_TOTAL_METRICS.urbanPopulation}
                    </td>
                  </tr>
                )}

                {/* Row 6: School Enrolment Ratio */}
                {selectedIndicators.includes("Education") && (
                  <tr className="transition hover:bg-slate-50/50 font-medium text-slate-700">
                    <td className="py-3 px-4 font-semibold text-slate-800 flex items-center gap-2">
                      <GraduationCap size={14} className="text-indigo-500" />
                      <span>School Enrolment Ratio (%)</span>
                    </td>
                    {currentProfiles.map((p) => (
                      <td key={p.district} className="py-3 px-4 text-right font-bold text-slate-800">
                        {p.schoolEnrolment}
                      </td>
                    ))}
                    <td className="py-3 px-4 text-right font-extrabold text-[#101b4d]">
                      {GUJARAT_TOTAL_METRICS.schoolEnrolment}
                    </td>
                  </tr>
                )}

                {/* Row 7: Doctors per 1,00,000 */}
                {selectedIndicators.includes("Health") && (
                  <tr className="transition hover:bg-slate-50/50 font-medium text-slate-700">
                    <td className="py-3 px-4 font-semibold text-slate-800 flex items-center gap-2">
                      <Stethoscope size={14} className="text-blue-600" />
                      <span>Doctors per 1,00,000</span>
                    </td>
                    {currentProfiles.map((p) => (
                      <td key={p.district} className="py-3 px-4 text-right font-bold text-slate-800">
                        {p.doctorsPerLakh}
                      </td>
                    ))}
                    <td className="py-3 px-4 text-right font-extrabold text-[#101b4d]">
                      {GUJARAT_TOTAL_METRICS.doctorsPerLakh}
                    </td>
                  </tr>
                )}

                {/* Row 8: Hospitals (Count) */}
                {selectedIndicators.includes("Health") && (
                  <tr className="transition hover:bg-slate-50/50 font-medium text-slate-700">
                    <td className="py-3 px-4 font-semibold text-slate-800 flex items-center gap-2">
                      <Building2 size={14} className="text-rose-500" />
                      <span>Hospitals (Count)</span>
                    </td>
                    {currentProfiles.map((p) => (
                      <td key={p.district} className="py-3 px-4 text-right font-bold text-slate-800">
                        {p.hospitalsCount}
                      </td>
                    ))}
                    <td className="py-3 px-4 text-right font-extrabold text-[#101b4d]">
                      {formatNumber(GUJARAT_TOTAL_METRICS.hospitalsCount)}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
