"use client";

import { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  Search,
  Database,
  Users,
  GraduationCap,
  ArrowDownRight,
  Building2,
  HeartPulse,
  BriefcaseBusiness,
  TrendingUp,
  Sparkles,
  MapPin,
  RefreshCw,
  AlertCircle,
  ArrowRight,
  ChevronDown,
} from "lucide-react";

import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  fetchGujaratDistricts,
  GujaratDistrictRecord,
  GUJARAT_DISTRICTS_TABLE,
  FALLBACK_DISTRICTS,
} from "@/lib/districtService";
import { DataGovSyncModal } from "@/components/data-gov/DataGovSyncModal";

function MetricCard({
  icon: Icon,
  label,
  value,
  subtext,
  badge,
  colorScheme,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  subtext: string;
  badge?: string;
  colorScheme: {
    bg: string;
    text: string;
    border: string;
    iconBg: string;
  };
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border ${colorScheme.border} bg-white p-4.5 shadow-sm transition hover:shadow-md`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className={`rounded-xl p-2.5 ${colorScheme.iconBg} ${colorScheme.text}`}>
          <Icon size={19} />
        </div>
        {badge && (
          <span
            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${colorScheme.bg} ${colorScheme.text}`}
          >
            {badge}
          </span>
        )}
      </div>

      <div className="mt-3.5">
        <p className="text-xs font-medium text-slate-500">{label}</p>
        <p className="mt-1 text-2xl font-extrabold text-[#101b4d] tracking-tight">
          {value}
        </p>
        <p className="mt-1 text-[11px] text-slate-400">{subtext}</p>
      </div>
    </div>
  );
}

function DistrictsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const districtParam = searchParams.get("district");

  const [districts, setDistricts] = useState<GujaratDistrictRecord[]>(FALLBACK_DISTRICTS);
  const [selectedDistrictName, setSelectedDistrictName] = useState<string>(
    districtParam || "Ahmedabad"
  );
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [isLive, setIsLive] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch all 33 districts from live InsForge database table with try/catch safety
  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchGujaratDistricts();
      setDistricts(result.data);
      setIsLive(result.isLive);
      if (result.error) {
        setError(result.error);
      }
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Failed to load district data.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Sync state if URL query param changes
  useEffect(() => {
    if (districtParam) {
      setSelectedDistrictName(districtParam);
    }
  }, [districtParam]);

  // Current active district record
  const currentRecord = useMemo(() => {
    if (!districts.length) return null;
    const found = districts.find(
      (d) => d.district.toLowerCase() === selectedDistrictName.toLowerCase()
    );
    return found || districts[0];
  }, [districts, selectedDistrictName]);

  // Handle dropdown selection
  const handleSelectDistrict = (name: string) => {
    setSelectedDistrictName(name);
    router.replace(`/dashboard/districts?district=${encodeURIComponent(name)}`, {
      scroll: false,
    });
  };

  // Filter table by search term
  const filteredData = useMemo(() => {
    return districts.filter((d) =>
      d.district.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [districts, searchTerm]);

  return (
    <div className="flex flex-col gap-7 pb-12">
      {/* ================= PAGE HEADER & LIVE BACKEND STATUS ================= */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 pb-5">
        <div>
          <div className="mb-1.5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/70 px-3 py-1 text-xs font-semibold text-blue-700">
            <Database size={13} />
            <span>Table: {GUJARAT_DISTRICTS_TABLE}</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#101b4d]">
            Gujarat District Analysis
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Live demographic, education, and economic indicators from InsForge BaaS across all 33 districts.
          </p>
        </div>

        {/* Live InsForge Status Pill */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          {isLive ? (
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-700 shadow-xs">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>InsForge Live Connected (33 Districts)</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-700 shadow-xs">
              <AlertCircle size={14} />
              <span>Offline Fallback Active</span>
            </span>
          )}

          <DataGovSyncModal district={selectedDistrictName || "Ahmedabad"} />

          <button
            type="button"
            onClick={loadData}
            title="Refresh Data"
            disabled={loading}
            className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition disabled:opacity-50"
          >
            <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
          </button>
        </div>
      </div>

      {/* Network Alert (if any) */}
      {error && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-xs text-amber-900 flex items-start gap-2.5">
          <AlertCircle size={16} className="shrink-0 text-amber-600 mt-0.5" />
          <div className="flex-1">
            <span className="font-semibold">Notice:</span> Using verified local dataset while connecting to InsForge database ({error}).
          </div>
        </div>
      )}

      {/* ================= DISTRICT SELECTOR CONTROL ================= */}
      <div className="rounded-3xl border border-blue-100 bg-gradient-to-r from-blue-50/60 via-indigo-50/40 to-white p-5 shadow-xs">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex items-center gap-2 text-slate-700">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-600 text-white shadow-xs">
                <MapPin size={16} />
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Select District:
              </span>
            </div>

            {/* Dropdown Selector */}
            <div className="relative min-w-[260px]">
              <select
                aria-label="Select Gujarat District"
                value={currentRecord?.district || selectedDistrictName}
                onChange={(e) => handleSelectDistrict(e.target.value)}
                className="w-full appearance-none cursor-pointer rounded-2xl border border-blue-200 bg-white px-4 py-2.5 pr-10 text-sm font-bold text-[#101b4d] shadow-sm transition hover:border-blue-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              >
                {districts.map((d) => (
                  <option key={d.district} value={d.district}>
                    {d.district}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={16}
                className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-blue-600"
              />
            </div>
          </div>

          {/* Quick Major Districts Shortcuts */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-slate-400 font-medium mr-1 hidden lg:inline">
              Quick select:
            </span>
            {["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Gandhinagar"].map(
              (city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => handleSelectDistrict(city)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                    currentRecord?.district === city
                      ? "bg-blue-600 text-white shadow-xs"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:text-blue-700"
                  }`}
                >
                  {city}
                </button>
              )
            )}
          </div>
        </div>
      </div>

      {/* ================= DYNAMIC 7-METRICS GRID ================= */}
      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[...Array(7)].map((_, i) => (
            <div
              key={i}
              className="h-32 rounded-2xl border border-slate-100 bg-slate-50/80 animate-pulse"
            />
          ))}
        </div>
      ) : currentRecord ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#101b4d] flex items-center gap-2">
              <span>Demographic & Socioeconomic Profile:</span>
              <span className="text-blue-600 font-extrabold">
                {currentRecord.district}
              </span>
            </h2>

            <div className="flex items-center gap-2">
              <Link
                href={`/dashboard/ai-predictions?district=${encodeURIComponent(
                  currentRecord.district
                )}`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100 transition shadow-2xs"
              >
                <Sparkles size={13} />
                <span>AI Prediction 2047</span>
                <ArrowRight size={13} />
              </Link>

              <Link
                href="/gujarat-map"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition shadow-2xs"
              >
                <MapPin size={13} />
                <span>GIS Map</span>
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* 1. Population */}
            <MetricCard
              icon={Users}
              label="Population"
              value={`${currentRecord.population_millions} M`}
              subtext="Total district population"
              badge="Demographics"
              colorScheme={{
                bg: "bg-blue-50",
                text: "text-blue-600",
                border: "border-blue-100",
                iconBg: "bg-blue-50",
              }}
            />

            {/* 2. Literacy Rate */}
            <MetricCard
              icon={GraduationCap}
              label="Literacy Rate"
              value={`${currentRecord.literacy_rate_percent}%`}
              subtext="Persons literate aged 7+"
              badge="Education"
              colorScheme={{
                bg: "bg-emerald-50",
                text: "text-emerald-600",
                border: "border-emerald-100",
                iconBg: "bg-emerald-50",
              }}
            />

            {/* 3. School Dropout Rate */}
            <MetricCard
              icon={ArrowDownRight}
              label="School Dropout Rate"
              value={`${currentRecord.school_dropout_rate_percent}%`}
              subtext="Primary & Secondary attrition"
              badge="Retention"
              colorScheme={{
                bg: "bg-rose-50",
                text: "text-rose-600",
                border: "border-rose-100",
                iconBg: "bg-rose-50",
              }}
            />

            {/* 4. Higher Ed GER */}
            <MetricCard
              icon={Building2}
              label="Higher Ed GER"
              value={`${currentRecord.higher_ed_ger_percent}%`}
              subtext="Gross Enrollment Ratio (18-23 yrs)"
              badge="Higher Ed"
              colorScheme={{
                bg: "bg-violet-50",
                text: "text-violet-600",
                border: "border-violet-100",
                iconBg: "bg-violet-50",
              }}
            />

            {/* 5. Infant Mortality Rate */}
            <MetricCard
              icon={HeartPulse}
              label="Infant Mortality"
              value={`${currentRecord.infant_mortality_per_1000}`}
              subtext="Deaths per 1,000 live births"
              badge="Health"
              colorScheme={{
                bg: "bg-amber-50",
                text: "text-amber-600",
                border: "border-amber-100",
                iconBg: "bg-amber-50",
              }}
            />

            {/* 6. Unemployment Rate */}
            <MetricCard
              icon={BriefcaseBusiness}
              label="Unemployment Rate"
              value={`${currentRecord.unemployment_rate_percent}%`}
              subtext="Periodic Labour Force (PLFS)"
              badge="Employment"
              colorScheme={{
                bg: "bg-orange-50",
                text: "text-orange-600",
                border: "border-orange-100",
                iconBg: "bg-orange-50",
              }}
            />

            {/* 7. Labour Force Participation (LFPR) */}
            <MetricCard
              icon={TrendingUp}
              label="Labour Force (LFPR)"
              value={`${currentRecord.labour_force_participation_percent}%`}
              subtext="Economic participation rate"
              badge="Workforce"
              colorScheme={{
                bg: "bg-cyan-50",
                text: "text-cyan-600",
                border: "border-cyan-100",
                iconBg: "bg-cyan-50",
              }}
            />

            {/* Viksit Bharat 2047 Target Card */}
            <div className="relative overflow-hidden rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-600 to-indigo-700 p-4.5 text-white shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1.5 text-blue-100 text-xs font-semibold">
                  <Sparkles size={14} />
                  <span>Viksit Bharat 2047</span>
                </div>
                <h4 className="mt-2 text-lg font-bold leading-tight">
                  District Trajectory
                </h4>
                <p className="mt-1 text-[11px] text-blue-100">
                  Target: 100% literacy, &lt;1% dropout, and 60%+ LFPR by 2047.
                </p>
              </div>

              <Link
                href={`/dashboard/ai-predictions?district=${encodeURIComponent(
                  currentRecord.district
                )}`}
                className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-white/20 px-3 py-1.5 text-xs font-semibold backdrop-blur-sm hover:bg-white/30 transition self-start"
              >
                <span>Run 2047 Model</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      ) : null}

      {/* ================= ALL 33 DISTRICTS COMPARATIVE TABLE ================= */}
      <div className="mt-4 flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-xl font-bold text-[#101b4d]">
              Comparative District Master Table
            </h3>
            <p className="text-xs text-slate-500">
              Complete alphabetical records from InsForge database ({filteredData.length} of {districts.length} districts shown)
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              type="search"
              placeholder="Search by district name..."
              className="pl-9 rounded-xl border-slate-200 bg-white text-xs h-9"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
          <Table>
            <TableHeader className="bg-slate-50/80">
              <TableRow className="border-slate-200 hover:bg-transparent">
                <TableHead className="font-bold text-slate-700 text-xs">District Name</TableHead>
                <TableHead className="text-right font-bold text-slate-700 text-xs">Population</TableHead>
                <TableHead className="text-right font-bold text-slate-700 text-xs">Literacy</TableHead>
                <TableHead className="text-right font-bold text-slate-700 text-xs">Dropout</TableHead>
                <TableHead className="text-right font-bold text-slate-700 text-xs">Higher Ed GER</TableHead>
                <TableHead className="text-right font-bold text-slate-700 text-xs">Infant Mort.</TableHead>
                <TableHead className="text-right font-bold text-slate-700 text-xs">Unemployment</TableHead>
                <TableHead className="text-right font-bold text-slate-700 text-xs">LFPR</TableHead>
                <TableHead className="text-center font-bold text-slate-700 text-xs">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.map((d) => {
                const isSelected =
                  currentRecord?.district.toLowerCase() === d.district.toLowerCase();

                return (
                  <TableRow
                    key={d.district}
                    className={`transition border-slate-100 ${
                      isSelected
                        ? "bg-blue-50/70 font-semibold"
                        : "hover:bg-slate-50/60"
                    }`}
                  >
                    <TableCell className="font-bold text-[#101b4d] text-xs">
                      <div className="flex items-center gap-1.5">
                        {isSelected && (
                          <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                        )}
                        <span>{d.district}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right text-xs">
                      {d.population_millions} M
                    </TableCell>
                    <TableCell className="text-right text-xs text-emerald-700 font-medium">
                      {d.literacy_rate_percent}%
                    </TableCell>
                    <TableCell className="text-right text-xs text-rose-600">
                      {d.school_dropout_rate_percent}%
                    </TableCell>
                    <TableCell className="text-right text-xs text-violet-700">
                      {d.higher_ed_ger_percent}%
                    </TableCell>
                    <TableCell className="text-right text-xs text-amber-700">
                      {d.infant_mortality_per_1000} /1k
                    </TableCell>
                    <TableCell className="text-right text-xs text-orange-700">
                      {d.unemployment_rate_percent}%
                    </TableCell>
                    <TableCell className="text-right text-xs text-cyan-700 font-medium">
                      {d.labour_force_participation_percent}%
                    </TableCell>
                    <TableCell className="text-center">
                      <button
                        type="button"
                        onClick={() => handleSelectDistrict(d.district)}
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                          isSelected
                            ? "bg-blue-600 text-white shadow-2xs"
                            : "border border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:text-blue-700"
                        }`}
                      >
                        {isSelected ? "Active" : "Select"}
                      </button>
                    </TableCell>
                  </TableRow>
                );
              })}
              {filteredData.length === 0 && (
                <TableRow>
                  <TableCell colSpan={9} className="h-28 text-center text-slate-400 text-xs">
                    No districts match &ldquo;{searchTerm}&rdquo;
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}

export default function DistrictsModule() {
  return (
    <Suspense
      fallback={
        <div className="flex h-64 w-full flex-col items-center justify-center gap-3">
          <div className="h-9 w-9 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
          <p className="text-xs font-semibold text-slate-500">
            Loading InsForge District Data...
          </p>
        </div>
      }
    >
      <DistrictsContent />
    </Suspense>
  );
}
