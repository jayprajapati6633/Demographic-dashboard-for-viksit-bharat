"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  ArrowRight,
  BarChart3,
  BriefcaseBusiness,
  Building2,
  ChevronRight,
  GraduationCap,
  HeartPulse,
  MapPin,
  Moon,
  Play,
  Search,
  Sparkles,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { getLocalDistrictData } from "@/lib/map/mapUtils";

// Dynamically import the real Leaflet choropleth map
const GujaratDistrictMap = dynamic(
  () => import("@/components/maps/GujaratDistrictMap"),
  {
    ssr: false,
    loading: () => (
      <div className="h-[360px] w-full flex flex-col items-center justify-center bg-white/70 rounded-2xl border border-blue-100 animate-pulse text-slate-400 gap-2">
        <div className="h-8 w-8 rounded-full border-2 border-blue-600 border-t-transparent animate-spin" />
        <p className="text-xs font-semibold text-blue-900">Loading Gujarat Map...</p>
      </div>
    ),
  }
);

import { GujaratHeroMap } from "@/components/maps/GujaratHeroMap";

const indicators = [
  {
    title: "Demographics",
    description:
      "Population, age groups, gender distribution and urban-rural data.",
    icon: Users,
    iconClass: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-100",
    href: "/dashboard/population",
  },
  {
    title: "Education",
    description:
      "Literacy rate, school enrollment, higher education and infrastructure.",
    icon: GraduationCap,
    iconClass: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-100",
    href: "/dashboard/education",
  },
  {
    title: "Employment",
    description:
      "Workforce, employment rate, major sectors and economic participation.",
    icon: BriefcaseBusiness,
    iconClass: "text-orange-600",
    bg: "bg-orange-50",
    border: "border-orange-100",
    href: "/dashboard/employment",
  },
  {
    title: "Health",
    description:
      "Hospitals, healthcare facilities, maternal and child health indicators.",
    icon: HeartPulse,
    iconClass: "text-pink-600",
    bg: "bg-pink-50",
    border: "border-pink-100",
    href: "/dashboard/health",
  },
  {
    title: "Urbanization",
    description:
      "Urban-rural distribution, housing, infrastructure and basic amenities.",
    icon: Building2,
    iconClass: "text-violet-600",
    bg: "bg-violet-50",
    border: "border-violet-100",
    href: "/dashboard/urbanization",
  },
  {
    title: "AI Predictions",
    description:
      "Future demographic trends using machine learning models.",
    icon: TrendingUp,
    iconClass: "text-cyan-600",
    bg: "bg-cyan-50",
    border: "border-cyan-100",
    href: "/dashboard/ai-predictions",
  },
];

function StatCard({
  icon: Icon,
  title,
  value,
  subtitle,
  color,
}: {
  icon: React.ElementType;
  title: string;
  value: string;
  subtitle: string;
  color: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/95 p-3.5 shadow-sm backdrop-blur transition hover:border-blue-200 hover:shadow-md">
      <div className={`rounded-xl p-2.5 ${color} shrink-0`}>
        <Icon size={18} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-medium text-slate-500 truncate">{title}</p>
        <p className="mt-0.5 text-base sm:text-lg font-bold text-[#101b4d]">{value}</p>
        <p className="text-[10px] text-slate-400 truncate">{subtitle}</p>
      </div>
      <div className="ml-auto hidden xl:block whitespace-nowrap rounded-full bg-emerald-50 px-1.5 py-0.5 text-[9px] font-semibold text-emerald-600">
        ↑ Growth
      </div>
    </div>
  );
}

export default function HomePage() {
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null);

  const selectedDistrictStats = useMemo(() => {
    if (!selectedDistrict) return null;
    return getLocalDistrictData(selectedDistrict);
  }, [selectedDistrict]);

  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* ================= NAVBAR ================= */}
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[70px] max-w-[1500px] items-center gap-8 px-5 lg:px-10">
          {/* Logo */}
          <Link href="/" className="flex min-w-fit items-center gap-3">
            <div className="relative flex h-10 w-10 items-center justify-center">
              <div className="absolute inset-0 rotate-[-15deg] rounded-[45%] bg-gradient-to-br from-blue-600 to-blue-400" />
              <div className="relative text-white">
                <MapPin size={21} />
              </div>
            </div>

            <div>
              <h1 className="text-[17px] font-bold leading-tight text-[#101b4d]">
                Viksit Bharat 2047
              </h1>
              <p className="text-[10px] text-slate-500">
                Gujarat Demographic Dashboard
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden flex-1 items-center justify-center gap-1 lg:flex">
            {[
              { name: "Home", href: "/" },
              { name: "Dashboard", href: "/dashboard" },
              { name: "Gujarat Map", href: "/gujarat-map" },
              { name: "District Analysis", href: "/dashboard/districts" },
              { name: "Trends", href: "/dashboard" },
              { name: "AI Predictions", href: "/dashboard/ai-predictions" },
              { name: "Compare", href: "/dashboard/ai-predictions" },
              { name: "Reports", href: "/dashboard" },
            ].map((item, index) => (
              <Link
                key={item.name}
                href={item.href}
                className={`rounded-xl px-3 py-2 text-[12px] font-medium transition ${
                  index === 0
                    ? "bg-blue-50 text-blue-700 font-semibold"
                    : "text-slate-600 hover:bg-slate-50 hover:text-blue-700"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Right */}
          <div className="ml-auto flex items-center gap-2">
            <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 xl:flex">
              <Search size={16} className="text-slate-400" />
              <input
                className="w-44 bg-transparent text-xs outline-none placeholder:text-slate-400"
                placeholder="Search district or data..."
              />
            </div>

            <button
              type="button"
              className="hidden rounded-xl border border-slate-200 p-2.5 text-slate-600 hover:bg-slate-50 sm:block"
            >
              <Moon size={16} />
            </button>

            <Link
              href="/login"
              className="rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
            >
              Sign In
            </Link>
          </div>
        </div>
      </header>

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#f5f9ff] via-white to-[#eef6ff]">
        {/* Background decoration */}
        <div className="absolute -right-32 top-10 h-96 w-96 rounded-full bg-blue-200/20 blur-3xl" />
        <div className="absolute left-[-150px] top-40 h-80 w-80 rounded-full bg-cyan-200/20 blur-3xl" />

        <div className="relative mx-auto max-w-[1500px] px-5 py-8 lg:px-12 lg:py-10">
          <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            {/* Hero Content */}
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-1.5 text-xs font-semibold text-blue-700 shadow-sm">
                <BarChart3 size={15} />
                Data-Driven Insights for a Stronger Gujarat
              </div>

              <h2 className="max-w-3xl text-4xl font-extrabold leading-[1.06] tracking-[-0.035em] text-[#101b4d] md:text-5xl lg:text-[60px]">
                Viksit Bharat 2047
                <span className="block text-blue-600">
                  Gujarat
                </span>
                <span className="block text-[#101b4d]">
                  Demographic Dashboard
                </span>
              </h2>

              <p className="mt-5 max-w-2xl text-sm leading-6 text-slate-600 md:text-base md:leading-7">
                Explore Gujarat&apos;s district-wise demographic, social and
                economic indicators with interactive visualizations,
                AI-powered predictions and data-driven insights to support a
                developed Gujarat by 2047.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/dashboard"
                  className="group flex items-center gap-3 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700"
                >
                  <BarChart3 size={17} />
                  Explore Dashboard
                  <ArrowRight
                    size={16}
                    className="transition group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  href="/dashboard"
                  className="flex items-center gap-2.5 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50"
                >
                  <Play size={16} />
                  Watch Overview
                </Link>
              </div>

              {/* Trust / Coverage Badges */}
              <div className="mt-7 flex flex-wrap items-center gap-4 pt-5 border-t border-slate-200/70 text-xs">
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-100 text-blue-700 font-bold text-[10px]">✓</span>
                  <span className="font-semibold text-slate-700">33 Districts Covered</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 font-bold text-[10px]">✓</span>
                  <span className="font-semibold text-slate-700">Census 2021 & 2026 Model</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-cyan-100 text-cyan-700 font-bold text-[10px]">✓</span>
                  <span className="font-semibold text-slate-700">ML Predictions to 2047</span>
                </div>
              </div>
            </div>

            {/* Hero Map */}
            <div className="w-full flex items-center justify-center">
              <GujaratHeroMap />
            </div>
          </div>

          {/* Full-width State Demographic Summary Strip */}
          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
            <StatCard
              icon={Users}
              title="Gujarat Population"
              value="69.4 Million"
              subtitle="33 Districts Official"
              color="bg-blue-50 text-blue-600"
            />

            <StatCard
              icon={GraduationCap}
              title="Literacy Rate"
              value="75.7%"
              subtitle="State Average (33 Dists)"
              color="bg-violet-50 text-violet-600"
            />

            <StatCard
              icon={BriefcaseBusiness}
              title="Labor Participation"
              value="43.9%"
              subtitle="Avg. LFPR (33 Dists)"
              color="bg-orange-50 text-orange-600"
            />

            <StatCard
              icon={HeartPulse}
              title="Infant Mortality Rate"
              value="20.2 / 1,000"
              subtitle="Healthcare Benchmark"
              color="bg-pink-50 text-pink-600"
            />
          </div>

          {/* Gujarat visual strip */}
          <div className="relative mt-2 hidden h-16 overflow-hidden rounded-t-[50%] border-b border-slate-200/50 bg-gradient-to-t from-blue-100/50 to-transparent md:block">
            <div className="absolute bottom-0 flex w-full items-end justify-center gap-2 opacity-30">
              {Array.from({ length: 38 }).map((_, i) => (
                <div
                  key={i}
                  className="w-4 rounded-t-sm bg-slate-500"
                  style={{
                    height: `${20 + ((i * 13) % 45)}px`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= INDICATORS ================= */}
      <section className="mx-auto max-w-[1500px] px-5 py-14 lg:px-12">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <h3 className="text-3xl font-bold tracking-tight text-[#101b4d]">
              Explore Key Indicators
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Analyze Gujarat&apos;s development through demographic and
              socioeconomic indicators.
            </p>
          </div>

          <Link
            href="/dashboard"
            className="hidden items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-blue-700 hover:bg-blue-50 sm:flex"
          >
            View All Indicators
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {indicators.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                href={item.href}
                className={`group rounded-2xl border ${item.border} ${item.bg} p-5 transition duration-300 hover:-translate-y-1 hover:shadow-xl`}
              >
                <div className={`mb-6 ${item.iconClass}`}>
                  <Icon size={29} strokeWidth={2} />
                </div>

                <h4 className="font-bold text-[#101b4d]">{item.title}</h4>

                <p className="mt-2 min-h-[70px] text-xs leading-5 text-slate-600">
                  {item.description}
                </p>

                <div className="mt-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-500 shadow-sm transition group-hover:bg-blue-600 group-hover:text-white">
                  <ArrowRight size={15} />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ================= DISTRICT + AI ================= */}
      <section className="mx-auto max-w-[1500px] px-5 pb-14 lg:px-12">
        <div className="grid gap-5 lg:grid-cols-2">
          {/* District */}
          <div className="overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-[#f1f7ff] to-white p-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                <div>
                  <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-blue-700 shadow-sm">
                    <MapPin size={13} />
                    Interactive Gujarat Map
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-[#101b4d]">
                    Explore District-wise Data
                  </h3>

                  <p className="mt-1 text-xs sm:text-sm text-slate-600 max-w-md">
                    Click any district to view demographic information, compare indicators and analyze regional trends.
                  </p>
                </div>

                <Link
                  href="/gujarat-map"
                  className="inline-flex items-center gap-2 self-start sm:self-auto rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition"
                >
                  View Gujarat Map
                  <ArrowRight size={14} />
                </Link>
              </div>

              {/* Real Leaflet Map */}
              <div className="w-full overflow-hidden rounded-2xl border border-blue-100/90 shadow-sm my-2">
                <GujaratDistrictMap
                  height="440px"
                  scrollWheelZoom={false}
                  showControls={true}
                  compact={true}
                  selectedDistrict={selectedDistrict}
                  onDistrictSelect={setSelectedDistrict}
                />
              </div>
            </div>

            {/* Bottom Panel: Dynamic District Intelligence Bar OR 3 Core Stats */}
            {!selectedDistrictStats ? (
              <div className="mt-5 border-t border-blue-100/80 pt-4">
                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-2xl border border-blue-100/80 bg-white/70 p-3 shadow-xs">
                    <div className="flex items-center justify-between">
                      <p className="text-2xl font-extrabold text-blue-700">33</p>
                      <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[9px] font-semibold text-blue-600">All Covered</span>
                    </div>
                    <p className="text-xs font-semibold text-slate-700 mt-1">Districts</p>
                    <p className="text-[10px] text-slate-400">Complete GIS boundaries</p>
                  </div>

                  <div className="rounded-2xl border border-blue-100/80 bg-white/70 p-3 shadow-xs">
                    <div className="flex items-center justify-between">
                      <p className="text-2xl font-extrabold text-blue-700">6</p>
                      <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[9px] font-semibold text-blue-600">Themes</span>
                    </div>
                    <p className="text-xs font-semibold text-slate-700 mt-1">Key Indicators</p>
                    <p className="text-[10px] text-slate-400">Demographic to AI</p>
                  </div>

                  <div className="rounded-2xl border border-blue-100/80 bg-white/70 p-3 shadow-xs">
                    <div className="flex items-center justify-between">
                      <p className="text-2xl font-extrabold text-blue-700">100+</p>
                      <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[9px] font-semibold text-blue-600">2026-47</span>
                    </div>
                    <p className="text-xs font-semibold text-slate-700 mt-1">Data Metrics</p>
                    <p className="text-[10px] text-slate-400">Verified census data</p>
                  </div>
                </div>

                <p className="mt-2.5 flex items-center gap-1.5 text-[11px] text-slate-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-600 animate-pulse" />
                  Click any district on the map above to view its live demographic snapshot.
                </p>
              </div>
            ) : (
              <div className="mt-3.5 rounded-2xl border border-blue-200/90 bg-white p-3.5 shadow-sm animate-in fade-in slide-in-from-bottom-2">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-blue-600 text-white text-xs">
                      <MapPin size={12} />
                    </span>
                    <div>
                      <span className="text-[9px] font-bold uppercase tracking-wider text-blue-600">
                        Selected Gujarat District
                      </span>
                      <h4 className="text-base font-extrabold text-[#101b4d] leading-none">
                        {selectedDistrict}
                      </h4>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedDistrict(null)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-medium text-slate-600 hover:bg-slate-100 transition"
                  >
                    <X size={11} />
                    <span>Clear</span>
                  </button>
                </div>

                <div className="mt-2.5 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-2">
                    <span className="text-[9px] text-slate-400 font-medium">Population</span>
                    <p className="text-xs font-bold text-[#101b4d]">
                      {selectedDistrictStats.population?.total
                        ? selectedDistrictStats.population.total >= 1_000_000
                          ? `${(selectedDistrictStats.population.total / 1_000_000).toFixed(2)}M`
                          : `${(selectedDistrictStats.population.total / 1_000).toFixed(0)}k`
                        : "N/A"}
                    </p>
                    <span className="text-[9px] text-blue-600 font-medium">
                      {selectedDistrictStats.population?.urban && selectedDistrictStats.population?.total
                        ? `Urban: ${((selectedDistrictStats.population.urban / selectedDistrictStats.population.total) * 100).toFixed(0)}%`
                        : "Urban & Rural"}
                    </span>
                  </div>

                  <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-2">
                    <span className="text-[9px] text-slate-400 font-medium">Literacy</span>
                    <p className="text-xs font-bold text-[#101b4d]">
                      {selectedDistrictStats.education?.literacyRate !== undefined
                        ? `${selectedDistrictStats.education.literacyRate.toFixed(1)}%`
                        : "N/A"}
                    </p>
                    <span className="text-[9px] text-emerald-600 font-medium">
                      {selectedDistrictStats.education?.schoolsCount
                        ? `${selectedDistrictStats.education.schoolsCount} Schools`
                        : "Schools"}
                    </span>
                  </div>

                  <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-2">
                    <span className="text-[9px] text-slate-400 font-medium">Employment</span>
                    <p className="text-xs font-bold text-[#101b4d]">
                      {selectedDistrictStats.employment?.employmentRate !== undefined
                        ? `${selectedDistrictStats.employment.employmentRate.toFixed(1)}%`
                        : "N/A"}
                    </p>
                    <span className="text-[9px] text-orange-600 font-medium">
                      Workforce
                    </span>
                  </div>

                  <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-2">
                    <span className="text-[9px] text-slate-400 font-medium">Health (Life)</span>
                    <p className="text-xs font-bold text-[#101b4d]">
                      {selectedDistrictStats.health?.lifeExpectancy !== undefined
                        ? `${selectedDistrictStats.health.lifeExpectancy.toFixed(1)} Yrs`
                        : "N/A"}
                    </p>
                    <span className="text-[9px] text-pink-600 font-medium">
                      {selectedDistrictStats.health?.hospitalsCount
                        ? `${selectedDistrictStats.health.hospitalsCount} Hospitals`
                        : "Hospitals"}
                    </span>
                  </div>
                </div>

                <div className="mt-2.5 flex items-center gap-2">
                  <Link
                    href={`/dashboard/districts?district=${encodeURIComponent(selectedDistrict || "Ahmedabad")}`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 py-1.5 px-3 text-[11px] font-semibold text-white shadow-xs hover:bg-blue-700 transition"
                  >
                    <BarChart3 size={12} />
                    <span>View District Analysis</span>
                    <ArrowRight size={12} />
                  </Link>

                  <Link
                    href={`/dashboard/ai-predictions?district=${encodeURIComponent(selectedDistrict || "Ahmedabad")}`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 py-1.5 px-3 text-[11px] font-semibold text-blue-700 hover:bg-blue-100 transition"
                  >
                    <Sparkles size={12} />
                    <span>AI Prediction</span>
                    <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* AI */}
          <div className="overflow-hidden rounded-3xl border border-orange-100 bg-gradient-to-br from-[#fff9f1] to-white p-7">
            <div className="grid items-center gap-5 md:grid-cols-[1fr_.9fr]">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1.5 text-[11px] font-semibold text-orange-600">
                  <Sparkles size={13} />
                  AI-Powered Insights
                </div>

                <h3 className="text-3xl font-bold text-[#101b4d]">
                  Predict & Plan for 2047
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Use machine learning to analyze historical demographic data,
                  predict future trends and support data-driven planning.
                </p>

                <Link
                  href="/dashboard/ai-predictions"
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-xs font-semibold text-white shadow-lg shadow-orange-500/20 hover:bg-orange-600"
                >
                  Try AI Predictions
                  <ArrowRight size={15} />
                </Link>
              </div>

              {/* Mini chart */}
              <div className="rounded-2xl border border-orange-100 bg-white p-4 shadow-sm">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-600">
                    Population Projection
                  </span>
                  <span className="rounded-full bg-purple-50 px-2 py-1 text-[9px] font-semibold text-purple-600">
                    2031 • 8.42M
                  </span>
                </div>

                <div className="relative h-40">
                  <div className="absolute inset-x-0 bottom-5 h-px bg-slate-200" />

                  <svg
                    viewBox="0 0 420 150"
                    className="h-full w-full"
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <linearGradient
                        id="chartFill"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#8b5cf6"
                          stopOpacity="0.22"
                        />
                        <stop
                          offset="100%"
                          stopColor="#8b5cf6"
                          stopOpacity="0"
                        />
                      </linearGradient>
                    </defs>

                    <path
                      d="M10 115 L70 98 L130 88 L190 78 L250 70 L310 55 L365 37 L410 18 L410 140 L10 140 Z"
                      fill="url(#chartFill)"
                    />

                    <path
                      d="M10 115 L70 98 L130 88 L190 78 L250 70"
                      fill="none"
                      stroke="#2563eb"
                      strokeWidth="4"
                    />

                    <path
                      d="M250 70 L310 55 L365 37 L410 18"
                      fill="none"
                      stroke="#8b5cf6"
                      strokeWidth="4"
                      strokeDasharray="7 6"
                    />

                    {[
                      [10, 115],
                      [70, 98],
                      [130, 88],
                      [190, 78],
                      [250, 70],
                      [310, 55],
                      [365, 37],
                      [410, 18],
                    ].map(([x, y], index) => (
                      <circle
                        key={index}
                        cx={x}
                        cy={y}
                        r="5"
                        fill={index < 5 ? "#2563eb" : "#8b5cf6"}
                        stroke="white"
                        strokeWidth="2"
                      />
                    ))}
                  </svg>

                  <div className="absolute bottom-0 left-1/2 h-full border-l border-dashed border-slate-300" />
                </div>

                <div className="mt-2 flex justify-between text-[9px] text-slate-400">
                  <span>2001</span>
                  <span>2011</span>
                  <span>2021</span>
                  <span>2031</span>
                  <span>2047</span>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-3 rounded-xl bg-white/80 p-3">
              <div className="rounded-lg bg-yellow-50 p-2 text-yellow-600">
                <Sparkles size={17} />
              </div>

              <p className="text-xs text-slate-600">
                Generate AI-powered insights from demographic trends and
                historical data.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= BOTTOM CTA ================= */}
      <section className="border-t border-slate-100 bg-[#f8fbff]">
        <div className="mx-auto flex max-w-[1500px] flex-col items-center justify-between gap-5 px-5 py-10 text-center md:flex-row md:text-left lg:px-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
              Viksit Bharat 2047
            </p>

            <h3 className="mt-1 text-2xl font-bold text-[#101b4d]">
              Data today for a better Gujarat tomorrow.
            </h3>
          </div>

          <Link
            href="/dashboard"
            className="flex items-center gap-2 rounded-xl bg-[#101b4d] px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Explore Dashboard
            <ChevronRight size={17} />
          </Link>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-3 px-5 py-6 text-xs text-slate-500 md:flex-row md:items-center md:justify-between lg:px-12">
          <p>
            © 2026 Viksit Bharat 2047 — Gujarat Demographic Dashboard
          </p>

          <div className="flex gap-5">
            <Link href="/dashboard" className="hover:text-blue-600">
              About
            </Link>
            <Link href="/dashboard" className="hover:text-blue-600">
              Data Sources
            </Link>
            <Link href="/dashboard" className="hover:text-blue-600">
              Privacy
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
