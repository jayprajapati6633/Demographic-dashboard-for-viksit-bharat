"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Building2,
  TrendingUp,
  MapPin,
  Home,
  ArrowUpRight,
  Sparkles,
  BarChart3,
  Percent,
} from "lucide-react";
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
} from "recharts";
import { ViksitHeaderBadge } from "@/components/layout/ViksitHeaderBadge";

const TOP_URBAN_DISTRICTS = [
  { district: "Ahmedabad", rate: 86.7, population: "8.7M", urbanPop: "7.5M" },
  { district: "Surat", rate: 81.2, population: "7.2M", urbanPop: "5.8M" },
  { district: "Vadodara", rate: 76.4, population: "4.9M", urbanPop: "3.7M" },
  { district: "Rajkot", rate: 71.3, population: "3.8M", urbanPop: "2.7M" },
  { district: "Bhavnagar", rate: 68.1, population: "2.1M", urbanPop: "1.4M" },
  { district: "Gandhinagar", rate: 43.2, population: "1.4M", urbanPop: "0.6M" },
  { district: "Jamnagar", rate: 44.9, population: "2.2M", urbanPop: "1.0M" },
  { district: "Valsad", rate: 37.2, population: "1.7M", urbanPop: "0.6M" },
];

const URBAN_GROWTH_TREND = [
  { year: "2001", rate: 37.4, urbanPop: 18.9 },
  { year: "2011", rate: 42.6, urbanPop: 25.7 },
  { year: "2021", rate: 48.2, urbanPop: 33.8 },
  { year: "2031", rate: 54.5, urbanPop: 42.7, isPredicted: true },
  { year: "2041", rate: 61.2, urbanPop: 52.8, isPredicted: true },
  { year: "2047", rate: 66.0, urbanPop: 60.8, isPredicted: true },
];

const MUNICIPAL_BREAKDOWN = [
  { name: "Mega Municipal Corp", value: 48.5, color: "#2563eb" },
  { name: "Class A & B Municipalities", value: 28.2, color: "#0d9488" },
  { name: "Census & Smart Towns", value: 15.3, color: "#8b5cf6" },
  { name: "Peri-urban Growth Centers", value: 8.0, color: "#f59e0b" },
];

export default function UrbanizationPage() {
  return (
    <div className="flex flex-col gap-6 pb-12">
      {/* Header Banner */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between border-b border-slate-200/80 pb-5">
        <div className="flex items-start gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-600 text-white shadow-md shadow-violet-600/20">
            <Building2 size={24} />
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-0.5">
              <Link href="/dashboard" className="hover:text-blue-600 transition">
                Home
              </Link>
              <span>&gt;</span>
              <span className="font-semibold text-slate-700">Urbanization</span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#101b4d]">
              Urbanization & Infrastructure
            </h1>
            <p className="mt-0.5 text-xs sm:text-sm text-slate-500">
              Metropolitan expansion, smart cities trajectory, and urban-rural demographic dynamics across Gujarat.
            </p>
          </div>
        </div>

        <div className="self-start lg:self-auto">
          <ViksitHeaderBadge />
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4.5 shadow-xs transition hover:border-violet-300 hover:shadow-md">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                <Percent size={20} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-600">State Urban Rate</p>
                <p className="text-[11px] text-slate-400 font-medium">Census 2021 Model</p>
              </div>
            </div>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 border border-emerald-200/80">
              ↑ 5.6%
            </span>
          </div>
          <div className="mt-3.5 flex items-baseline justify-between">
            <p className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-[#101b4d]">
              48.2%
            </p>
            <span className="text-[10px] font-medium text-slate-400">Target: 66% by 2047</span>
          </div>
          <p className="mt-1 text-[11px] text-slate-400 font-medium">33.8M Urban Residents</p>
        </div>

        <div className="rounded-2xl border border-slate-200/90 bg-white p-4.5 shadow-xs transition hover:border-blue-300 hover:shadow-md">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Building2 size={20} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-600">Municipal Corps</p>
                <p className="text-[11px] text-slate-400 font-medium">Tier-1 Urban Centers</p>
              </div>
            </div>
            <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-700 border border-blue-200/80">
              8 Mega
            </span>
          </div>
          <div className="mt-3.5">
            <p className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-[#101b4d]">
              162 Cities
            </p>
          </div>
          <p className="mt-1 text-[11px] text-slate-400 font-medium">Municipalities & Stat Towns</p>
        </div>

        <div className="rounded-2xl border border-slate-200/90 bg-white p-4.5 shadow-xs transition hover:border-emerald-300 hover:shadow-md">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <TrendingUp size={20} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-600">Smart City Coverage</p>
                <p className="text-[11px] text-slate-400 font-medium">Infrastructure Quality</p>
              </div>
            </div>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 border border-emerald-200/80">
              100%
            </span>
          </div>
          <div className="mt-3.5">
            <p className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-[#101b4d]">
              6 Mission Cities
            </p>
          </div>
          <p className="mt-1 text-[11px] text-slate-400 font-medium">Integrated Command Centers</p>
        </div>

        <div className="rounded-2xl border border-slate-200/90 bg-white p-4.5 shadow-xs transition hover:border-amber-300 hover:shadow-md">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <Sparkles size={20} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-600">Viksit 2047 Target</p>
                <p className="text-[11px] text-slate-400 font-medium">Urban Economy Share</p>
              </div>
            </div>
            <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-bold text-amber-700 border border-amber-200/80">
              Priority
            </span>
          </div>
          <div className="mt-3.5 flex items-baseline justify-between">
            <p className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-[#101b4d]">
              78.5%
            </p>
            <span className="text-[10px] font-medium text-slate-400">GSDP Contribution</span>
          </div>
          <p className="mt-1 text-[11px] text-slate-400 font-medium">High-tech corridor cluster</p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Urbanization Trajectory */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <TrendingUp size={18} className="text-violet-600" />
              <h2 className="text-sm font-bold text-[#101b4d]">
                Urbanization Trajectory to Viksit Bharat 2047 (%)
              </h2>
            </div>
            <span className="text-xs font-bold text-violet-700 bg-violet-50 px-2.5 py-1 rounded-lg border border-violet-200/70">
              Target: 66.0%
            </span>
          </div>

          <div className="h-[270px] w-full mt-3">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={URBAN_GROWTH_TREND}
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
                        <text x={0} y={12} textAnchor="middle" fill="#475569" fontSize={11} fontWeight={600}>
                          {payload.value}
                        </text>
                        {isPred && (
                          <text x={0} y={24} textAnchor="middle" fill="#8b5cf6" fontSize={8} fontWeight={600}>
                            (Target)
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
                  domain={[0, 80]}
                  unit="%"
                />
                <Tooltip
                  cursor={{ fill: "rgba(139, 92, 246, 0.05)" }}
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="rounded-xl border border-slate-200 bg-white p-2.5 text-xs shadow-lg">
                          <p className="font-bold text-[#101b4d]">Year {data.year}</p>
                          <p className="mt-1 text-violet-600 font-bold">Urban Rate: {data.rate}%</p>
                          <p className="text-slate-500 font-medium">Urban Population: {data.urbanPop}M</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="rate" radius={[6, 6, 0, 0]} maxBarSize={48}>
                  {URBAN_GROWTH_TREND.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.isPredicted ? "#8b5cf6" : "#2563eb"}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Urban Concentration Breakdown */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <Building2 size={18} className="text-violet-600" />
            <h2 className="text-sm font-bold text-[#101b4d]">
              Urban Population Distribution
            </h2>
          </div>

          <div className="flex items-center justify-around py-3">
            <div className="relative flex items-center justify-center h-44 w-44">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={MUNICIPAL_BREAKDOWN}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {MUNICIPAL_BREAKDOWN.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-base font-extrabold text-[#101b4d]">33.8M</span>
                <span className="text-[10px] font-medium text-slate-400">Urban Total</span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              {MUNICIPAL_BREAKDOWN.map((item) => (
                <div key={item.name} className="flex items-start gap-2">
                  <span
                    className="mt-1 h-2.5 w-2.5 rounded-sm shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <div>
                    <p className="text-xs font-semibold text-slate-700 leading-tight">
                      {item.name}
                    </p>
                    <p className="text-[11px] font-bold text-[#101b4d]">{item.value}%</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
            <span>Growth Nodes:</span>
            <span className="font-bold text-violet-700">Dholera SIR, GIFT City, DREAM City</span>
          </div>
        </div>
      </div>

      {/* Top Districts Table */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <BarChart3 size={18} className="text-blue-600" />
            <h2 className="text-base font-bold text-[#101b4d]">
              Top Urbanized Districts of Gujarat
            </h2>
          </div>
          <Link
            href="/dashboard/districts"
            className="text-xs font-semibold text-blue-600 hover:text-blue-800 transition"
          >
            All 33 Districts →
          </Link>
        </div>

        <div className="overflow-x-auto mt-2">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                <th className="py-3 px-3">District</th>
                <th className="py-3 px-3">Urban Population (%)</th>
                <th className="py-3 px-3">Total Population</th>
                <th className="py-3 px-3">Urban Population</th>
                <th className="py-3 px-3">Urban Classification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {TOP_URBAN_DISTRICTS.map((row) => (
                <tr key={row.district} className="hover:bg-violet-50/40 transition">
                  <td className="py-3 px-3 font-bold text-[#101b4d]">{row.district}</td>
                  <td className="py-3 px-3">
                    <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2 py-0.5 text-xs font-bold text-blue-700 border border-blue-200/60">
                      {row.rate}%
                    </span>
                  </td>
                  <td className="py-3 px-3 text-slate-600">{row.population}</td>
                  <td className="py-3 px-3 font-semibold text-[#101b4d]">{row.urbanPop}</td>
                  <td className="py-3 px-3 text-slate-500">
                    {row.rate > 75 ? (
                      <span className="text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                        Metropolitan Hub
                      </span>
                    ) : (
                      <span className="text-blue-700 font-semibold bg-blue-50 px-2 py-0.5 rounded-md border border-blue-200">
                        Growth Center
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
