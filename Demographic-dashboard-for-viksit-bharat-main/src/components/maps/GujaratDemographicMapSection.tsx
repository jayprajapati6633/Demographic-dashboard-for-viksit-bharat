"use client"

import React, { useState, useMemo, useEffect, useRef } from "react"
import Link from "next/link"
import {
  MapPin,
  Users,
  GraduationCap,
  Briefcase,
  HeartPulse,
  Building2,
  BarChart3,
  BookOpen,
  ChevronDown,
  Check,
  Plus,
  Minus,
  RotateCcw,
  Sparkles,
  ArrowRight,
  Hexagon,
} from "lucide-react"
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
} from "recharts"
import { GUJARAT_SVG_DISTRICTS } from "@/lib/map/gujaratSvgPaths"

export interface DistrictMetricDetail {
  id: number
  district: string
  population: string
  populationNum: number // in millions
  populationTotal: string
  literacy: number
  employment: number
  urban: number
  sexRatio: number
  hospitals: number
  area: string
  density: string
  malePop: string
  femalePop: string
  malePct: string
  femalePct: string
  ageGroups: { age: string; pct: number; color: string }[]
}

// Complete 33 districts demographic data
export const ALL_33_DISTRICTS_DATA: DistrictMetricDetail[] = [
  {
    id: 1,
    district: "Ahmedabad",
    population: "8.72M",
    populationNum: 8.72,
    populationTotal: "8,719,397",
    literacy: 89.5,
    employment: 56.7,
    urban: 86.7,
    sexRatio: 915,
    hospitals: 142,
    area: "7,464 km²",
    density: "1,168 per km²",
    malePop: "4.46M",
    femalePop: "4.26M",
    malePct: "51.1%",
    femalePct: "48.9%",
    ageGroups: [
      { age: "0-14 years", pct: 22.4, color: "#3b82f6" },
      { age: "15-29 years", pct: 28.1, color: "#10b981" },
      { age: "30-44 years", pct: 26.3, color: "#f97316" },
      { age: "45-59 years", pct: 15.4, color: "#8b5cf6" },
      { age: "60+ years", pct: 7.8, color: "#ec4899" },
    ],
  },
  {
    id: 2,
    district: "Surat",
    population: "7.21M",
    populationNum: 7.21,
    populationTotal: "7,208,000",
    literacy: 87.2,
    employment: 58.4,
    urban: 81.2,
    sexRatio: 918,
    hospitals: 126,
    area: "4,418 km²",
    density: "1,631 per km²",
    malePop: "3.75M",
    femalePop: "3.46M",
    malePct: "52.0%",
    femalePct: "48.0%",
    ageGroups: [
      { age: "0-14 years", pct: 23.1, color: "#3b82f6" },
      { age: "15-29 years", pct: 29.5, color: "#10b981" },
      { age: "30-44 years", pct: 25.8, color: "#f97316" },
      { age: "45-59 years", pct: 14.2, color: "#8b5cf6" },
      { age: "60+ years", pct: 7.4, color: "#ec4899" },
    ],
  },
  {
    id: 3,
    district: "Vadodara",
    population: "4.92M",
    populationNum: 4.92,
    populationTotal: "4,917,024",
    literacy: 85.6,
    employment: 51.2,
    urban: 76.4,
    sexRatio: 922,
    hospitals: 118,
    area: "7,555 km²",
    density: "651 per km²",
    malePop: "2.56M",
    femalePop: "2.36M",
    malePct: "52.0%",
    femalePct: "48.0%",
    ageGroups: [
      { age: "0-14 years", pct: 21.8, color: "#3b82f6" },
      { age: "15-29 years", pct: 27.4, color: "#10b981" },
      { age: "30-44 years", pct: 26.9, color: "#f97316" },
      { age: "45-59 years", pct: 15.6, color: "#8b5cf6" },
      { age: "60+ years", pct: 8.3, color: "#ec4899" },
    ],
  },
  {
    id: 4,
    district: "Rajkot",
    population: "2.83M",
    populationNum: 2.83,
    populationTotal: "2,079,166",
    literacy: 84.1,
    employment: 54.1,
    urban: 68.2,
    sexRatio: 934,
    hospitals: 102,
    area: "11,203 km²",
    density: "253 per km²",
    malePop: "1.47M",
    femalePop: "1.36M",
    malePct: "51.9%",
    femalePct: "48.1%",
    ageGroups: [
      { age: "0-14 years", pct: 22.0, color: "#3b82f6" },
      { age: "15-29 years", pct: 28.3, color: "#10b981" },
      { age: "30-44 years", pct: 26.1, color: "#f97316" },
      { age: "45-59 years", pct: 15.2, color: "#8b5cf6" },
      { age: "60+ years", pct: 8.4, color: "#ec4899" },
    ],
  },
  {
    id: 5,
    district: "Bhavnagar",
    population: "2.12M",
    populationNum: 2.12,
    populationTotal: "2,123,547",
    literacy: 82.4,
    employment: 49.6,
    urban: 62.1,
    sexRatio: 942,
    hospitals: 95,
    area: "8,334 km²",
    density: "255 per km²",
    malePop: "1.09M",
    femalePop: "1.03M",
    malePct: "51.4%",
    femalePct: "48.6%",
    ageGroups: [
      { age: "0-14 years", pct: 23.5, color: "#3b82f6" },
      { age: "15-29 years", pct: 27.8, color: "#10b981" },
      { age: "30-44 years", pct: 25.4, color: "#f97316" },
      { age: "45-59 years", pct: 15.1, color: "#8b5cf6" },
      { age: "60+ years", pct: 8.2, color: "#ec4899" },
    ],
  },
  {
    id: 6,
    district: "Gandhinagar",
    population: "1.39M",
    populationNum: 1.39,
    populationTotal: "1,391,753",
    literacy: 87.1,
    employment: 52.3,
    urban: 43.1,
    sexRatio: 920,
    hospitals: 84,
    area: "2,163 km²",
    density: "643 per km²",
    malePop: "0.72M",
    femalePop: "0.67M",
    malePct: "51.8%",
    femalePct: "48.2%",
    ageGroups: [
      { age: "0-14 years", pct: 21.5, color: "#3b82f6" },
      { age: "15-29 years", pct: 28.7, color: "#10b981" },
      { age: "30-44 years", pct: 26.5, color: "#f97316" },
      { age: "45-59 years", pct: 15.2, color: "#8b5cf6" },
      { age: "60+ years", pct: 8.1, color: "#ec4899" },
    ],
  },
  {
    id: 7,
    district: "Jamnagar",
    population: "1.41M",
    populationNum: 1.41,
    populationTotal: "1,407,635",
    literacy: 80.4,
    employment: 50.8,
    urban: 51.3,
    sexRatio: 938,
    hospitals: 76,
    area: "8,441 km²",
    density: "167 per km²",
    malePop: "0.73M",
    femalePop: "0.68M",
    malePct: "51.7%",
    femalePct: "48.3%",
    ageGroups: [
      { age: "0-14 years", pct: 22.8, color: "#3b82f6" },
      { age: "15-29 years", pct: 28.1, color: "#10b981" },
      { age: "30-44 years", pct: 25.9, color: "#f97316" },
      { age: "45-59 years", pct: 15.1, color: "#8b5cf6" },
      { age: "60+ years", pct: 8.1, color: "#ec4899" },
    ],
  },
  {
    id: 8,
    district: "Junagadh",
    population: "1.53M",
    populationNum: 1.53,
    populationTotal: "1,525,605",
    literacy: 79.8,
    employment: 48.9,
    urban: 33.1,
    sexRatio: 952,
    hospitals: 71,
    area: "5,092 km²",
    density: "300 per km²",
    malePop: "0.78M",
    femalePop: "0.75M",
    malePct: "51.2%",
    femalePct: "48.8%",
    ageGroups: [
      { age: "0-14 years", pct: 22.5, color: "#3b82f6" },
      { age: "15-29 years", pct: 27.8, color: "#10b981" },
      { age: "30-44 years", pct: 25.8, color: "#f97316" },
      { age: "45-59 years", pct: 15.4, color: "#8b5cf6" },
      { age: "60+ years", pct: 8.5, color: "#ec4899" },
    ],
  },
  {
    id: 9,
    district: "Anand",
    population: "2.09M",
    populationNum: 2.09,
    populationTotal: "2,092,745",
    literacy: 84.4,
    employment: 53.2,
    urban: 30.3,
    sexRatio: 921,
    hospitals: 88,
    area: "3,204 km²",
    density: "653 per km²",
    malePop: "1.09M",
    femalePop: "1.00M",
    malePct: "52.1%",
    femalePct: "47.9%",
    ageGroups: [
      { age: "0-14 years", pct: 22.0, color: "#3b82f6" },
      { age: "15-29 years", pct: 28.2, color: "#10b981" },
      { age: "30-44 years", pct: 26.2, color: "#f97316" },
      { age: "45-59 years", pct: 15.3, color: "#8b5cf6" },
      { age: "60+ years", pct: 8.3, color: "#ec4899" },
    ],
  },
  {
    id: 10,
    district: "Bharuch",
    population: "1.55M",
    populationNum: 1.55,
    populationTotal: "1,551,019",
    literacy: 81.5,
    employment: 55.4,
    urban: 33.8,
    sexRatio: 924,
    hospitals: 82,
    area: "6,524 km²",
    density: "238 per km²",
    malePop: "0.81M",
    femalePop: "0.74M",
    malePct: "52.0%",
    femalePct: "48.0%",
    ageGroups: [
      { age: "0-14 years", pct: 22.6, color: "#3b82f6" },
      { age: "15-29 years", pct: 28.2, color: "#10b981" },
      { age: "30-44 years", pct: 26.0, color: "#f97316" },
      { age: "45-59 years", pct: 15.1, color: "#8b5cf6" },
      { age: "60+ years", pct: 8.1, color: "#ec4899" },
    ],
  },
  {
    id: 11,
    district: "Kutch",
    population: "2.09M",
    populationNum: 2.09,
    populationTotal: "2,092,371",
    literacy: 70.6,
    employment: 54.8,
    urban: 34.8,
    sexRatio: 908,
    hospitals: 79,
    area: "45,674 km²",
    density: "46 per km²",
    malePop: "1.10M",
    femalePop: "0.99M",
    malePct: "52.4%",
    femalePct: "47.6%",
    ageGroups: [
      { age: "0-14 years", pct: 24.3, color: "#3b82f6" },
      { age: "15-29 years", pct: 28.0, color: "#10b981" },
      { age: "30-44 years", pct: 25.1, color: "#f97316" },
      { age: "45-59 years", pct: 14.9, color: "#8b5cf6" },
      { age: "60+ years", pct: 7.7, color: "#ec4899" },
    ],
  },
  {
    id: 12,
    district: "Mehsana",
    population: "2.04M",
    populationNum: 2.04,
    populationTotal: "2,035,064",
    literacy: 83.6,
    employment: 51.7,
    urban: 25.3,
    sexRatio: 926,
    hospitals: 85,
    area: "4,386 km²",
    density: "464 per km²",
    malePop: "1.06M",
    femalePop: "0.98M",
    malePct: "51.9%",
    femalePct: "48.1%",
    ageGroups: [
      { age: "0-14 years", pct: 21.9, color: "#3b82f6" },
      { age: "15-29 years", pct: 27.5, color: "#10b981" },
      { age: "30-44 years", pct: 26.2, color: "#f97316" },
      { age: "45-59 years", pct: 15.5, color: "#8b5cf6" },
      { age: "60+ years", pct: 8.9, color: "#ec4899" },
    ],
  },
  {
    id: 13,
    district: "Banaskantha",
    population: "3.12M",
    populationNum: 3.12,
    populationTotal: "3,120,506",
    literacy: 65.3,
    employment: 48.2,
    urban: 13.3,
    sexRatio: 936,
    hospitals: 92,
    area: "10,751 km²",
    density: "290 per km²",
    malePop: "1.61M",
    femalePop: "1.51M",
    malePct: "51.6%",
    femalePct: "48.4%",
    ageGroups: [
      { age: "0-14 years", pct: 25.1, color: "#3b82f6" },
      { age: "15-29 years", pct: 27.2, color: "#10b981" },
      { age: "30-44 years", pct: 24.8, color: "#f97316" },
      { age: "45-59 years", pct: 14.6, color: "#8b5cf6" },
      { age: "60+ years", pct: 8.3, color: "#ec4899" },
    ],
  },
  {
    id: 14,
    district: "Panchmahal",
    population: "1.64M",
    populationNum: 1.64,
    populationTotal: "1,642,268",
    literacy: 70.9,
    employment: 47.1,
    urban: 14.0,
    sexRatio: 949,
    hospitals: 64,
    area: "5,219 km²",
    density: "315 per km²",
    malePop: "0.84M",
    femalePop: "0.80M",
    malePct: "51.3%",
    femalePct: "48.7%",
    ageGroups: [
      { age: "0-14 years", pct: 24.5, color: "#3b82f6" },
      { age: "15-29 years", pct: 27.6, color: "#10b981" },
      { age: "30-44 years", pct: 25.1, color: "#f97316" },
      { age: "45-59 years", pct: 14.8, color: "#8b5cf6" },
      { age: "60+ years", pct: 8.0, color: "#ec4899" },
    ],
  },
  {
    id: 15,
    district: "Amreli",
    population: "1.51M",
    populationNum: 1.51,
    populationTotal: "1,514,190",
    literacy: 74.2,
    employment: 46.5,
    urban: 25.5,
    sexRatio: 964,
    hospitals: 68,
    area: "7,397 km²",
    density: "205 per km²",
    malePop: "0.77M",
    femalePop: "0.74M",
    malePct: "51.0%",
    femalePct: "49.0%",
    ageGroups: [
      { age: "0-14 years", pct: 23.0, color: "#3b82f6" },
      { age: "15-29 years", pct: 27.5, color: "#10b981" },
      { age: "30-44 years", pct: 25.5, color: "#f97316" },
      { age: "45-59 years", pct: 15.3, color: "#8b5cf6" },
      { age: "60+ years", pct: 8.7, color: "#ec4899" },
    ],
  },
  {
    id: 16,
    district: "Valsad",
    population: "1.71M",
    populationNum: 1.71,
    populationTotal: "1,705,678",
    literacy: 78.6,
    employment: 52.9,
    urban: 37.2,
    sexRatio: 922,
    hospitals: 74,
    area: "3,035 km²",
    density: "562 per km²",
    malePop: "0.89M",
    femalePop: "0.82M",
    malePct: "52.0%",
    femalePct: "48.0%",
    ageGroups: [
      { age: "0-14 years", pct: 22.8, color: "#3b82f6" },
      { age: "15-29 years", pct: 28.4, color: "#10b981" },
      { age: "30-44 years", pct: 26.0, color: "#f97316" },
      { age: "45-59 years", pct: 14.9, color: "#8b5cf6" },
      { age: "60+ years", pct: 7.9, color: "#ec4899" },
    ],
  },
  {
    id: 17,
    district: "Sabarkantha",
    population: "1.39M",
    populationNum: 1.39,
    populationTotal: "1,388,671",
    literacy: 76.6,
    employment: 49.3,
    urban: 17.5,
    sexRatio: 950,
    hospitals: 66,
    area: "4,173 km²",
    density: "333 per km²",
    malePop: "0.71M",
    femalePop: "0.68M",
    malePct: "51.3%",
    femalePct: "48.7%",
    ageGroups: [
      { age: "0-14 years", pct: 23.4, color: "#3b82f6" },
      { age: "15-29 years", pct: 27.9, color: "#10b981" },
      { age: "30-44 years", pct: 25.6, color: "#f97316" },
      { age: "45-59 years", pct: 15.0, color: "#8b5cf6" },
      { age: "60+ years", pct: 8.1, color: "#ec4899" },
    ],
  },
  {
    id: 18,
    district: "Surendranagar",
    population: "1.76M",
    populationNum: 1.76,
    populationTotal: "1,756,268",
    literacy: 72.8,
    employment: 51.0,
    urban: 28.3,
    sexRatio: 930,
    hospitals: 70,
    area: "10,489 km²",
    density: "167 per km²",
    malePop: "0.91M",
    femalePop: "0.85M",
    malePct: "51.8%",
    femalePct: "48.2%",
    ageGroups: [
      { age: "0-14 years", pct: 23.6, color: "#3b82f6" },
      { age: "15-29 years", pct: 27.9, color: "#10b981" },
      { age: "30-44 years", pct: 25.4, color: "#f97316" },
      { age: "45-59 years", pct: 15.0, color: "#8b5cf6" },
      { age: "60+ years", pct: 8.1, color: "#ec4899" },
    ],
  },
  {
    id: 19,
    district: "Dahod",
    population: "2.13M",
    populationNum: 2.13,
    populationTotal: "2,127,086",
    literacy: 58.8,
    employment: 45.8,
    urban: 9.0,
    sexRatio: 986,
    hospitals: 58,
    area: "3,642 km²",
    density: "584 per km²",
    malePop: "1.07M",
    femalePop: "1.06M",
    malePct: "50.4%",
    femalePct: "49.6%",
    ageGroups: [
      { age: "0-14 years", pct: 27.2, color: "#3b82f6" },
      { age: "15-29 years", pct: 27.0, color: "#10b981" },
      { age: "30-44 years", pct: 23.8, color: "#f97316" },
      { age: "45-59 years", pct: 14.1, color: "#8b5cf6" },
      { age: "60+ years", pct: 7.9, color: "#ec4899" },
    ],
  },
  {
    id: 20,
    district: "Navsari",
    population: "1.33M",
    populationNum: 1.33,
    populationTotal: "1,329,672",
    literacy: 83.8,
    employment: 50.4,
    urban: 30.8,
    sexRatio: 961,
    hospitals: 67,
    area: "2,211 km²",
    density: "601 per km²",
    malePop: "0.68M",
    femalePop: "0.65M",
    malePct: "51.0%",
    femalePct: "49.0%",
    ageGroups: [
      { age: "0-14 years", pct: 21.8, color: "#3b82f6" },
      { age: "15-29 years", pct: 27.6, color: "#10b981" },
      { age: "30-44 years", pct: 26.1, color: "#f97316" },
      { age: "45-59 years", pct: 15.7, color: "#8b5cf6" },
      { age: "60+ years", pct: 8.8, color: "#ec4899" },
    ],
  },
  {
    id: 21,
    district: "Kheda",
    population: "2.30M",
    populationNum: 2.30,
    populationTotal: "2,299,885",
    literacy: 82.6,
    employment: 51.8,
    urban: 22.8,
    sexRatio: 940,
    hospitals: 80,
    area: "3,959 km²",
    density: "581 per km²",
    malePop: "1.19M",
    femalePop: "1.11M",
    malePct: "51.6%",
    femalePct: "48.4%",
    ageGroups: [
      { age: "0-14 years", pct: 22.2, color: "#3b82f6" },
      { age: "15-29 years", pct: 28.0, color: "#10b981" },
      { age: "30-44 years", pct: 26.0, color: "#f97316" },
      { age: "45-59 years", pct: 15.3, color: "#8b5cf6" },
      { age: "60+ years", pct: 8.5, color: "#ec4899" },
    ],
  },
  {
    id: 22,
    district: "Patan",
    population: "1.34M",
    populationNum: 1.34,
    populationTotal: "1,343,734",
    literacy: 72.3,
    employment: 48.7,
    urban: 20.9,
    sexRatio: 935,
    hospitals: 62,
    area: "5,740 km²",
    density: "234 per km²",
    malePop: "0.69M",
    femalePop: "0.65M",
    malePct: "51.7%",
    femalePct: "48.3%",
    ageGroups: [
      { age: "0-14 years", pct: 23.5, color: "#3b82f6" },
      { age: "15-29 years", pct: 27.9, color: "#10b981" },
      { age: "30-44 years", pct: 25.5, color: "#f97316" },
      { age: "45-59 years", pct: 15.0, color: "#8b5cf6" },
      { age: "60+ years", pct: 8.1, color: "#ec4899" },
    ],
  },
  {
    id: 23,
    district: "Porbandar",
    population: "0.59M",
    populationNum: 0.59,
    populationTotal: "585,449",
    literacy: 75.8,
    employment: 47.9,
    urban: 48.8,
    sexRatio: 950,
    hospitals: 42,
    area: "2,298 km²",
    density: "255 per km²",
    malePop: "0.30M",
    femalePop: "0.29M",
    malePct: "51.3%",
    femalePct: "48.7%",
    ageGroups: [
      { age: "0-14 years", pct: 22.4, color: "#3b82f6" },
      { age: "15-29 years", pct: 27.7, color: "#10b981" },
      { age: "30-44 years", pct: 25.8, color: "#f97316" },
      { age: "45-59 years", pct: 15.4, color: "#8b5cf6" },
      { age: "60+ years", pct: 8.7, color: "#ec4899" },
    ],
  },
  {
    id: 24,
    district: "Morbi",
    population: "0.96M",
    populationNum: 0.96,
    populationTotal: "960,329",
    literacy: 80.2,
    employment: 57.1,
    urban: 37.6,
    sexRatio: 925,
    hospitals: 59,
    area: "4,871 km²",
    density: "197 per km²",
    malePop: "0.50M",
    femalePop: "0.46M",
    malePct: "52.0%",
    femalePct: "48.0%",
    ageGroups: [
      { age: "0-14 years", pct: 22.1, color: "#3b82f6" },
      { age: "15-29 years", pct: 28.5, color: "#10b981" },
      { age: "30-44 years", pct: 26.2, color: "#f97316" },
      { age: "45-59 years", pct: 15.0, color: "#8b5cf6" },
      { age: "60+ years", pct: 8.2, color: "#ec4899" },
    ],
  },
  {
    id: 25,
    district: "Gir Somnath",
    population: "1.22M",
    populationNum: 1.22,
    populationTotal: "1,217,477",
    literacy: 76.5,
    employment: 49.2,
    urban: 28.1,
    sexRatio: 960,
    hospitals: 61,
    area: "3,755 km²",
    density: "324 per km²",
    malePop: "0.62M",
    femalePop: "0.60M",
    malePct: "51.0%",
    femalePct: "49.0%",
    ageGroups: [
      { age: "0-14 years", pct: 23.2, color: "#3b82f6" },
      { age: "15-29 years", pct: 27.6, color: "#10b981" },
      { age: "30-44 years", pct: 25.5, color: "#f97316" },
      { age: "45-59 years", pct: 15.2, color: "#8b5cf6" },
      { age: "60+ years", pct: 8.5, color: "#ec4899" },
    ],
  },
  {
    id: 26,
    district: "Devbhumi Dwarka",
    population: "0.75M",
    populationNum: 0.75,
    populationTotal: "752,484",
    literacy: 71.4,
    employment: 48.0,
    urban: 28.7,
    sexRatio: 945,
    hospitals: 48,
    area: "4,051 km²",
    density: "186 per km²",
    malePop: "0.39M",
    femalePop: "0.36M",
    malePct: "51.4%",
    femalePct: "48.6%",
    ageGroups: [
      { age: "0-14 years", pct: 23.8, color: "#3b82f6" },
      { age: "15-29 years", pct: 27.7, color: "#10b981" },
      { age: "30-44 years", pct: 25.4, color: "#f97316" },
      { age: "45-59 years", pct: 15.1, color: "#8b5cf6" },
      { age: "60+ years", pct: 8.0, color: "#ec4899" },
    ],
  },
  {
    id: 27,
    district: "Aravalli",
    population: "1.04M",
    populationNum: 1.04,
    populationTotal: "1,039,918",
    literacy: 74.5,
    employment: 47.6,
    urban: 12.1,
    sexRatio: 954,
    hospitals: 52,
    area: "3,217 km²",
    density: "323 per km²",
    malePop: "0.53M",
    femalePop: "0.51M",
    malePct: "51.2%",
    femalePct: "48.8%",
    ageGroups: [
      { age: "0-14 years", pct: 24.1, color: "#3b82f6" },
      { age: "15-29 years", pct: 27.6, color: "#10b981" },
      { age: "30-44 years", pct: 25.2, color: "#f97316" },
      { age: "45-59 years", pct: 15.0, color: "#8b5cf6" },
      { age: "60+ years", pct: 8.1, color: "#ec4899" },
    ],
  },
  {
    id: 28,
    district: "Botad",
    population: "0.65M",
    populationNum: 0.65,
    populationTotal: "652,556",
    literacy: 73.2,
    employment: 50.1,
    urban: 33.2,
    sexRatio: 931,
    hospitals: 46,
    area: "2,564 km²",
    density: "255 per km²",
    malePop: "0.34M",
    femalePop: "0.31M",
    malePct: "51.8%",
    femalePct: "48.2%",
    ageGroups: [
      { age: "0-14 years", pct: 23.4, color: "#3b82f6" },
      { age: "15-29 years", pct: 27.8, color: "#10b981" },
      { age: "30-44 years", pct: 25.5, color: "#f97316" },
      { age: "45-59 years", pct: 15.1, color: "#8b5cf6" },
      { age: "60+ years", pct: 8.2, color: "#ec4899" },
    ],
  },
  {
    id: 29,
    district: "Mahisagar",
    population: "0.99M",
    populationNum: 0.99,
    populationTotal: "994,624",
    literacy: 71.9,
    employment: 46.8,
    urban: 9.6,
    sexRatio: 955,
    hospitals: 50,
    area: "2,260 km²",
    density: "440 per km²",
    malePop: "0.51M",
    femalePop: "0.48M",
    malePct: "51.2%",
    femalePct: "48.8%",
    ageGroups: [
      { age: "0-14 years", pct: 24.6, color: "#3b82f6" },
      { age: "15-29 years", pct: 27.5, color: "#10b981" },
      { age: "30-44 years", pct: 25.0, color: "#f97316" },
      { age: "45-59 years", pct: 14.8, color: "#8b5cf6" },
      { age: "60+ years", pct: 8.1, color: "#ec4899" },
    ],
  },
  {
    id: 30,
    district: "Chhota Udepur",
    population: "1.07M",
    populationNum: 1.07,
    populationTotal: "1,071,831",
    literacy: 65.2,
    employment: 48.9,
    urban: 7.2,
    sexRatio: 978,
    hospitals: 49,
    area: "3,237 km²",
    density: "331 per km²",
    malePop: "0.54M",
    femalePop: "0.53M",
    malePct: "50.6%",
    femalePct: "49.4%",
    ageGroups: [
      { age: "0-14 years", pct: 26.0, color: "#3b82f6" },
      { age: "15-29 years", pct: 27.2, color: "#10b981" },
      { age: "30-44 years", pct: 24.5, color: "#f97316" },
      { age: "45-59 years", pct: 14.4, color: "#8b5cf6" },
      { age: "60+ years", pct: 7.9, color: "#ec4899" },
    ],
  },
  {
    id: 31,
    district: "Narmada",
    population: "0.59M",
    populationNum: 0.59,
    populationTotal: "590,297",
    literacy: 72.3,
    employment: 49.5,
    urban: 10.5,
    sexRatio: 961,
    hospitals: 41,
    area: "2,755 km²",
    density: "214 per km²",
    malePop: "0.30M",
    femalePop: "0.29M",
    malePct: "51.0%",
    femalePct: "49.0%",
    ageGroups: [
      { age: "0-14 years", pct: 24.2, color: "#3b82f6" },
      { age: "15-29 years", pct: 27.6, color: "#10b981" },
      { age: "30-44 years", pct: 25.1, color: "#f97316" },
      { age: "45-59 years", pct: 15.0, color: "#8b5cf6" },
      { age: "60+ years", pct: 8.1, color: "#ec4899" },
    ],
  },
  {
    id: 32,
    district: "Tapi",
    population: "0.81M",
    populationNum: 0.81,
    populationTotal: "807,022",
    literacy: 68.3,
    employment: 51.2,
    urban: 9.8,
    sexRatio: 1007,
    hospitals: 44,
    area: "3,249 km²",
    density: "248 per km²",
    malePop: "0.40M",
    femalePop: "0.41M",
    malePct: "49.8%",
    femalePct: "50.2%",
    ageGroups: [
      { age: "0-14 years", pct: 25.4, color: "#3b82f6" },
      { age: "15-29 years", pct: 27.4, color: "#10b981" },
      { age: "30-44 years", pct: 24.6, color: "#f97316" },
      { age: "45-59 years", pct: 14.7, color: "#8b5cf6" },
      { age: "60+ years", pct: 7.9, color: "#ec4899" },
    ],
  },
  {
    id: 33,
    district: "Dang",
    population: "0.23M",
    populationNum: 0.23,
    populationTotal: "228,291",
    literacy: 75.2,
    employment: 50.4,
    urban: 10.8,
    sexRatio: 1006,
    hospitals: 28,
    area: "1,764 km²",
    density: "129 per km²",
    malePop: "0.11M",
    femalePop: "0.12M",
    malePct: "49.9%",
    femalePct: "50.1%",
    ageGroups: [
      { age: "0-14 years", pct: 24.8, color: "#3b82f6" },
      { age: "15-29 years", pct: 27.5, color: "#10b981" },
      { age: "30-44 years", pct: 25.0, color: "#f97316" },
      { age: "45-59 years", pct: 14.8, color: "#8b5cf6" },
      { age: "60+ years", pct: 7.9, color: "#ec4899" },
    ],
  },
]

// Map dictionary for fast lookup
export const DISTRICT_MAP_LOOKUP: Record<string, DistrictMetricDetail> = {}
ALL_33_DISTRICTS_DATA.forEach((d) => {
  DISTRICT_MAP_LOOKUP[d.district.toLowerCase()] = d
})

// Alias lookups
DISTRICT_MAP_LOOKUP["kachchh"] = DISTRICT_MAP_LOOKUP["kutch"]
DISTRICT_MAP_LOOKUP["vav-tharad"] = DISTRICT_MAP_LOOKUP["banaskantha"]

export function getDistrictStats(districtName: string): DistrictMetricDetail {
  const norm = districtName.trim().toLowerCase()
  if (DISTRICT_MAP_LOOKUP[norm]) {
    return DISTRICT_MAP_LOOKUP[norm]
  }
  return ALL_33_DISTRICTS_DATA[0]
}

// Indicator Options
export interface IndicatorOption {
  id: string
  label: string
  icon: React.ElementType
  unit: string
}

export const INDICATOR_OPTIONS: IndicatorOption[] = [
  { id: "Population", label: "Population", icon: Users, unit: "Millions" },
  { id: "Literacy Rate", label: "Literacy Rate", icon: GraduationCap, unit: "%" },
  { id: "Employment Rate", label: "Employment Rate", icon: Briefcase, unit: "%" },
  { id: "Healthcare Access", label: "Healthcare Access", icon: HeartPulse, unit: "Hospitals" },
  { id: "Urban Population", label: "Urban Population", icon: Building2, unit: "%" },
]

export const YEAR_OPTIONS = ["2001", "2011", "2021", "2031 (Predicted)", "2047 (Predicted)"]

// Legend thresholds for each indicator
export interface LegendStep {
  color: string
  label: string
  min: number
  max: number
}

export const INDICATOR_LEGENDS: Record<string, { title: string; steps: LegendStep[] }> = {
  Population: {
    title: "Population (Millions)",
    steps: [
      { color: "#0f2b5c", label: "> 6.0", min: 6.0, max: 999 },
      { color: "#1d4ed8", label: "4.0 - 6.0", min: 4.0, max: 6.0 },
      { color: "#38bdf8", label: "2.0 - 4.0", min: 2.0, max: 4.0 },
      { color: "#7dd3fc", label: "1.0 - 2.0", min: 1.0, max: 2.0 },
      { color: "#bae6fd", label: "0.5 - 1.0", min: 0.5, max: 1.0 },
      { color: "#e0f2fe", label: "< 0.5", min: 0, max: 0.5 },
    ],
  },
  "Literacy Rate": {
    title: "Literacy Rate (%)",
    steps: [
      { color: "#0f2b5c", label: "> 85.0%", min: 85.0, max: 100 },
      { color: "#1d4ed8", label: "80.0% - 85.0%", min: 80.0, max: 85.0 },
      { color: "#38bdf8", label: "75.0% - 80.0%", min: 75.0, max: 80.0 },
      { color: "#7dd3fc", label: "70.0% - 75.0%", min: 70.0, max: 75.0 },
      { color: "#bae6fd", label: "65.0% - 70.0%", min: 65.0, max: 70.0 },
      { color: "#e0f2fe", label: "< 65.0%", min: 0, max: 65.0 },
    ],
  },
  "Employment Rate": {
    title: "Employment Rate (%)",
    steps: [
      { color: "#0f2b5c", label: "> 55.0%", min: 55.0, max: 100 },
      { color: "#1d4ed8", label: "52.0% - 55.0%", min: 52.0, max: 55.0 },
      { color: "#38bdf8", label: "50.0% - 52.0%", min: 50.0, max: 52.0 },
      { color: "#7dd3fc", label: "48.0% - 50.0%", min: 48.0, max: 50.0 },
      { color: "#bae6fd", label: "46.0% - 48.0%", min: 46.0, max: 48.0 },
      { color: "#e0f2fe", label: "< 46.0%", min: 0, max: 46.0 },
    ],
  },
  "Healthcare Access": {
    title: "Healthcare Access (Hospitals)",
    steps: [
      { color: "#0f2b5c", label: "> 120", min: 120, max: 999 },
      { color: "#1d4ed8", label: "100 - 120", min: 100, max: 120 },
      { color: "#38bdf8", label: "80 - 100", min: 80, max: 100 },
      { color: "#7dd3fc", label: "65 - 80", min: 65, max: 80 },
      { color: "#bae6fd", label: "50 - 65", min: 50, max: 65 },
      { color: "#e0f2fe", label: "< 50", min: 0, max: 50 },
    ],
  },
  "Urban Population": {
    title: "Urban Population (%)",
    steps: [
      { color: "#0f2b5c", label: "> 75.0%", min: 75.0, max: 100 },
      { color: "#1d4ed8", label: "50.0% - 75.0%", min: 50.0, max: 75.0 },
      { color: "#38bdf8", label: "35.0% - 50.0%", min: 35.0, max: 50.0 },
      { color: "#7dd3fc", label: "25.0% - 35.0%", min: 25.0, max: 35.0 },
      { color: "#bae6fd", label: "15.0% - 25.0%", min: 15.0, max: 25.0 },
      { color: "#e0f2fe", label: "< 15.0%", min: 0, max: 15.0 },
    ],
  },
}

export function getDistrictValue(stats: DistrictMetricDetail, ind: string): number {
  switch (ind) {
    case "Literacy Rate":
      return stats.literacy
    case "Employment Rate":
      return stats.employment
    case "Healthcare Access":
      return stats.hospitals
    case "Urban Population":
      return stats.urban
    case "Population":
    default:
      return stats.populationNum
  }
}

export function getIndicatorColor(value: number, ind: string): string {
  const legend = INDICATOR_LEGENDS[ind] || INDICATOR_LEGENDS.Population
  for (const step of legend.steps) {
    if (value >= step.min && value <= step.max) {
      return step.color
    }
  }
  return legend.steps[legend.steps.length - 1].color
}

export function GujaratDemographicMapSection() {
  const [selectedDistrict, setSelectedDistrict] = useState<string>("Ahmedabad")
  const [hoveredDistrict, setHoveredDistrict] = useState<string | null>(null)
  const [zoomLevel, setZoomLevel] = useState<number>(1)
  const [indicator, setIndicator] = useState<string>("Population")
  const [year, setYear] = useState<string>("2021")

  // Dropdown open states
  const [indicatorMenuOpen, setIndicatorMenuOpen] = useState<boolean>(false)
  const [mapIndicatorMenuOpen, setMapIndicatorMenuOpen] = useState<boolean>(false)
  const [top5IndicatorMenuOpen, setTop5IndicatorMenuOpen] = useState<boolean>(false)
  const [yearMenuOpen, setYearMenuOpen] = useState<boolean>(false)

  // Ref to close menus on click outside
  const headerMenuRef = useRef<HTMLDivElement>(null)
  const mapMenuRef = useRef<HTMLDivElement>(null)
  const top5MenuRef = useRef<HTMLDivElement>(null)
  const yearMenuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (headerMenuRef.current && !headerMenuRef.current.contains(event.target as Node)) {
        setIndicatorMenuOpen(false)
      }
      if (mapMenuRef.current && !mapMenuRef.current.contains(event.target as Node)) {
        setMapIndicatorMenuOpen(false)
      }
      if (top5MenuRef.current && !top5MenuRef.current.contains(event.target as Node)) {
        setTop5IndicatorMenuOpen(false)
      }
      if (yearMenuRef.current && !yearMenuRef.current.contains(event.target as Node)) {
        setYearMenuOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const currentDistrictStats = useMemo(() => {
    return getDistrictStats(selectedDistrict)
  }, [selectedDistrict])

  const hoveredStats = useMemo(() => {
    if (!hoveredDistrict) return null
    return getDistrictStats(hoveredDistrict)
  }, [hoveredDistrict])

  // Active indicator legend
  const currentLegend = useMemo(() => {
    return INDICATOR_LEGENDS[indicator] || INDICATOR_LEGENDS.Population
  }, [indicator])

  // Dynamically sorted Top 5 Districts for the active indicator
  const dynamicTop5 = useMemo(() => {
    const list = ALL_33_DISTRICTS_DATA.map((d) => ({
      name: d.district,
      val: getDistrictValue(d, indicator),
      stats: d,
    }))
    list.sort((a, b) => b.val - a.val)
    const top5 = list.slice(0, 5)
    const maxVal = top5[0]?.val || 1

    return top5.map((item, idx) => {
      let displayVal = `${item.val.toFixed(2)}M`
      let share = `${((item.val / 70.12) * 100).toFixed(1)}%`

      if (indicator === "Literacy Rate" || indicator === "Employment Rate" || indicator === "Urban Population") {
        displayVal = `${item.val.toFixed(1)}%`
        share = `${item.val.toFixed(1)}%`
      } else if (indicator === "Healthcare Access") {
        displayVal = `${Math.round(item.val)}`
        share = `${Math.round(item.val)}`
      }

      return {
        rank: idx + 1,
        name: item.name,
        displayVal,
        share,
        width: Math.max(18, (item.val / maxVal) * 100),
      }
    })
  }, [indicator])

  const genderPieData = useMemo(() => {
    const maleVal = parseFloat(currentDistrictStats.malePop.replace("M", "")) || 4.46
    const femaleVal = parseFloat(currentDistrictStats.femalePop.replace("M", "")) || 4.26
    return [
      { name: "Male", value: maleVal, color: "#38bdf8", pct: currentDistrictStats.malePct, count: currentDistrictStats.malePop },
      { name: "Female", value: femaleVal, color: "#f43f5e", pct: currentDistrictStats.femalePct, count: currentDistrictStats.femalePop },
    ]
  }, [currentDistrictStats])

  const activeIndicatorObj = useMemo(() => {
    return INDICATOR_OPTIONS.find((o) => o.id === indicator) || INDICATOR_OPTIONS[0]
  }, [indicator])

  const ActiveIcon = activeIndicatorObj.icon

  return (
    <div className="space-y-4 sm:space-y-5 pb-8">
      {/* 1. TOP HEADER SECTION */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-2xl bg-blue-100/90 text-blue-600 flex items-center justify-center shadow-2xs">
            <MapPin className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-[#101b4d] tracking-tight">
              Gujarat Map
            </h1>
            <p className="text-xs sm:text-[13px] text-slate-500 mt-0.5">
              Explore district-wise data across key demographic and socioeconomic indicators.
            </p>
          </div>
        </div>

        {/* Right Filter Pills */}
        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          {/* Indicator Selector Dropdown */}
          <div className="relative" ref={headerMenuRef}>
            <button
              type="button"
              onClick={() => setIndicatorMenuOpen((prev) => !prev)}
              className="flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs hover:bg-slate-50 transition active:scale-98"
            >
              <ActiveIcon className="h-3.5 w-3.5 text-blue-600" />
              <span>{indicator}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-slate-400 ml-1 transition-transform duration-200 ${
                  indicatorMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Menu */}
            {indicatorMenuOpen && (
              <div className="absolute right-0 top-full mt-1.5 w-56 rounded-2xl border border-slate-200/90 bg-white p-1.5 shadow-xl z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Select Indicator
                </div>
                {INDICATOR_OPTIONS.map((opt) => {
                  const Icon = opt.icon
                  const isCurrent = indicator === opt.id
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setIndicator(opt.id)
                        setIndicatorMenuOpen(false)
                      }}
                      className={`w-full flex items-center justify-between rounded-xl px-2.5 py-2 text-xs font-semibold transition ${
                        isCurrent
                          ? "bg-blue-50 text-blue-700 font-bold"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className={`h-4 w-4 ${isCurrent ? "text-blue-600" : "text-slate-400"}`} />
                        <span>{opt.label}</span>
                      </div>
                      {isCurrent && <Check className="h-3.5 w-3.5 text-blue-600" />}
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          {/* Year Selector Dropdown */}
          <div className="relative" ref={yearMenuRef}>
            <button
              type="button"
              onClick={() => setYearMenuOpen((prev) => !prev)}
              className="flex items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs hover:bg-slate-50 transition active:scale-98"
            >
              <span>{year}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-slate-400 ml-0.5 transition-transform duration-200 ${
                  yearMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Menu */}
            {yearMenuOpen && (
              <div className="absolute right-0 top-full mt-1.5 w-44 rounded-2xl border border-slate-200/90 bg-white p-1.5 shadow-xl z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Select Benchmark Year
                </div>
                {YEAR_OPTIONS.map((y) => {
                  const isCurrent = year === y
                  return (
                    <button
                      key={y}
                      type="button"
                      onClick={() => {
                        setYear(y)
                        setYearMenuOpen(false)
                      }}
                      className={`w-full flex items-center justify-between rounded-xl px-2.5 py-1.5 text-xs font-semibold transition ${
                        isCurrent
                          ? "bg-blue-50 text-blue-700 font-bold"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <span>{y}</span>
                      {isCurrent && <Check className="h-3.5 w-3.5 text-blue-600" />}
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 2. ROW 1: 5 KEY METRIC CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-3.5">
        {/* Card 1: Total Population */}
        <div
          onClick={() => setIndicator("Population")}
          className={`rounded-2xl border p-3.5 sm:p-4 shadow-2xs flex items-center gap-3 transition-all cursor-pointer ${
            indicator === "Population"
              ? "border-blue-400 bg-blue-100/60 ring-2 ring-blue-500/20 shadow-xs"
              : "border-[#dbe8fd] bg-[#f0f6ff] hover:shadow-xs"
          }`}
        >
          <div className="h-10 w-10 shrink-0 rounded-xl bg-[#2563eb] text-white flex items-center justify-center shadow-xs">
            <Users className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-slate-600 truncate">Total Population</p>
            <p className="text-[17px] sm:text-[19px] font-black text-[#101b4d] tracking-tight leading-tight mt-0.5">
              70.12 Million
            </p>
            <p className="text-[10px] font-semibold text-emerald-600 mt-0.5">
              ↑ 12.4% <span className="font-normal text-slate-500">(2011 - 2021)</span>
            </p>
          </div>
        </div>

        {/* Card 2: Literacy Rate */}
        <div
          onClick={() => setIndicator("Literacy Rate")}
          className={`rounded-2xl border p-3.5 sm:p-4 shadow-2xs flex items-center gap-3 transition-all cursor-pointer ${
            indicator === "Literacy Rate"
              ? "border-emerald-400 bg-emerald-100/60 ring-2 ring-emerald-500/20 shadow-xs"
              : "border-[#d1fae5] bg-[#ecfdf5] hover:shadow-xs"
          }`}
        >
          <div className="h-10 w-10 shrink-0 rounded-xl bg-[#10b981] text-white flex items-center justify-center shadow-xs">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-slate-600 truncate">Literacy Rate</p>
            <p className="text-[17px] sm:text-[19px] font-black text-[#101b4d] tracking-tight leading-tight mt-0.5">
              78.0%
            </p>
            <p className="text-[10px] font-semibold text-emerald-600 mt-0.5">
              ↑ 6.8% <span className="font-normal text-slate-500">(2011 - 2021)</span>
            </p>
          </div>
        </div>

        {/* Card 3: Employment Rate */}
        <div
          onClick={() => setIndicator("Employment Rate")}
          className={`rounded-2xl border p-3.5 sm:p-4 shadow-2xs flex items-center gap-3 transition-all cursor-pointer ${
            indicator === "Employment Rate"
              ? "border-orange-400 bg-orange-100/60 ring-2 ring-orange-500/20 shadow-xs"
              : "border-[#fed7aa] bg-[#fff7ed] hover:shadow-xs"
          }`}
        >
          <div className="h-10 w-10 shrink-0 rounded-xl bg-[#f97316] text-white flex items-center justify-center shadow-xs">
            <Briefcase className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-slate-600 truncate">Employment Rate</p>
            <p className="text-[17px] sm:text-[19px] font-black text-[#101b4d] tracking-tight leading-tight mt-0.5">
              45.3%
            </p>
            <p className="text-[10px] font-semibold text-emerald-600 mt-0.5">
              ↑ 8.1% <span className="font-normal text-slate-500">(2011 - 2021)</span>
            </p>
          </div>
        </div>

        {/* Card 4: Healthcare Access */}
        <div
          onClick={() => setIndicator("Healthcare Access")}
          className={`rounded-2xl border p-3.5 sm:p-4 shadow-2xs flex items-center gap-3 transition-all cursor-pointer ${
            indicator === "Healthcare Access"
              ? "border-rose-400 bg-rose-100/60 ring-2 ring-rose-500/20 shadow-xs"
              : "border-[#ffe4e6] bg-[#fff1f2] hover:shadow-xs"
          }`}
        >
          <div className="h-10 w-10 shrink-0 rounded-xl bg-[#f43f5e] text-white flex items-center justify-center shadow-xs">
            <HeartPulse className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-slate-600 truncate">Healthcare Access</p>
            <p className="text-[17px] sm:text-[19px] font-black text-[#101b4d] tracking-tight leading-tight mt-0.5">
              1,082
            </p>
            <p className="text-[10px] font-normal text-slate-500 mt-0.5">Hospitals in Gujarat</p>
          </div>
        </div>

        {/* Card 5: Urban Population */}
        <div
          onClick={() => setIndicator("Urban Population")}
          className={`rounded-2xl border p-3.5 sm:p-4 shadow-2xs flex items-center gap-3 transition-all cursor-pointer ${
            indicator === "Urban Population"
              ? "border-purple-400 bg-purple-100/60 ring-2 ring-purple-500/20 shadow-xs"
              : "border-[#f3e8ff] bg-[#faf5ff] hover:shadow-xs"
          }`}
        >
          <div className="h-10 w-10 shrink-0 rounded-xl bg-[#a855f7] text-white flex items-center justify-center shadow-xs">
            <Building2 className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-slate-600 truncate">Urban Population</p>
            <p className="text-[17px] sm:text-[19px] font-black text-[#101b4d] tracking-tight leading-tight mt-0.5">
              42.6%
            </p>
            <p className="text-[10px] font-semibold text-emerald-600 mt-0.5">
              ↑ 11.2% <span className="font-normal text-slate-500">(2011 - 2021)</span>
            </p>
          </div>
        </div>
      </div>

      {/* 3. ROW 2 & 3: MAIN MAP (LEFT) & RIGHT PANEL (TOP 5 + DISTRICT INFORMATION) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-4 items-start">
        {/* LEFT COLUMN: CHOROPLETH MAP */}
        <div className="lg:col-span-8 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs flex flex-col justify-between relative overflow-hidden">
          {/* Map Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              <div className="text-blue-600">
                <ActiveIcon className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-xs sm:text-[13px] font-bold text-slate-800">
                  District-wise {indicator} ({year.split(" ")[0]})
                </h2>
                <p className="text-[10.5px] text-slate-400">
                  Click on a district to view detailed information
                </p>
              </div>
            </div>

            {/* Dropdown in Map Header */}
            <div className="relative" ref={mapMenuRef}>
              <button
                type="button"
                onClick={() => setMapIndicatorMenuOpen((prev) => !prev)}
                className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50/80 px-2.5 py-1 text-[11px] font-semibold text-slate-700 shadow-2xs hover:bg-slate-100 transition active:scale-98"
              >
                <span>{indicator}</span>
                <ChevronDown
                  className={`h-3 w-3 text-slate-400 transition-transform duration-200 ${
                    mapIndicatorMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Map Indicator Menu */}
              {mapIndicatorMenuOpen && (
                <div className="absolute right-0 top-full mt-1.5 w-52 rounded-2xl border border-slate-200/90 bg-white p-1.5 shadow-xl z-50 animate-in fade-in zoom-in-95 duration-150">
                  {INDICATOR_OPTIONS.map((opt) => {
                    const isCurrent = indicator === opt.id
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setIndicator(opt.id)
                          setMapIndicatorMenuOpen(false)
                        }}
                        className={`w-full flex items-center justify-between rounded-xl px-2.5 py-1.5 text-xs font-semibold transition ${
                          isCurrent
                            ? "bg-blue-50 text-blue-700 font-bold"
                            : "text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        <span>{opt.label}</span>
                        {isCurrent && <Check className="h-3.5 w-3.5 text-blue-600" />}
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          </div>

          {/* SVG Map Canvas Container */}
          <div className="relative w-full h-[470px] sm:h-[510px] rounded-xl bg-gradient-to-b from-sky-50/20 to-white flex items-center justify-center overflow-hidden border border-slate-100">
            {/* Zoom / Recenter Controls on Top Right */}
            <div className="absolute top-3 right-3 z-10 flex flex-col gap-1 rounded-xl border border-slate-200/80 bg-white/95 p-1 shadow-xs">
              <button
                type="button"
                onClick={() => setZoomLevel((prev) => Math.min(prev + 0.2, 1.8))}
                className="h-7 w-7 rounded-lg text-slate-600 hover:bg-slate-100 flex items-center justify-center transition"
                title="Zoom In"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setZoomLevel((prev) => Math.max(prev - 0.2, 0.8))}
                className="h-7 w-7 rounded-lg text-slate-600 hover:bg-slate-100 flex items-center justify-center transition"
                title="Zoom Out"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setZoomLevel(1)}
                className="h-7 w-7 rounded-lg text-slate-600 hover:bg-slate-100 flex items-center justify-center transition border-t border-slate-100"
                title="Recenter"
              >
                <RotateCcw className="h-3 w-3" />
              </button>
            </div>

            {/* SVG Choropleth Map */}
            <div
              className="w-full h-full flex items-center justify-center transition-transform duration-300"
              style={{ transform: `scale(${zoomLevel})` }}
            >
              <svg
                viewBox="100 20 440 470"
                className="w-full h-full max-h-[500px] select-none"
                style={{ filter: "drop-shadow(0 4px 12px rgba(15, 23, 42, 0.05))" }}
              >
                {/* 1. District Path Shapes with Dynamic Colors based on active indicator */}
                <g>
                  {GUJARAT_SVG_DISTRICTS.map((d) => {
                    const stats = getDistrictStats(d.name)
                    const isSelected = selectedDistrict.toLowerCase() === d.name.toLowerCase()
                    const isHovered = hoveredDistrict?.toLowerCase() === d.name.toLowerCase()
                    const metricVal = getDistrictValue(stats, indicator)
                    const fillColor = getIndicatorColor(metricVal, indicator)

                    return (
                      <path
                        key={d.name}
                        d={d.path}
                        fill={fillColor}
                        stroke={isSelected ? "#1e3a8a" : isHovered ? "#2563eb" : "#ffffff"}
                        strokeWidth={isSelected ? 2.6 : isHovered ? 1.8 : 0.9}
                        strokeLinejoin="round"
                        className="cursor-pointer transition-all duration-200"
                        style={{
                          filter: isSelected
                            ? "drop-shadow(0 0 6px rgba(37,99,235,0.7))"
                            : isHovered
                            ? "brightness(1.08)"
                            : "none",
                        }}
                        onClick={() => setSelectedDistrict(d.name)}
                        onMouseEnter={() => setHoveredDistrict(d.name)}
                        onMouseLeave={() => setHoveredDistrict(null)}
                      />
                    )
                  })}
                </g>

                {/* 2. Text Labels with Clean Drop-Shadow / Halo */}
                <g className="pointer-events-none">
                  {GUJARAT_SVG_DISTRICTS.map((d) => {
                    const stats = getDistrictStats(d.name)
                    const [cx, cy] = d.centroid

                    // Filter out very tiny sub-polygons that would crowd
                    if (d.name === "Vav-Tharad") return null

                    // Determine text color based on background darkness
                    const metricVal = getDistrictValue(stats, indicator)
                    const color = getIndicatorColor(metricVal, indicator)
                    const isDark = color === "#0f2b5c" || color === "#1d4ed8"
                    const textColor = isDark ? "#ffffff" : "#1e293b"
                    const fontSize =
                      d.name === "Ahmedabad" || d.name === "Surat" || d.name === "Kachchh"
                        ? 8.5
                        : d.name === "Dang" || d.name === "Tapi"
                        ? 6.5
                        : 7.2

                    // Label display overrides for cleaner appearance
                    let displayName = d.name
                    if (d.name === "Kutch") displayName = "Kachchh"

                    return (
                      <text
                        key={`label-${d.name}`}
                        x={cx}
                        y={cy}
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill={textColor}
                        fontSize={fontSize}
                        fontWeight={isDark ? 800 : 700}
                        style={{
                          textShadow: isDark
                            ? "0 1px 2px rgba(0,0,0,0.8)"
                            : "0 0 3px #ffffff, 0 0 3px #ffffff",
                          letterSpacing: "-0.2px",
                        }}
                      >
                        {displayName}
                      </text>
                    )
                  })}
                </g>
              </svg>
            </div>

            {/* Bottom-Left Dynamic Legend */}
            <div className="absolute bottom-3 left-3 z-10 rounded-xl border border-slate-200/90 bg-white/95 p-2.5 shadow-xs backdrop-blur-xs">
              <p className="text-[10px] font-bold text-slate-700 tracking-tight mb-1.5">
                {currentLegend.title}
              </p>
              <div className="space-y-1 text-[9.5px] font-semibold text-slate-600">
                {currentLegend.steps.map((step) => (
                  <div key={step.label} className="flex items-center gap-1.5">
                    <span
                      className="h-3 w-3 rounded-xs shrink-0"
                      style={{ backgroundColor: step.color }}
                    />
                    <span>{step.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Hover Tooltip Overlay with Active Indicator Value */}
            {hoveredStats && (
              <div className="absolute top-3 left-3 z-20 rounded-xl border border-blue-200 bg-white/95 p-2 shadow-sm pointer-events-none">
                <p className="text-[11px] font-bold text-[#101b4d]">
                  {hoveredStats.district}
                </p>
                <p className="text-[10px] font-medium text-slate-600">
                  {indicator}:{" "}
                  <span className="font-bold text-blue-600">
                    {indicator === "Population"
                      ? hoveredStats.population
                      : indicator === "Literacy Rate"
                      ? `${hoveredStats.literacy}%`
                      : indicator === "Employment Rate"
                      ? `${hoveredStats.employment}%`
                      : indicator === "Healthcare Access"
                      ? `${hoveredStats.hospitals} Hospitals`
                      : `${hoveredStats.urban}%`}
                  </span>
                </p>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: TOP 5 DISTRICTS + DISTRICT INFORMATION */}
        <div className="lg:col-span-4 space-y-3.5 sm:space-y-4">
          {/* 1. TOP 5 DISTRICTS CARD (DYNAMIC BASED ON SELECTED INDICATOR) */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="text-blue-600">
                  <ActiveIcon className="h-4 w-4" />
                </div>
                <h3 className="text-xs sm:text-[13px] font-bold text-slate-800">
                  Top 5 Districts by {indicator.replace(" Rate", "")}
                </h3>
              </div>

              {/* Dropdown in Top 5 Card */}
              <div className="relative" ref={top5MenuRef}>
                <button
                  type="button"
                  onClick={() => setTop5IndicatorMenuOpen((prev) => !prev)}
                  className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50/80 px-2 py-0.5 text-[10px] font-semibold text-slate-600 hover:bg-slate-100 transition active:scale-98"
                >
                  <span>{indicator}</span>
                  <ChevronDown
                    className={`h-2.5 w-2.5 text-slate-400 transition-transform duration-200 ${
                      top5IndicatorMenuOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {top5IndicatorMenuOpen && (
                  <div className="absolute right-0 top-full mt-1.5 w-48 rounded-2xl border border-slate-200/90 bg-white p-1.5 shadow-xl z-50 animate-in fade-in zoom-in-95 duration-150">
                    {INDICATOR_OPTIONS.map((opt) => {
                      const isCurrent = indicator === opt.id
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setIndicator(opt.id)
                            setTop5IndicatorMenuOpen(false)
                          }}
                          className={`w-full flex items-center justify-between rounded-xl px-2 py-1 text-[11px] font-semibold transition ${
                            isCurrent
                              ? "bg-blue-50 text-blue-700 font-bold"
                              : "text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          <span>{opt.label}</span>
                          {isCurrent && <Check className="h-3 w-3 text-blue-600" />}
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-2">
              {dynamicTop5.map((item) => {
                const isSelected = selectedDistrict.toLowerCase() === item.name.toLowerCase()
                return (
                  <div
                    key={item.rank}
                    onClick={() => setSelectedDistrict(item.name)}
                    className={`p-1.5 rounded-xl transition-all cursor-pointer ${
                      isSelected
                        ? "bg-blue-50/80 border border-blue-200"
                        : "hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] mb-1">
                      <div className="flex items-center gap-2">
                        <span
                          className={`h-5 w-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                            item.rank <= 3
                              ? "bg-blue-600 text-white"
                              : "bg-blue-100 text-blue-700"
                          }`}
                        >
                          {item.rank}
                        </span>
                        <span className="font-semibold text-slate-800">{item.name}</span>
                      </div>
                      <div className="flex items-center gap-2 text-right">
                        <span className="font-extrabold text-slate-900">{item.displayVal}</span>
                        <span className="text-[10px] font-medium text-slate-400 w-11">
                          {item.share}
                        </span>
                      </div>
                    </div>
                    {/* Progress Bar */}
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#1d4ed8] transition-all duration-500"
                        style={{ width: `${item.width}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* 2. DISTRICT INFORMATION CARD */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs">
            {/* Header: District Name, Subtitle, City Image */}
            <div className="flex items-center justify-between mb-3.5 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="h-10 w-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center shadow-xs">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-[17px] font-black text-[#101b4d] leading-tight">
                    {currentDistrictStats.district}
                  </h3>
                  <p className="text-[10px] font-medium text-slate-400 mt-0.5">
                    District • Gujarat
                  </p>
                </div>
              </div>

              {/* City Skyline/Riverfront Photo */}
              <div className="h-12 w-20 sm:w-22 rounded-xl overflow-hidden border border-slate-200 shadow-2xs shrink-0">
                <img
                  src="/ahmedabad_riverfront.jpg"
                  alt={`${currentDistrictStats.district} Landmark`}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* 6 Metric Tiles in 2x3 Grid */}
            <div className="grid grid-cols-2 gap-2 mb-3.5">
              {/* Tile 1: Population */}
              <div className="rounded-xl border border-blue-100/60 bg-blue-50/30 p-2 flex items-center gap-2">
                <div className="h-7 w-7 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                  <Users className="h-3.5 w-3.5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[9.5px] text-slate-500 font-medium truncate">Population (2021)</p>
                  <p className="text-xs font-black text-slate-900 truncate">
                    {currentDistrictStats.populationTotal}
                  </p>
                </div>
              </div>

              {/* Tile 2: Urban Population */}
              <div className="rounded-xl border border-blue-100/60 bg-blue-50/30 p-2 flex items-center gap-2">
                <div className="h-7 w-7 rounded-lg bg-sky-100 text-sky-600 flex items-center justify-center shrink-0">
                  <BarChart3 className="h-3.5 w-3.5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[9.5px] text-slate-500 font-medium truncate">Urban Population</p>
                  <p className="text-xs font-black text-slate-900 truncate">
                    {currentDistrictStats.urban}%
                  </p>
                </div>
              </div>

              {/* Tile 3: Literacy Rate */}
              <div className="rounded-xl border border-emerald-100/60 bg-emerald-50/30 p-2 flex items-center gap-2">
                <div className="h-7 w-7 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                  <BookOpen className="h-3.5 w-3.5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[9.5px] text-slate-500 font-medium truncate">Literacy Rate</p>
                  <p className="text-xs font-black text-slate-900 truncate">
                    {currentDistrictStats.literacy}%
                  </p>
                </div>
              </div>

              {/* Tile 4: Sex Ratio */}
              <div className="rounded-xl border border-purple-100/60 bg-purple-50/30 p-2 flex items-center gap-2">
                <div className="h-7 w-7 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center shrink-0">
                  <Users className="h-3.5 w-3.5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[9.5px] text-slate-500 font-medium truncate">Sex Ratio</p>
                  <p className="text-xs font-black text-slate-900 truncate">
                    {currentDistrictStats.sexRatio}
                  </p>
                </div>
              </div>

              {/* Tile 5: Employment Rate */}
              <div className="rounded-xl border border-amber-100/60 bg-amber-50/30 p-2 flex items-center gap-2">
                <div className="h-7 w-7 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
                  <Briefcase className="h-3.5 w-3.5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[9.5px] text-slate-500 font-medium truncate">Employment Rate</p>
                  <p className="text-xs font-black text-slate-900 truncate">
                    {currentDistrictStats.employment}%
                  </p>
                </div>
              </div>

              {/* Tile 6: Hospitals */}
              <div className="rounded-xl border border-pink-100/60 bg-pink-50/30 p-2 flex items-center gap-2">
                <div className="h-7 w-7 rounded-lg bg-pink-100 text-pink-600 flex items-center justify-center shrink-0">
                  <Building2 className="h-3.5 w-3.5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[9.5px] text-slate-500 font-medium truncate">Hospitals (Count)</p>
                  <p className="text-xs font-black text-slate-900 truncate">
                    {currentDistrictStats.hospitals}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Button: View Detailed Analysis */}
            <Link
              href={`/dashboard/districts?district=${encodeURIComponent(currentDistrictStats.district)}`}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-blue-700 transition"
            >
              <span>View Detailed Analysis</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* 4. ROW 4: BOTTOM THREE ANALYTICS WIDGETS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4">
        {/* Widget 1: Population by Gender */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-2">
            <div className="text-blue-600">
              <Users className="h-4 w-4" />
            </div>
            <h3 className="text-xs sm:text-[13px] font-bold text-slate-800">
              Population by Gender ({currentDistrictStats.district})
            </h3>
          </div>

          <div className="flex items-center justify-between h-[180px] w-full px-2">
            {/* Donut with Centered Total */}
            <div className="relative h-full w-[55%] flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={genderPieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={44}
                    outerRadius={66}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {genderPieData.map((entry, idx) => (
                      <Cell key={`gender-${idx}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      borderRadius: "10px",
                      border: "1px solid #e2e8f0",
                      fontSize: "11px",
                      padding: "6px 10px",
                    }}
                    formatter={(val: any, name: any, item: any) => [
                      `${val}M (${item.payload.pct})`,
                      name,
                    ]}
                  />
                </PieChart>
              </ResponsiveContainer>
              {/* Centered Stat */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-[15px] font-black text-slate-900 leading-none">
                  {currentDistrictStats.population}
                </span>
                <span className="text-[9.5px] font-semibold text-slate-400 mt-0.5">
                  Total
                </span>
              </div>
            </div>

            {/* Legend on Right Side */}
            <div className="w-[45%] flex flex-col justify-center space-y-3 pl-2">
              <div className="flex items-start gap-2">
                <span className="h-3 w-3 rounded-full bg-[#38bdf8] shrink-0 mt-0.5" />
                <div>
                  <div className="text-[11px] font-bold text-slate-800 leading-tight">
                    Male
                  </div>
                  <div className="text-[11px] font-extrabold text-slate-900 mt-0.5">
                    {currentDistrictStats.malePct}{" "}
                    <span className="text-slate-400 font-semibold text-[10px]">
                      ({currentDistrictStats.malePop})
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <span className="h-3 w-3 rounded-full bg-[#f43f5e] shrink-0 mt-0.5" />
                <div>
                  <div className="text-[11px] font-bold text-slate-800 leading-tight">
                    Female
                  </div>
                  <div className="text-[11px] font-extrabold text-slate-900 mt-0.5">
                    {currentDistrictStats.femalePct}{" "}
                    <span className="text-slate-400 font-semibold text-[10px]">
                      ({currentDistrictStats.femalePop})
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Widget 2: Age Group Distribution */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-2">
            <div className="text-blue-600">
              <BarChart3 className="h-4 w-4" />
            </div>
            <h3 className="text-xs sm:text-[13px] font-bold text-slate-800">
              Age Group Distribution
            </h3>
          </div>

          <div className="h-[180px] w-full mt-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={currentDistrictStats.ageGroups}
                margin={{ top: 20, right: 10, left: -25, bottom: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis
                  dataKey="age"
                  stroke="#64748b"
                  fontSize={8.5}
                  tickLine={false}
                  axisLine={{ stroke: "#e2e8f0" }}
                  interval={0}
                  tick={(props: any) => {
                    const { x, y, payload } = props
                    const parts = payload.value.split(" ")
                    return (
                      <g transform={`translate(${x},${y})`}>
                        <text
                          x={0}
                          y={0}
                          dy={10}
                          textAnchor="middle"
                          fill="#64748b"
                          fontSize={8.5}
                          fontWeight={500}
                        >
                          {parts[0]}
                        </text>
                        <text
                          x={0}
                          y={0}
                          dy={20}
                          textAnchor="middle"
                          fill="#94a3b8"
                          fontSize={7.5}
                        >
                          {parts[1] || "years"}
                        </text>
                      </g>
                    )
                  }}
                />
                <YAxis
                  stroke="#64748b"
                  fontSize={9}
                  tickLine={false}
                  axisLine={false}
                  domain={[0, 35]}
                  ticks={[0, 10, 20, 30]}
                  unit="%"
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: "10px",
                    border: "1px solid #e2e8f0",
                    fontSize: "11px",
                    padding: "6px 10px",
                  }}
                  formatter={(val: any) => [`${val}%`, "Share"]}
                />
                <Bar
                  dataKey="pct"
                  radius={[5, 5, 0, 0]}
                  label={{
                    position: "top",
                    fill: "#1e293b",
                    fontSize: 9,
                    fontWeight: 700,
                    formatter: (v: any) => `${v}%`,
                  }}
                >
                  {currentDistrictStats.ageGroups.map((entry, index) => (
                    <Cell key={`age-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Widget 3: Area & Density */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-2">
            <div className="text-blue-600">
              <Building2 className="h-4 w-4" />
            </div>
            <h3 className="text-xs sm:text-[13px] font-bold text-slate-800">
              Area & Density
            </h3>
          </div>

          <div className="space-y-3 my-auto">
            {/* Area Box */}
            <div className="rounded-xl border border-emerald-100/70 bg-emerald-50/40 p-3 flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                <Hexagon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[10px] font-semibold text-slate-500">Area</p>
                <p className="text-[15px] sm:text-[16px] font-black text-slate-900 leading-tight">
                  {currentDistrictStats.area}
                </p>
              </div>
            </div>

            {/* Density Box */}
            <div className="rounded-xl border border-purple-100/70 bg-purple-50/40 p-3 flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center shrink-0">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[10px] font-semibold text-slate-500">Population Density</p>
                <p className="text-[15px] sm:text-[16px] font-black text-slate-900 leading-tight">
                  {currentDistrictStats.density}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
