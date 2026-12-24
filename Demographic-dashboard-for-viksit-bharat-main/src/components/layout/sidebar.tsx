"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  Users,
  GraduationCap,
  HeartPulse,
  Briefcase,
  BookOpen,
  Map,
  FileText,
  MapPin,
  Settings,
  LayoutDashboard,
  Sparkles,
  Home,
  ArrowRight,
  Building2,
  GitCompare,
  LogOut,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { authService } from "@/lib/auth"

interface NavItem {
  name: string
  href: string
  icon: React.ElementType
  badge?: string
  badgeClass?: string
  iconColor: string
  iconBg: string
}

interface NavSection {
  title: string
  items: NavItem[]
}

const navSections: NavSection[] = [
  {
    title: "MAIN PLATFORM",
    items: [
      {
        name: "Overview",
        href: "/dashboard",
        icon: LayoutDashboard,
        iconColor: "text-blue-600",
        iconBg: "bg-blue-50",
      },
      {
        name: "Gujarat Map",
        href: "/dashboard/gujarat_map",
        icon: MapPin,
        iconColor: "text-blue-600",
        iconBg: "bg-blue-50",
      },
      {
        name: "District Analysis",
        href: "/dashboard/districts",
        icon: MapPin,
        badge: "33 Live",
        badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
        iconColor: "text-indigo-600",
        iconBg: "bg-indigo-50",
      },
    ],
  },
  {
    title: "DEMOGRAPHIC INDICATORS",
    items: [
      {
        name: "Population",
        href: "/dashboard/population",
        icon: Users,
        iconColor: "text-blue-600",
        iconBg: "bg-blue-50",
      },
      {
        name: "Education",
        href: "/dashboard/education",
        icon: GraduationCap,
        iconColor: "text-emerald-600",
        iconBg: "bg-emerald-50",
      },
      {
        name: "Employment",
        href: "/dashboard/employment",
        icon: Briefcase,
        iconColor: "text-orange-600",
        iconBg: "bg-orange-50",
      },
      {
        name: "Health",
        href: "/dashboard/health",
        icon: HeartPulse,
        iconColor: "text-pink-600",
        iconBg: "bg-pink-50",
      },
      {
        name: "Urbanization",
        href: "/dashboard/urbanization",
        icon: Building2,
        iconColor: "text-violet-600",
        iconBg: "bg-violet-50",
      },
    ],
  },
  {
    title: "INTELLIGENCE & EXPORTS",
    items: [
      {
        name: "AI Predictions",
        href: "/dashboard/ai-predictions",
        icon: Sparkles,
        badge: "2047 ML",
        badgeClass: "bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800 border-blue-200 font-bold",
        iconColor: "text-violet-600",
        iconBg: "bg-violet-50",
      },
      {
        name: "Comparison",
        href: "/dashboard/comparison",
        icon: GitCompare,
        iconColor: "text-cyan-600",
        iconBg: "bg-cyan-50",
      },
      {
        name: "Reports",
        href: "/dashboard/reports",
        icon: FileText,
        iconColor: "text-slate-600",
        iconBg: "bg-slate-100",
      },
    ],
  },
]

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()

  const handleLogout = async () => {
    await authService.signOut()
    router.replace("/login?logged_out=true")
  }

  return (
    <aside className="w-64 flex-shrink-0 h-screen sticky top-0 overflow-y-auto border-r border-slate-200/80 bg-white flex flex-col justify-between shadow-[1px_0_10px_rgba(0,0,0,0.02)] z-20">
      <div>
        {/* Header / Brand Logo matching Homepage */}
        <div className="flex h-[70px] items-center border-b border-slate-100 px-5">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative flex h-10 w-10 items-center justify-center">
              <div className="absolute inset-0 rotate-[-15deg] rounded-[45%] bg-gradient-to-br from-blue-600 to-blue-400 shadow-sm transition-transform duration-300 group-hover:rotate-0" />
              <div className="relative text-white">
                <MapPin size={20} />
              </div>
            </div>
            <div>
              <h1 className="text-[16px] font-extrabold leading-tight text-[#101b4d]">
                Viksit Bharat 2047
              </h1>
              <p className="text-[10px] font-semibold text-blue-600">
                Gujarat Dashboard
              </p>
            </div>
          </Link>
        </div>

        {/* Categorized Navigation */}
        <nav className="flex flex-col gap-5 px-3 py-4">
          {navSections.map((section) => (
            <div key={section.title} className="flex flex-col gap-1">
              <span className="px-2.5 text-[10px] font-extrabold tracking-wider text-slate-400 uppercase">
                {section.title}
              </span>

              <div className="flex flex-col gap-1">
                {section.items.map((item) => {
                  const isActive =
                    pathname === item.href ||
                    (item.href === "/dashboard/ai-predictions" && pathname === "/ai-predictions") ||
                    (item.href === "/dashboard/districts" && pathname === "/district-analysis") ||
                    (item.name === "Gujarat Map" &&
                      (pathname === "/dashboard/gujarat_map" ||
                        pathname === "/dashboard/gujarat-map" ||
                        pathname === "/dashboard/maps" ||
                        pathname === "/gujarat-map"))

                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={cn(
                        "relative flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-semibold transition-all duration-200 group cursor-pointer",
                        isActive
                          ? "bg-blue-50/90 text-blue-700 shadow-2xs border border-blue-200/70"
                          : "text-slate-600 hover:bg-slate-50/80 hover:text-[#101b4d]"
                      )}
                    >
                      {/* Icon Tile Badge */}
                      <div
                        className={cn(
                          "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-all",
                          isActive
                            ? "bg-blue-600 text-white shadow-xs"
                            : cn(item.iconBg, item.iconColor, "group-hover:scale-105")
                        )}
                      >
                        <item.icon className="h-4 w-4" />
                      </div>

                      <span className="truncate">{item.name}</span>

                      {/* Micro-badge */}
                      {item.badge && (
                        <span
                          className={cn(
                            "ml-auto text-[9px] font-bold px-1.5 py-0.5 rounded-full border shrink-0",
                            item.badgeClass
                          )}
                        >
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  )
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Heritage Inspiration Widget from Reference Design */}
        <div className="mx-3.5 mb-3 p-3 rounded-2xl bg-gradient-to-b from-blue-50/60 to-indigo-50/30 border border-slate-200/80 text-left relative overflow-hidden">
          <svg
            className="w-full h-11 mb-1.5 opacity-40 text-[#101b4d]"
            viewBox="0 0 200 45"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Monument 1 */}
            <path d="M15 42 L15 28 L19 28 L19 20 L23 20 L23 14 L25 10 L27 14 L27 20 L31 20 L31 28 L35 28 L35 42 M19 28 L31 28" />
            {/* Gateway */}
            <path d="M42 42 L42 22 L48 22 L48 42 M52 42 L52 22 L58 22 L58 42 M39 22 L61 22 L61 18 L39 18 Z M50 18 L50 12 L52 10 L50 8 L48 10 L50 12" />
            {/* Somnath Style Shikhara */}
            <path d="M72 42 L72 30 L76 30 L76 22 L80 22 L80 16 L84 16 L84 10 L87 5 L90 10 L90 16 L94 16 L94 22 L98 22 L98 30 L102 30 L102 42" />
            <path d="M87 5 L87 2 L93 4 L87 6 Z" fill="#f97316" stroke="#f97316" strokeWidth="0.8" />
            {/* Fort walls */}
            <path d="M110 42 L110 26 L114 26 L114 22 L118 22 L118 26 L122 26 L122 42" />
          </svg>
          <p className="text-[11px] font-medium text-slate-500 italic leading-snug">
            Data today<br />
            for a better<br />
            <span className="font-bold text-[#101b4d] not-italic">Gujarat tomorrow</span>
          </p>
          <div className="mt-2 h-1 w-10 rounded-full bg-gradient-to-r from-amber-500 to-orange-500" />
        </div>
      </div>

      {/* Bottom Footer Section */}
      <div className="p-3.5 border-t border-slate-100 bg-slate-50/40 flex flex-col gap-2">
        {/* InsForge Live Status Indicator */}
        <div className="flex items-center justify-between rounded-xl bg-white border border-slate-200/80 px-2.5 py-1.5 text-[11px] shadow-2xs">
          <div className="flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="font-semibold text-slate-700">InsForge Cloud</span>
          </div>
          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-md border border-emerald-200/60">
            Live (33)
          </span>
        </div>

        <Link
          href="/"
          className="flex items-center justify-between rounded-xl px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-white hover:text-blue-700 hover:shadow-2xs transition"
        >
          <span className="flex items-center gap-2">
            <Home size={14} className="text-slate-400" />
            <span>Back to Home</span>
          </span>
          <ArrowRight size={12} className="text-slate-400" />
        </Link>

        <Link
          href="/dashboard/settings"
          className="flex items-center gap-2 rounded-xl px-2.5 py-1.5 text-xs font-medium text-slate-500 hover:bg-white hover:text-slate-800 transition"
        >
          <Settings size={14} className="text-slate-400" />
          <span>Settings & Profile</span>
        </Link>

        {/* Direct Sign Out Button */}
        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center justify-between rounded-xl px-2.5 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50 transition cursor-pointer text-left w-full border border-transparent hover:border-rose-100"
        >
          <span className="flex items-center gap-2">
            <LogOut size={14} className="text-rose-500" />
            <span>Sign Out</span>
          </span>
        </button>
      </div>
    </aside>
  )
}
