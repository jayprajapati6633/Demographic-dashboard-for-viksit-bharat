"use client";

import React, { useState, useEffect, useMemo, useRef, useCallback } from "react";
import Link from "next/link";
import {
  MapContainer,
  TileLayer,
  GeoJSON as LeafletGeoJSON,
  useMap
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L, { Layer, PathOptions } from "leaflet";
import {
  computeQuantileBreaks,
  getColorForValue,
  getLegendSteps,
  formatValueForIndicator,
  INDICATORS,
  IndicatorType
} from "@/lib/map/districtColors";
import {
  fetchAllDistrictsData,
  fetchGujaratGeoJson,
  normalizeDistrictName,
  extractDistrictMetric,
  DistrictStats
} from "@/lib/map/mapUtils";
import { IndicatorSelector } from "./IndicatorSelector";
import { MapLegend } from "./MapLegend";
import { DistrictPopupContent } from "./DistrictPopup";
import {
  ArrowRight,
  Maximize2,
  Minimize2,
  RefreshCw,
  Scale,
  Sparkles,
  X
} from "lucide-react";

interface GujaratDistrictMapProps {
  height?: string;
  scrollWheelZoom?: boolean;
  showControls?: boolean;
  showSidebar?: boolean;
  compact?: boolean;
  initialIndicator?: IndicatorType;
  selectedDistrict?: string | null;
  className?: string;
  onDistrictSelect?: (districtName: string | null) => void;
}

// Helper to fit bounds to Gujarat on initial load
function MapBoundsController({
  geoData,
  onReset
}: {
  geoData: GeoJSON.FeatureCollection | null;
  onReset?: (resetFn: () => void) => void;
}) {
  const map = useMap();

  const resetView = useCallback(() => {
    if (geoData && geoData.features && geoData.features.length > 0) {
      try {
        const geoLayer = L.geoJSON(geoData);
        const bounds = geoLayer.getBounds();
        if (bounds.isValid()) {
          map.invalidateSize();
          map.fitBounds(bounds, { padding: [16, 16], maxZoom: 7.5 });
          return;
        }
      } catch {
        // Fallback
      }
    }
    map.invalidateSize();
    map.setView([22.35, 71.7], 7);
  }, [geoData, map]);

  useEffect(() => {
    resetView();
    const t1 = setTimeout(resetView, 120);
    const t2 = setTimeout(resetView, 350);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [resetView]);

  useEffect(() => {
    if (onReset) {
      onReset(resetView);
    }
  }, [onReset, resetView]);

  return null;
}

export default function GujaratDistrictMap({
  height = "600px",
  scrollWheelZoom = false,
  showControls = true,
  showSidebar = false,
  compact = false,
  initialIndicator = "population",
  selectedDistrict: propSelectedDistrict,
  className = "",
  onDistrictSelect
}: GujaratDistrictMapProps) {
  const [mounted, setMounted] = useState<boolean>(false);
  const [indicator, setIndicator] = useState<IndicatorType>(initialIndicator);
  const [geoData, setGeoData] = useState<GeoJSON.FeatureCollection | null>(null);
  const [districtsMap, setDistrictsMap] = useState<Map<string, DistrictStats>>(
    new Map()
  );
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Selected district & comparison list - default to null so map is completely unobstructed
  const [internalSelectedDistrict, setInternalSelectedDistrict] = useState<string | null>(null);
  const activeSelectedDistrict =
    propSelectedDistrict !== undefined
      ? propSelectedDistrict
      : internalSelectedDistrict;

  const [comparisonList, setComparisonList] = useState<string[]>([]);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const resetMapRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Fetch GeoJSON and district demographics
  useEffect(() => {
    let isCancelled = false;

    async function loadData() {
      try {
        setLoading(true);
        setError(null);

        const [geo, dataMap] = await Promise.all([
          fetchGujaratGeoJson(),
          fetchAllDistrictsData()
        ]);

        if (!isCancelled) {
          setGeoData(geo);
          setDistrictsMap(dataMap);
        }
      } catch (err: unknown) {
        if (!isCancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to load Gujarat map data."
          );
        }
      } finally {
        if (!isCancelled) {
          setLoading(false);
        }
      }
    }

    loadData();

    return () => {
      isCancelled = true;
    };
  }, []);

  // Compute breaks dynamically based on current indicator
  const breaks = useMemo(() => {
    const values: number[] = [];
    districtsMap.forEach((stats) => {
      const val = extractDistrictMetric(stats, indicator);
      if (val !== null && typeof val === "number" && !isNaN(val)) {
        values.push(val);
      }
    });
    return computeQuantileBreaks(values);
  }, [districtsMap, indicator]);

  const legendSteps = useMemo(() => {
    return getLegendSteps(breaks, indicator);
  }, [breaks, indicator]);

  // Comparison handler
  const handleToggleCompare = useCallback((districtName: string) => {
    setComparisonList((prev) => {
      if (prev.includes(districtName)) {
        return prev.filter((d) => d !== districtName);
      }
      if (prev.length >= 3) {
        return prev;
      }
      return [...prev, districtName];
    });
  }, []);

  // District click handler
  const handleDistrictClick = useCallback(
    (name: string) => {
      const norm = normalizeDistrictName(name);
      const next =
        activeSelectedDistrict?.toLowerCase() === norm.toLowerCase()
          ? null
          : norm;
      setInternalSelectedDistrict(next);
      if (onDistrictSelect) {
        onDistrictSelect(next);
      }
    },
    [activeSelectedDistrict, onDistrictSelect]
  );

  // Selected district statistics
  const currentStats = useMemo(() => {
    if (!activeSelectedDistrict) return null;
    return (
      districtsMap.get(normalizeDistrictName(activeSelectedDistrict).toLowerCase()) ??
      null
    );
  }, [activeSelectedDistrict, districtsMap]);

  // Leaflet polygon style generator
  const getFeatureStyle = useCallback(
    (feature: GeoJSON.Feature | undefined): PathOptions => {
      if (!feature || !feature.properties) {
        return {
          fillColor: "#3b82f6",
          weight: 1.5,
          opacity: 1,
          color: "#ffffff",
          fillOpacity: 0.65
        };
      }

      const rawName: string =
        feature.properties.district ||
        feature.properties.DISTRICT ||
        feature.properties.dtname ||
        feature.properties.NAME ||
        "";

      const normalized = normalizeDistrictName(rawName);
      const stats = districtsMap.get(normalized.toLowerCase());
      const val = extractDistrictMetric(stats, indicator);
      const fillColor = getColorForValue(val, breaks);

      const isSelected =
        activeSelectedDistrict &&
        normalized.toLowerCase() === activeSelectedDistrict.toLowerCase();

      return {
        fillColor,
        weight: isSelected ? 3.5 : 1.5,
        opacity: 1,
        color: isSelected ? "#0f172a" : "#ffffff",
        fillOpacity: isSelected ? 0.95 : 0.72
      };
    },
    [districtsMap, indicator, breaks, activeSelectedDistrict]
  );

  // Leaflet feature interaction binder
  const onEachFeature = useCallback(
    (feature: GeoJSON.Feature, layer: Layer) => {
      const rawName: string =
        feature.properties?.district ||
        feature.properties?.DISTRICT ||
        feature.properties?.dtname ||
        feature.properties?.NAME ||
        "Unknown District";

      const normalized = normalizeDistrictName(rawName);
      const stats = districtsMap.get(normalized.toLowerCase());
      const val = extractDistrictMetric(stats, indicator);
      const formatted = formatValueForIndicator(val, indicator);
      const indicatorLabel = INDICATORS[indicator].shortLabel;

      // Bind interactive tooltip
      layer.bindTooltip(
        `<div class="font-sans px-1.5 py-1 text-left">
          <div class="flex items-center gap-1.5 mb-0.5">
            <span class="inline-block w-2 h-2 rounded-full bg-blue-600"></span>
            <span class="font-bold text-slate-900 text-xs">${normalized}</span>
          </div>
          <div class="text-[11px] text-blue-700 font-semibold">${indicatorLabel}: ${formatted}</div>
          <div class="text-[9px] text-slate-400 mt-0.5">Click to inspect district</div>
        </div>`,
        {
          sticky: true,
          direction: "auto",
          className: "leaflet-district-tooltip"
        }
      );

      // Event listeners
      layer.on({
        mouseover: (e) => {
          const l = e.target;
          l.setStyle({
            weight: 2.5,
            color: "#1e3a8a",
            fillOpacity: 0.92
          });
          if (!L.Browser.ie && !L.Browser.opera && !L.Browser.edge) {
            l.bringToFront();
          }
        },
        mouseout: (e) => {
          const l = e.target;
          const isSelected =
            activeSelectedDistrict &&
            normalized.toLowerCase() === activeSelectedDistrict.toLowerCase();

          l.setStyle({
            weight: isSelected ? 3.5 : 1.5,
            color: isSelected ? "#0f172a" : "#ffffff",
            fillOpacity: isSelected ? 0.95 : 0.72
          });
        },
        click: () => {
          handleDistrictClick(normalized);
        }
      });
    },
    [districtsMap, indicator, activeSelectedDistrict, handleDistrictClick]
  );

  // Toggle fullscreen
  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().then(() => setIsFullscreen(true));
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false));
    }
  };

  if (!mounted) {
    return (
      <div
        style={{ height }}
        className="w-full flex flex-col items-center justify-center bg-slate-50/80 rounded-2xl border border-slate-200 animate-pulse text-slate-400 gap-3"
      >
        <div className="h-10 w-10 rounded-full border-2 border-blue-600 border-t-transparent animate-spin" />
        <p className="text-xs font-semibold text-slate-600">
          Loading Gujarat Map...
        </p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_10px_35px_rgba(15,23,42,0.05)] ${
        isFullscreen ? "h-screen w-screen rounded-none z-[9999]" : ""
      } ${className}`}
    >
      {/* Top Controls Bar */}
      {showControls && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-white/95 px-4 py-3 backdrop-blur-sm z-10">
          <IndicatorSelector
            selected={indicator}
            onChange={setIndicator}
            compact={compact}
          />

          <div className="flex items-center gap-1.5 ml-auto">
            {resetMapRef.current && (
              <button
                type="button"
                onClick={() => resetMapRef.current?.()}
                title="Reset Map View"
                className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition"
              >
                <RefreshCw size={14} />
              </button>
            )}

            <button
              type="button"
              onClick={toggleFullscreen}
              title={isFullscreen ? "Exit Fullscreen" : "Fullscreen Map"}
              className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition"
            >
              {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            </button>
          </div>
        </div>
      )}

      {/* Main Map View Area */}
      <div className="relative flex-1" style={{ minHeight: height }}>
        {loading ? (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm gap-3">
            <div className="h-8 w-8 rounded-full border-2 border-blue-600 border-t-transparent animate-spin" />
            <p className="text-xs font-semibold text-slate-600">
              Loading district data & boundaries...
            </p>
          </div>
        ) : error ? (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-red-50/90 p-6 text-center gap-2">
            <p className="text-sm font-bold text-red-700">
              District data is currently unavailable
            </p>
            <p className="text-xs text-red-500 max-w-sm">{error}</p>
          </div>
        ) : null}

        <MapContainer
          center={[22.35, 71.7]}
          zoom={7}
          minZoom={6}
          maxZoom={10}
          maxBounds={[
            [19.8, 67.5],
            [24.9, 74.8]
          ]}
          maxBoundsViscosity={0.8}
          style={{ height: "100%", width: "100%", minHeight: height }}
          scrollWheelZoom={scrollWheelZoom}
          className="z-0"
        >
          <TileLayer
            attribution='Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ'
            url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}"
            maxZoom={12}
            minZoom={5}
          />

          {geoData && (
            <>
              <LeafletGeoJSON
                key={`gujarat-geojson-${indicator}`}
                data={geoData}
                style={getFeatureStyle}
                onEachFeature={onEachFeature}
              />
              <MapBoundsController
                geoData={geoData}
                onReset={(fn) => {
                  resetMapRef.current = fn;
                }}
              />
            </>
          )}
        </MapContainer>

        {/* Subtle Guide Pill when no district is clicked */}
        {!activeSelectedDistrict && (
          <div className="absolute top-3 left-1/2 -translate-x-1/2 z-[400] pointer-events-none">
            <span className="rounded-full bg-white/95 border border-slate-200/90 px-3.5 py-1 text-[11px] font-semibold text-slate-700 shadow-md backdrop-blur-xs flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600 animate-pulse" />
              Click any district to view demographics
            </span>
          </div>
        )}

        {/* Legend Overlay */}
        <div className={`absolute bottom-3 left-3 z-[400] ${compact ? "max-w-[170px]" : "max-w-[240px]"}`}>
          <MapLegend indicator={indicator} steps={legendSteps} horizontal={compact} />
        </div>

        {/* In compact mode (when not in fullscreen), show a non-intrusive floating pill that never blocks Gujarat */}
        {activeSelectedDistrict && compact && !isFullscreen && (
          <div className="absolute top-3 right-3 z-[400] flex items-center gap-2 rounded-xl bg-white/95 py-1.5 px-3 shadow-lg border border-blue-200/90 backdrop-blur-md animate-in fade-in zoom-in-95">
            <div className="flex items-center gap-1.5">
              <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
              <span className="text-xs font-bold text-[#101b4d]">{activeSelectedDistrict}</span>
              {currentStats?.population?.total && (
                <span className="text-[10px] text-blue-600 font-semibold bg-blue-50 px-1.5 py-0.5 rounded-md">
                  {currentStats.population.total >= 1_000_000 
                    ? `${(currentStats.population.total / 1_000_000).toFixed(2)}M` 
                    : `${(currentStats.population.total / 1_000).toFixed(0)}k`}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => {
                setInternalSelectedDistrict(null);
                onDistrictSelect?.(null);
              }}
              className="rounded-lg p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition"
              title="Clear selection"
            >
              <X size={13} />
            </button>
          </div>
        )}

        {/* Floating Detailed District Card (Shown when NOT compact, OR when in Fullscreen mode) */}
        {activeSelectedDistrict && (!compact || isFullscreen) && !showSidebar && (
          <div className="absolute right-4 top-4 z-[400] max-w-[310px] w-full bg-white/95 rounded-2xl shadow-xl border border-slate-200/90 backdrop-blur-md overflow-hidden transition-all duration-300 animate-in fade-in zoom-in-95">
            <DistrictPopupContent
              stats={currentStats}
              districtName={activeSelectedDistrict}
              comparisonList={comparisonList}
              onToggleCompare={handleToggleCompare}
              onClose={() => {
                setInternalSelectedDistrict(null);
                onDistrictSelect?.(null);
              }}
              inCard
              compact={false}
            />
          </div>
        )}
      </div>

      {/* Comparison Drawer / Floating Bar */}
      {comparisonList.length > 0 && (
        <div className="border-t border-blue-100 bg-gradient-to-r from-blue-50 to-indigo-50 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 z-10">
          <div className="flex items-center gap-2">
            <Scale size={15} className="text-blue-600" />
            <span className="text-xs font-bold text-slate-800">
              Comparison ({comparisonList.length}/3):
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {comparisonList.map((dist) => (
                <span
                  key={dist}
                  className="inline-flex items-center gap-1 rounded-lg bg-white border border-blue-200 px-2 py-0.5 text-xs font-semibold text-blue-800 shadow-xs"
                >
                  {dist}
                  <button
                    type="button"
                    onClick={() => handleToggleCompare(dist)}
                    className="hover:text-red-500"
                    title={`Remove ${dist}`}
                  >
                    <X size={12} />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={`/dashboard/ai-predictions?district=${encodeURIComponent(
                comparisonList[0]
              )}`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-blue-700 transition"
            >
              <Sparkles size={13} />
              <span>Compare in AI Model</span>
              <ArrowRight size={13} />
            </Link>
            <button
              type="button"
              onClick={() => setComparisonList([])}
              className="text-xs text-slate-500 hover:text-slate-800 underline px-1"
            >
              Clear
            </button>
          </div>
        </div>
      )}

      {/* Global CSS for Leaflet Tooltips */}
      <style jsx global>{`
        .leaflet-district-tooltip {
          background-color: rgba(255, 255, 255, 0.95) !important;
          border: 1px solid #cbd5e1 !important;
          border-radius: 0.75rem !important;
          box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1) !important;
          padding: 6px 10px !important;
        }
        .leaflet-district-tooltip:before {
          border-top-color: rgba(255, 255, 255, 0.95) !important;
        }
      `}</style>
    </div>
  );
}
