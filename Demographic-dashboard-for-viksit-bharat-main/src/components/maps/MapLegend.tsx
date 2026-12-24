"use client";

import React from "react";
import {
  INDICATORS,
  IndicatorType,
  LegendStep,
  NO_DATA_COLOR
} from "@/lib/map/districtColors";

interface MapLegendProps {
  indicator: IndicatorType;
  steps: LegendStep[];
  className?: string;
  horizontal?: boolean;
}

export function MapLegend({
  indicator,
  steps,
  className = "",
  horizontal = false
}: MapLegendProps) {
  const meta = INDICATORS[indicator];

  return (
    <div
      className={`rounded-2xl border border-slate-200/80 bg-white/95 p-3.5 shadow-lg backdrop-blur-md ${className}`}
    >
      <div className="mb-2 flex items-center justify-between gap-2 border-b border-slate-100 pb-1.5">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
            {meta.shortLabel}
          </span>
          <span className="ml-1 text-[10px] text-slate-400">
            ({meta.unit})
          </span>
        </div>
        <span className="rounded-md bg-blue-50 px-1.5 py-0.5 text-[9px] font-semibold text-blue-700">
          Choropleth
        </span>
      </div>

      {horizontal ? (
        <div className="flex flex-col gap-1.5">
          <div className="flex h-3 w-full overflow-hidden rounded">
            {steps.map((step, idx) => (
              <div
                key={idx}
                className="flex-1 transition-colors"
                style={{ backgroundColor: step.color }}
                title={step.label}
              />
            ))}
          </div>
          <div className="flex justify-between text-[10px] font-semibold text-slate-500">
            <span>Low</span>
            <span>Medium</span>
            <span>High</span>
          </div>
        </div>
      ) : (
        <div className="space-y-1.5">
          {steps.map((step, idx) => (
            <div key={idx} className="flex items-center gap-2 text-xs">
              <span
                className="h-3 w-4 shrink-0 rounded-sm shadow-inner"
                style={{ backgroundColor: step.color }}
              />
              <span className="text-[11px] font-medium text-slate-600">
                {step.label}
              </span>
            </div>
          ))}

          <div className="flex items-center gap-2 pt-1 border-t border-slate-100 text-xs">
            <span
              className="h-3 w-4 shrink-0 rounded-sm border border-slate-300"
              style={{ backgroundColor: NO_DATA_COLOR }}
            />
            <span className="text-[10px] text-slate-400">
              Data unavailable
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
