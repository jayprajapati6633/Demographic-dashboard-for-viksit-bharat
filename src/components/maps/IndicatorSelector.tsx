"use client";

import React from "react";
import { INDICATORS, IndicatorType } from "@/lib/map/districtColors";
import {
  Users,
  GraduationCap,
  BriefcaseBusiness,
  Building2,
  HeartPulse,
  BookOpen,
  ChevronDown
} from "lucide-react";

interface IndicatorSelectorProps {
  selected: IndicatorType;
  onChange: (indicator: IndicatorType) => void;
  className?: string;
  compact?: boolean;
}

const INDICATOR_ICONS: Record<IndicatorType, React.ElementType> = {
  population: Users,
  literacy: GraduationCap,
  employment: BriefcaseBusiness,
  education: BookOpen,
  health: HeartPulse,
  urbanization: Building2,
};

export function IndicatorSelector({
  selected,
  onChange,
  className = "",
  compact = false,
}: IndicatorSelectorProps) {
  const currentMeta = INDICATORS[selected];
  const Icon = INDICATOR_ICONS[selected];

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <div className="flex items-center gap-2">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
          Indicator:
        </span>
      </div>

      {/* Dropdown for compact views or mobile */}
      <div className="relative inline-block">
        <select
          aria-label="Select Demographic Indicator"
          value={selected}
          onChange={(e) => onChange(e.target.value as IndicatorType)}
          className="appearance-none cursor-pointer rounded-xl border border-blue-200 bg-white px-4 py-2 pr-9 text-xs font-bold text-blue-900 shadow-sm transition hover:border-blue-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        >
          {Object.values(INDICATORS).map((ind) => (
            <option key={ind.key} value={ind.key}>
              {ind.label} ({ind.unit})
            </option>
          ))}
        </select>
        <ChevronDown
          size={14}
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-blue-600"
        />
      </div>

      {/* Pill buttons for desktop if not compact */}
      {!compact && (
        <div className="hidden items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50/70 p-1 sm:flex">
          {Object.values(INDICATORS).map((ind) => {
            const IndIcon = INDICATOR_ICONS[ind.key];
            const isActive = selected === ind.key;
            return (
              <button
                key={ind.key}
                type="button"
                onClick={() => onChange(ind.key)}
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                  isActive
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-slate-600 hover:bg-white hover:text-blue-700"
                }`}
                title={ind.description}
              >
                <IndIcon size={13} />
                <span>{ind.shortLabel}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
