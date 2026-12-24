"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  BarChart3,
  Sparkles,
  TrendingUp,
  ShieldCheck,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react"

interface AuthHeroShowcaseProps {
  className?: string
}

export function AuthHeroShowcase({ className = "" }: AuthHeroShowcaseProps) {
  const [activeImage, setActiveImage] = useState<"panoramic" | "illustrated">("panoramic")

  return (
    <div
      className={`w-full lg:w-[580px] xl:w-[620px] shrink-0 h-full max-h-[580px] rounded-3xl bg-gradient-to-b from-white/95 via-white/90 to-blue-50/75 backdrop-blur-xl border border-white/90 shadow-[0_20px_50px_-15px_rgba(30,58,138,0.08)] flex flex-col justify-between p-4 sm:p-5 xl:p-6 relative overflow-hidden ${className}`}
    >
      {/* Decorative ambient corner glows */}
      <div className="absolute -top-20 -left-20 w-52 h-52 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-52 h-52 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />

      {/* TOP: Brand Identity & Live Engine Badge */}
      <div className="flex items-center justify-between gap-3 shrink-0 relative z-10">
        <Link href="/" className="inline-flex items-center gap-2 group">
          <img
            src="/gujarat_logo.png"
            alt="Gujarat Map Silhouette"
            className="h-7 w-auto object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-xs"
          />
          <div className="flex flex-col text-left">
            <span className="text-[15px] sm:text-[16px] font-black tracking-tight text-[#101b4d] leading-none">
              Viksit Bharat 2047
            </span>
            <span className="text-[9.5px] font-semibold text-slate-500 mt-0.5 tracking-tight">
              Gujarat Demographic Intelligence Dashboard
            </span>
          </div>
        </Link>

        {/* Live Pulsating Status Indicator */}
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-50/90 border border-blue-200/80 shadow-2xs text-[9px] font-extrabold tracking-wider text-blue-700 uppercase">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-blue-600" />
          </span>
          <span>DATA DRIVEN GUJARAT</span>
        </div>
      </div>

      {/* MIDDLE: Typography & 4 Interactive Metric Widgets */}
      <div className="shrink-0 my-0.5 relative z-10">
        {/* Kicker tag */}
        <div className="flex items-center gap-2 mb-1">
          <span className="text-[9.5px] font-extrabold uppercase tracking-widest text-blue-600 bg-blue-50/80 px-2 py-0.5 rounded-md border border-blue-100">
            Vision 2047 • State Platform
          </span>
          <span className="text-[9.5px] font-semibold text-slate-400">|</span>
          <span className="text-[9.5px] font-semibold text-slate-500">NFHS-5 &amp; Census Synced</span>
        </div>

        {/* 3-line Majestic Headline */}
        <h1 className="text-2xl sm:text-[28px] xl:text-[30px] font-black text-[#101b4d] leading-[1.08] tracking-tight">
          Data for a <br />
          <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-500 bg-clip-text text-transparent">
            Better Gujarat
          </span> <br />
          Tomorrow
        </h1>
        <p className="text-slate-600 text-[11px] sm:text-[11.5px] leading-relaxed mt-1 font-normal max-w-lg">
          Explore district demographic transitions, age cohorts, and AI-powered governance projections for 2047.
        </p>

        {/* 4 Elevated Dynamic Indicator Tiles */}
        <div className="grid grid-cols-2 gap-2 mt-2 w-full">
          {/* Tile 1: Working Age Cohort */}
          <div className="bg-white/90 backdrop-blur-md rounded-xl p-2 sm:p-2.5 border border-slate-100 shadow-[0_2px_10px_rgba(37,99,235,0.03)] flex flex-col justify-between transition-all hover:bg-white hover:shadow-md hover:shadow-blue-500/10 hover:-translate-y-0.5 group">
            <div className="flex items-center justify-between">
              <div className="h-7 w-7 shrink-0 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-xs flex items-center justify-center transition-transform group-hover:scale-105">
                <BarChart3 size={13} />
              </div>
              <span className="text-[8.5px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200/60 px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                <span>+2.8%</span>
                <ArrowUpRight size={9} />
              </span>
            </div>
            <div className="mt-1">
              <div className="flex items-baseline justify-between gap-1">
                <span className="text-[11px] font-bold text-slate-900 truncate">Demographic Dividend</span>
                <span className="text-[11.5px] font-black text-blue-700">67.4%</span>
              </div>
              <div className="text-[9px] text-slate-500 truncate leading-tight">
                Working age population (15-59y)
              </div>
            </div>
          </div>

          {/* Tile 2: AI Predictive Projections */}
          <div className="bg-white/90 backdrop-blur-md rounded-xl p-2 sm:p-2.5 border border-slate-100 shadow-[0_2px_10px_rgba(37,99,235,0.03)] flex flex-col justify-between transition-all hover:bg-white hover:shadow-md hover:shadow-purple-500/10 hover:-translate-y-0.5 group">
            <div className="flex items-center justify-between">
              <div className="h-7 w-7 shrink-0 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 text-white shadow-xs flex items-center justify-center transition-transform group-hover:scale-105">
                <Sparkles size={13} />
              </div>
              <span className="text-[8.5px] font-extrabold text-purple-700 bg-purple-50 border border-purple-200/60 px-1.5 py-0.5 rounded-full">
                AI Model
              </span>
            </div>
            <div className="mt-1">
              <div className="flex items-baseline justify-between gap-1">
                <span className="text-[11px] font-bold text-slate-900 truncate">Target HDI Index</span>
                <span className="text-[11.5px] font-black text-purple-700">0.865</span>
              </div>
              <div className="text-[9px] text-slate-500 truncate leading-tight">
                99.2% projection confidence
              </div>
            </div>
          </div>

          {/* Tile 3: 33 Districts Matrix */}
          <div className="bg-white/90 backdrop-blur-md rounded-xl p-2 sm:p-2.5 border border-slate-100 shadow-[0_2px_10px_rgba(37,99,235,0.03)] flex flex-col justify-between transition-all hover:bg-white hover:shadow-md hover:shadow-sky-500/10 hover:-translate-y-0.5 group">
            <div className="flex items-center justify-between">
              <div className="h-7 w-7 shrink-0 rounded-lg bg-gradient-to-br from-sky-400 to-blue-500 text-white shadow-xs flex items-center justify-center transition-transform group-hover:scale-105">
                <TrendingUp size={13} />
              </div>
              <span className="text-[8.5px] font-extrabold text-sky-700 bg-sky-50 border border-sky-200/60 px-1.5 py-0.5 rounded-full">
                Active Sync
              </span>
            </div>
            <div className="mt-1">
              <div className="flex items-baseline justify-between gap-1">
                <span className="text-[11px] font-bold text-slate-900 truncate">33 Districts Tracked</span>
                <span className="text-[11.5px] font-black text-sky-700">100%</span>
              </div>
              <div className="text-[9px] text-slate-500 truncate leading-tight">
                Ahmedabad, Surat, Vadodara, Rajkot...
              </div>
            </div>
          </div>

          {/* Tile 4: Secure Gov Cloud */}
          <div className="bg-white/90 backdrop-blur-md rounded-xl p-2 sm:p-2.5 border border-slate-100 shadow-[0_2px_10px_rgba(37,99,235,0.03)] flex flex-col justify-between transition-all hover:bg-white hover:shadow-md hover:shadow-emerald-500/10 hover:-translate-y-0.5 group">
            <div className="flex items-center justify-between">
              <div className="h-7 w-7 shrink-0 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 text-white shadow-xs flex items-center justify-center transition-transform group-hover:scale-105">
                <ShieldCheck size={13} />
              </div>
              <span className="text-[8.5px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200/60 px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                <CheckCircle2 size={9} />
                <span>InsForge</span>
              </span>
            </div>
            <div className="mt-1">
              <div className="flex items-baseline justify-between gap-1">
                <span className="text-[11px] font-bold text-slate-900 truncate">Gov-Grade Cloud</span>
                <span className="text-[11.5px] font-black text-emerald-700">RLS Sec</span>
              </div>
              <div className="text-[9px] text-slate-500 truncate leading-tight">
                Encrypted BaaS security
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM: Framed Cinematic Landscape Showcase with Floating Badges */}
      <div className="relative rounded-2xl overflow-hidden border border-blue-200/70 shadow-xs shrink-0 z-10 group bg-slate-900/10 h-[105px] sm:h-[115px]">
        <img
          src={activeImage === "panoramic" ? "/gujarat_skyline_panoramic.jpg" : "/auth_skyline_full.png"}
          alt="Gujarat Sabarmati Riverfront Heritage and GIFT City Skyline"
          className="w-full h-full object-cover object-bottom transition-transform duration-700 group-hover:scale-[1.03]"
        />

        {/* Ambient atmospheric overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/10 to-transparent pointer-events-none" />

        {/* Floating Glass Badges */}
        <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded-lg bg-white/90 backdrop-blur-md border border-white/80 text-[9px] font-bold text-slate-800 shadow-xs flex items-center gap-1">
          <span className="text-amber-600">🏛️</span>
          <span>Sabarmati Heritage</span>
        </div>

        <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded-lg bg-blue-600/90 backdrop-blur-md border border-blue-400/40 text-[9px] font-bold text-white shadow-xs flex items-center gap-1">
          <span>🏙️</span>
          <span>GIFT City 2047</span>
        </div>

        {/* Top-Right Toggle to switch scenery view if user likes illustrated vs photo */}
        <div className="absolute top-1.5 right-1.5 flex items-center gap-1 bg-black/45 backdrop-blur-md rounded-md p-0.5 border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            type="button"
            onClick={() => setActiveImage("panoramic")}
            className={`px-1.5 py-0.5 text-[8px] font-semibold rounded ${
              activeImage === "panoramic" ? "bg-white text-slate-900" : "text-white/80 hover:text-white"
            }`}
          >
            Cityscape
          </button>
          <button
            type="button"
            onClick={() => setActiveImage("illustrated")}
            className={`px-1.5 py-0.5 text-[8px] font-semibold rounded ${
              activeImage === "illustrated" ? "bg-white text-slate-900" : "text-white/80 hover:text-white"
            }`}
          >
            Illustrated
          </button>
        </div>
      </div>
    </div>
  )
}
