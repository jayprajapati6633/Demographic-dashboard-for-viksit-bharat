"use client";

import React from "react";

export function ViksitHeaderBadge() {
  return (
    <div className="relative flex items-center justify-between overflow-hidden rounded-2xl bg-gradient-to-r from-blue-50/40 via-indigo-50/20 to-emerald-50/30 px-4 py-2 border border-slate-200/80 shadow-2xs">
      <div className="flex flex-col text-right mr-3 z-10">
        <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
          Towards a Developed Gujarat
        </span>
        <span className="text-base sm:text-lg font-black tracking-tight text-[#101b4d]">
          Viksit Bharat 2047
        </span>
      </div>

      {/* Monument Silhouette + Indian Tricolor Ribbon SVG */}
      <div className="relative w-44 sm:w-56 h-12 shrink-0">
        <svg
          viewBox="0 0 280 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full object-contain"
        >
          {/* Heritage Monument Lineart Silhouette */}
          <g opacity="0.45" stroke="#101b4d" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
            {/* Monument 1 (Left Temple) */}
            <path d="M10 50 L10 32 L15 32 L15 22 L20 22 L20 14 L22.5 8 L25 14 L25 22 L30 22 L30 32 L35 32 L35 50" fill="#e2e8f0" />
            <path d="M22.5 8 L22.5 5 M18 22 L27 22 M14 32 L31 32" />
            {/* Monument 2 (Pillars & Gateway) */}
            <path d="M42 50 L42 26 L48 26 L48 50 M52 50 L52 26 L58 26 L58 50" fill="#e2e8f0" />
            <path d="M38 26 L62 26 L62 22 L38 22 Z M50 22 L50 15 L52 13 L50 11 L48 13 L50 15" />
            {/* Monument 3 (Dome / Mosque Minaret) */}
            <path d="M68 50 L68 20 C68 15 76 15 76 20 L76 50 M72 15 L72 8 L73 6 L72 5" fill="#e2e8f0" />
            {/* Monument 4 (Main Temple Shikhara - Somnath style) */}
            <path d="M85 50 L85 35 L90 35 L90 25 L95 25 L95 18 L100 18 L100 10 L103 4 L106 10 L106 18 L111 18 L111 25 L116 25 L116 35 L121 35 L121 50" fill="#cbd5e1" />
            <path d="M103 4 L103 1 M92 25 L114 25 M87 35 L119 35" />
            {/* Flag on temple */}
            <path d="M103 1 L110 3 L103 5 Z" fill="#f97316" stroke="#f97316" strokeWidth="0.5" />
            {/* Monument 5 (Fortifications & Arches) */}
            <path d="M130 50 L130 30 L134 30 L134 26 L138 26 L138 30 L142 30 L142 26 L146 26 L146 30 L150 30 L150 50" fill="#e2e8f0" />
            <path d="M135 50 C135 40 145 40 145 50" />
          </g>

          {/* Flowing Indian Tricolor Ribbon Waves */}
          {/* Saffron Wave */}
          <path
            d="M50 42 C100 35 150 48 200 38 C230 32 260 40 278 36"
            stroke="#f97316"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          {/* White Wave with subtle shadow */}
          <path
            d="M50 46 C100 39 150 52 200 42 C230 36 260 44 278 40"
            stroke="#ffffff"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
            filter="drop-shadow(0 0.5px 0.5px rgba(0,0,0,0.15))"
          />
          {/* Green Wave */}
          <path
            d="M50 50 C100 43 150 56 200 46 C230 40 260 48 278 44"
            stroke="#16a34a"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>
    </div>
  );
}
