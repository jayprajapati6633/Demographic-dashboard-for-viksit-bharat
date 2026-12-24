"use client";

import React from "react";
import Link from "next/link";
import {
  Users,
  GraduationCap,
  BriefcaseBusiness,
  HeartPulse,
  Building2,
  TrendingUp,
  BarChart3,
  Check,
  Plus,
  X
} from "lucide-react";
import { DistrictStats } from "@/lib/map/mapUtils";

interface DistrictPopupProps {
  stats: DistrictStats | null;
  districtName: string;
  comparisonList?: string[];
  onToggleCompare?: (district: string) => void;
  onClose?: () => void;
  inCard?: boolean;
  compact?: boolean;
}

export function DistrictPopupContent({
  stats,
  districtName,
  comparisonList = [],
  onToggleCompare,
  onClose,
  inCard = false,
  compact = false,
}: DistrictPopupProps) {
  const isCompared = comparisonList.includes(districtName);
  const canCompare = comparisonList.length < 3 || isCompared;

  const population = stats?.population?.total
    ? stats.population.total >= 1_000_000
      ? `${(stats.population.total / 1_000_000).toFixed(2)}M`
      : `${(stats.population.total / 1_000).toFixed(0)}k`
    : "Data unavailable";

  const literacy = stats?.education?.literacyRate
    ? `${stats.education.literacyRate.toFixed(1)}%`
    : "Data unavailable";

  const employment = stats?.employment?.employmentRate
    ? `${stats.employment.employmentRate.toFixed(1)}%`
    : "Data unavailable";

  const schools = stats?.education?.schoolsCount
    ? `${stats.education.schoolsCount.toLocaleString()} Schools`
    : "Data unavailable";

  const lifeExpectancy = stats?.health?.lifeExpectancy
    ? `${stats.health.lifeExpectancy.toFixed(1)} Yrs`
    : "Data unavailable";

  const urbanization = stats?.urbanizationRate
    ? `${stats.urbanizationRate.toFixed(1)}% Urban`
    : "Data unavailable";

  if (compact) {
    return (
      <div className="p-3 text-slate-800">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-1.5 mb-2">
          <div>
            <span className="text-[9px] font-bold text-blue-600 uppercase tracking-wider">
              Selected District
            </span>
            <h3 className="text-sm font-extrabold text-[#101b4d] leading-none mt-0.5">
              {districtName}
            </h3>
          </div>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition"
              aria-label="Close"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* 4 Key Metrics */}
        <div className="grid grid-cols-2 gap-1.5 text-xs mb-2.5">
          <div className="rounded-lg border border-slate-100 bg-slate-50/80 p-1.5">
            <span className="text-[9px] text-slate-400 block font-medium">Population</span>
            <span className="font-bold text-[#101b4d] text-xs truncate block">{population}</span>
          </div>
          <div className="rounded-lg border border-slate-100 bg-slate-50/80 p-1.5">
            <span className="text-[9px] text-slate-400 block font-medium">Literacy</span>
            <span className="font-bold text-[#101b4d] text-xs truncate block">{literacy}</span>
          </div>
          <div className="rounded-lg border border-slate-100 bg-slate-50/80 p-1.5">
            <span className="text-[9px] text-slate-400 block font-medium">Employment</span>
            <span className="font-bold text-[#101b4d] text-xs truncate block">{employment}</span>
          </div>
          <div className="rounded-lg border border-slate-100 bg-slate-50/80 p-1.5">
            <span className="text-[9px] text-slate-400 block font-medium">Health (Life)</span>
            <span className="font-bold text-[#101b4d] text-xs truncate block">{lifeExpectancy}</span>
          </div>
        </div>

        {/* Action Buttons in Single Row */}
        <div className="flex items-center gap-1.5">
          <Link
            href={`/dashboard/districts?district=${encodeURIComponent(districtName)}`}
            className="flex-1 flex items-center justify-center gap-1 rounded-xl bg-blue-600 py-1.5 px-2 text-[11px] font-semibold text-white shadow-xs hover:bg-blue-700 transition"
          >
            <BarChart3 size={11} />
            <span>Analysis</span>
          </Link>

          <Link
            href={`/dashboard/ai-predictions?district=${encodeURIComponent(districtName)}`}
            className="flex-1 flex items-center justify-center gap-1 rounded-xl border border-blue-200 bg-blue-50 py-1.5 px-2 text-[11px] font-semibold text-blue-700 hover:bg-blue-100 transition"
          >
            <TrendingUp size={11} />
            <span>AI Model</span>
          </Link>

          {onToggleCompare && (
            <button
              type="button"
              onClick={() => onToggleCompare(districtName)}
              disabled={!canCompare}
              className={`flex items-center justify-center rounded-xl p-1.5 text-xs transition border ${
                isCompared
                  ? "bg-emerald-50 border-emerald-300 text-emerald-700"
                  : canCompare
                  ? "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  : "border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed"
              }`}
              title={isCompared ? "Remove comparison" : "Add to comparison"}
            >
              {isCompared ? <Check size={13} /> : <Plus size={13} />}
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`text-slate-800 ${inCard ? "p-5" : "p-1 max-w-[290px]"}`}>
      {/* Header */}
      <div className="flex items-start justify-between border-b border-slate-100 pb-2 mb-3">
        <div>
          <span className="text-[10px] font-semibold text-blue-600 uppercase tracking-wider">
            Gujarat District
          </span>
          <h3 className="text-lg font-bold text-[#101b4d] leading-snug">
            {districtName}
          </h3>
        </div>
        {onClose && inCard && (
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition"
            aria-label="Close"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-2 text-xs mb-4">
        {/* Population */}
        <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-2">
          <div className="flex items-center gap-1.5 text-slate-500 mb-1">
            <Users size={12} className="text-blue-600" />
            <span className="text-[10px] font-medium">Population</span>
          </div>
          <p className="font-bold text-slate-900 text-xs truncate">
            {population}
          </p>
        </div>

        {/* Literacy */}
        <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-2">
          <div className="flex items-center gap-1.5 text-slate-500 mb-1">
            <GraduationCap size={12} className="text-emerald-600" />
            <span className="text-[10px] font-medium">Literacy</span>
          </div>
          <p className="font-bold text-slate-900 text-xs truncate">
            {literacy}
          </p>
        </div>

        {/* Employment */}
        <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-2">
          <div className="flex items-center gap-1.5 text-slate-500 mb-1">
            <BriefcaseBusiness size={12} className="text-orange-600" />
            <span className="text-[10px] font-medium">Employment</span>
          </div>
          <p className="font-bold text-slate-900 text-xs truncate">
            {employment}
          </p>
        </div>

        {/* Education */}
        <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-2">
          <div className="flex items-center gap-1.5 text-slate-500 mb-1">
            <Building2 size={12} className="text-indigo-600" />
            <span className="text-[10px] font-medium">Education</span>
          </div>
          <p className="font-bold text-slate-900 text-xs truncate">
            {schools}
          </p>
        </div>

        {/* Health */}
        <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-2">
          <div className="flex items-center gap-1.5 text-slate-500 mb-1">
            <HeartPulse size={12} className="text-pink-600" />
            <span className="text-[10px] font-medium">Health (Life Exp.)</span>
          </div>
          <p className="font-bold text-slate-900 text-xs truncate">
            {lifeExpectancy}
          </p>
        </div>

        {/* Urbanization */}
        <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-2">
          <div className="flex items-center gap-1.5 text-slate-500 mb-1">
            <Building2 size={12} className="text-cyan-600" />
            <span className="text-[10px] font-medium">Urbanization</span>
          </div>
          <p className="font-bold text-slate-900 text-xs truncate">
            {urbanization}
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-1.5">
        <Link
          href={`/dashboard/districts?district=${encodeURIComponent(districtName)}`}
          className="flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 py-2 px-3 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          <BarChart3 size={13} />
          <span>View District Analysis</span>
        </Link>

        <Link
          href={`/dashboard/ai-predictions?district=${encodeURIComponent(districtName)}`}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 py-2 px-3 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
        >
          <TrendingUp size={13} />
          <span>AI Prediction</span>
        </Link>

        {onToggleCompare && (
          <button
            type="button"
            onClick={() => onToggleCompare(districtName)}
            disabled={!canCompare}
            className={`flex items-center justify-center gap-1.5 rounded-xl py-2 px-3 text-xs font-medium transition border ${
              isCompared
                ? "bg-emerald-50 border-emerald-300 text-emerald-700"
                : canCompare
                ? "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                : "border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed"
            }`}
          >
            {isCompared ? (
              <>
                <Check size={13} />
                <span>Added to Comparison</span>
              </>
            ) : (
              <>
                <Plus size={13} />
                <span>Add to Comparison</span>
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
