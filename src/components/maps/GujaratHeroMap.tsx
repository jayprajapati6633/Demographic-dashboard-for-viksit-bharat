"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { GUJARAT_SVG_DISTRICTS } from "@/lib/map/gujaratSvgPaths";
import { getLocalDistrictData } from "@/lib/map/mapUtils";
import {
  MapPin,
  TrendingUp,
  Sparkles,
  ArrowRight,
  Layers,
  Map as MapIcon
} from "lucide-react";

// Dynamically import Leaflet map for the GIS toggle option
const GujaratDistrictMap = dynamic(
  () => import("@/components/maps/GujaratDistrictMap"),
  {
    ssr: false,
    loading: () => (
      <div className="h-[430px] w-full flex flex-col items-center justify-center bg-white/70 rounded-3xl border border-blue-100 animate-pulse text-slate-400 gap-2">
        <div className="h-8 w-8 rounded-full border-2 border-blue-600 border-t-transparent animate-spin" />
        <p className="text-xs font-semibold text-blue-900">
          Loading Leaflet GIS Map...
        </p>
      </div>
    ),
  }
);

// Strategic economic & administrative hubs for pulsing radar markers
const MAJOR_HUBS = [
  { name: "Gandhinagar", label: "Gandhinagar", x: 420.8, y: 169.6, dx: 8, dy: -8, population: "1.81M", desc: "State Capital" },
  { name: "Ahmedabad", label: "Ahmedabad", x: 383.6, y: 209.9, dx: -74, dy: 4, population: "9.18M", desc: "Commercial Hub" },
  { name: "Surat", label: "Surat", x: 458.4, y: 365.3, dx: 8, dy: 4, population: "8.12M", desc: "Economic Core" },
  { name: "Vadodara", label: "Vadodara", x: 470.4, y: 266.9, dx: 8, dy: -4, population: "4.21M", desc: "Industrial Center" },
  { name: "Rajkot", label: "Rajkot", x: 256.9, y: 283.0, dx: -45, dy: -10, population: "3.80M", desc: "Saurashtra Hub" },
];

export function GujaratHeroMap() {
  const [activeDistrict, setActiveDistrict] = useState<string>("Ahmedabad");
  const [hoveredHub, setHoveredHub] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"vector" | "leaflet">("vector");

  // Fetch verified stats for the currently active/hovered district
  const currentStats = useMemo(() => {
    return getLocalDistrictData(activeDistrict);
  }, [activeDistrict]);

  const popFormatted = currentStats?.population?.total
    ? currentStats.population.total >= 1_000_000
      ? `${(currentStats.population.total / 1_000_000).toFixed(2)}M`
      : `${(currentStats.population.total / 1_000).toFixed(0)}k`
    : "7.21M";

  const litFormatted = currentStats?.education?.literacyRate
    ? `${currentStats.education.literacyRate.toFixed(1)}%`
    : "89.5%";

  const empFormatted = currentStats?.employment?.employmentRate
    ? `${currentStats.employment.employmentRate.toFixed(1)}%`
    : "49.6%";

  return (
    <div className="relative w-full rounded-3xl border border-blue-100/90 bg-gradient-to-br from-blue-50/40 via-white to-sky-50/50 p-4 shadow-[0_12px_45px_rgba(37,99,235,0.08)] backdrop-blur-md">
      {/* Top Header Strip with View Switcher & Live District Badge */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-2 px-2 z-10 relative">
        {/* View Switcher Toggle */}
        <div className="flex items-center gap-1 rounded-xl border border-blue-200/80 bg-white/90 p-1 shadow-xs">
          <button
            type="button"
            onClick={() => setViewMode("vector")}
            className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
              viewMode === "vector"
                ? "bg-blue-600 text-white shadow-xs"
                : "text-slate-600 hover:text-blue-700"
            }`}
          >
            <Sparkles size={13} />
            <span>Vector View</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode("leaflet")}
            className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
              viewMode === "leaflet"
                ? "bg-blue-600 text-white shadow-xs"
                : "text-slate-600 hover:text-blue-700"
            }`}
          >
            <MapIcon size={13} />
            <span>Interactive Leaflet GIS</span>
          </button>
        </div>

        {/* Live Active District Stats Card */}
        <Link
          href={`/dashboard/districts?district=${encodeURIComponent(activeDistrict)}`}
          className="group flex items-center gap-3 rounded-2xl border border-blue-100 bg-white/95 px-4 py-2.5 shadow-md transition hover:border-blue-300 hover:shadow-lg"
          title={`Click to analyze ${activeDistrict}`}
        >
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <p className="text-xs font-bold text-[#101b4d]">
                {activeDistrict}
              </p>
            </div>
            <p className="text-[11px] font-semibold text-blue-700">
              Pop: {popFormatted} • Lit: {litFormatted}
            </p>
            <p className="text-[10px] text-slate-400">
              Emp: {empFormatted} • Click to analyze
            </p>
          </div>
          <div className="rounded-lg bg-blue-50 p-1.5 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition">
            <ArrowRight size={13} />
          </div>
        </Link>
      </div>

      {/* Map Content Area */}
      {viewMode === "leaflet" ? (
        <div className="w-full overflow-hidden rounded-2xl border border-slate-200 shadow-inner">
          <GujaratDistrictMap
            height="380px"
            scrollWheelZoom={false}
            showControls={true}
            compact={true}
            initialIndicator="population"
          />
        </div>
      ) : (
        <div className="relative flex h-[380px] w-full items-center justify-center overflow-hidden">
          {/* Ambient Glows */}
          <div className="absolute h-72 w-72 rounded-full bg-blue-300/25 blur-3xl pointer-events-none" />
          <div className="absolute right-10 bottom-10 h-60 w-60 rounded-full bg-cyan-200/30 blur-3xl pointer-events-none" />

          {/* Real Gujarat District Boundaries SVG */}
          <svg
            viewBox="0 0 600 500"
            className="h-full w-full max-h-[370px] transition-all duration-300"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              {/* Default District Fill Gradient */}
              <linearGradient id="districtBlueGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#93c5fd" />
                <stop offset="50%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#1d4ed8" />
              </linearGradient>

              {/* Hover Highlight Gradient */}
              <linearGradient id="activeDistrictGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#60a5fa" />
                <stop offset="100%" stopColor="#1e40af" />
              </linearGradient>

              {/* Outer Glow Filter */}
              <filter id="hubGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Render Every Real District Polygon */}
            <g className="transition-all duration-200">
              {GUJARAT_SVG_DISTRICTS.map((district) => {
                const isActive =
                  activeDistrict.toLowerCase() === district.name.toLowerCase();

                return (
                  <path
                    key={district.name}
                    d={district.path}
                    id={`district-path-${district.name}`}
                    fill={isActive ? "url(#activeDistrictGrad)" : "url(#districtBlueGrad)"}
                    fillOpacity={isActive ? 0.95 : 0.72}
                    stroke="#ffffff"
                    strokeWidth={isActive ? 2.5 : 1.2}
                    strokeLinejoin="round"
                    className="cursor-pointer transition-all duration-150 hover:opacity-95"
                    onMouseEnter={() => setActiveDistrict(district.name)}
                    onClick={() => setActiveDistrict(district.name)}
                  >
                    <title>{`${district.name} District`}</title>
                  </path>
                );
              })}
            </g>

            {/* Strategic Economic Hub Markers */}
            {MAJOR_HUBS.map((hub) => {
              const isSelected = activeDistrict.toLowerCase() === hub.name.toLowerCase();

              return (
                <g
                  key={hub.name}
                  className="cursor-pointer"
                  onMouseEnter={() => {
                    setActiveDistrict(hub.name);
                    setHoveredHub(hub.name);
                  }}
                  onMouseLeave={() => setHoveredHub(null)}
                  onClick={() => setActiveDistrict(hub.name)}
                >
                  {/* Outer Radar Pulse */}
                  <circle
                    cx={hub.x}
                    cy={hub.y}
                    r={isSelected ? 16 : 11}
                    fill="#3b82f6"
                    opacity={isSelected ? 0.35 : 0.2}
                    className="animate-ping"
                    style={{ transformOrigin: `${hub.x}px ${hub.y}px` }}
                  />

                  {/* Medium Halo */}
                  <circle
                    cx={hub.x}
                    cy={hub.y}
                    r={isSelected ? 9 : 6}
                    fill="#ffffff"
                    opacity={0.9}
                    filter="url(#hubGlow)"
                  />

                  {/* Core Dot */}
                  <circle
                    cx={hub.x}
                    cy={hub.y}
                    r={isSelected ? 5 : 3.5}
                    fill="#1d4ed8"
                  />

                  {/* City Label Tag */}
                  <g
                    transform={`translate(${hub.x + hub.dx}, ${hub.y + hub.dy})`}
                    className="pointer-events-none"
                  >
                    <rect
                      x="0"
                      y="-12"
                      rx="4"
                      width={hub.label.length * 6.8 + 10}
                      height="18"
                      fill="#ffffff"
                      fillOpacity="0.92"
                      stroke="#cbd5e1"
                      strokeWidth="0.8"
                    />
                    <text
                      x="5"
                      y="1"
                      fontSize="9"
                      fontWeight="700"
                      fill="#0f172a"
                      fontFamily="system-ui, -apple-system, sans-serif"
                    >
                      {hub.label}
                    </text>
                  </g>
                </g>
              );
            })}
          </svg>

          {/* Quick Helper Hint at Bottom of Vector View */}
          <div className="absolute bottom-2 left-3 flex items-center gap-1.5 text-[11px] font-medium text-slate-500 bg-white/80 px-2.5 py-1 rounded-lg backdrop-blur-xs border border-slate-100">
            <Layers size={12} className="text-blue-600" />
            <span>Real 33-district geometry • Hover any district to inspect</span>
          </div>
        </div>
      )}
    </div>
  );
}
