"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Menu, Search, User, LogOut, ExternalLink, ShieldCheck } from "lucide-react"

import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sidebar } from "./sidebar"
import { authService, UserProfile } from "@/lib/auth"

export function Header() {
  const router = useRouter()
  // 1. Initialize synchronously from local storage to eliminate content flash
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    return authService.getStoredUser()
  })

  // 2. Refresh asynchronously and attach live listeners for cross-tab & in-app auth changes
  useEffect(() => {
    let isMounted = true

    const syncUser = async () => {
      try {
        const u = await authService.getCurrentUser()
        if (isMounted && u) {
          setCurrentUser(u)
        }
      } catch {
        // Fallback to stored user if already set
      }
    }

    syncUser()

    const handleAuthChange = () => {
      const stored = authService.getStoredUser()
      if (stored) {
        setCurrentUser(stored)
      } else {
        syncUser()
      }
    }

    window.addEventListener("auth-change", handleAuthChange)
    window.addEventListener("storage", handleAuthChange)

    return () => {
      isMounted = false
      window.removeEventListener("auth-change", handleAuthChange)
      window.removeEventListener("storage", handleAuthChange)
    }
  }, [])

  const handleLogout = async () => {
    await authService.signOut()
    router.replace("/login?logged_out=true")
  }

  // 3. Compute dynamic user display name, avatar initials, and formatted role
  const getInitials = (name: string): string => {
    if (!name) return "U"
    const parts = name.trim().split(/\s+/).filter(Boolean)
    if (parts.length === 0) return "U"
    if (parts.length === 1) {
      return parts[0].slice(0, Math.min(2, parts[0].length)).toUpperCase()
    }
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
  }

  const formatRole = (role?: string): string => {
    if (!role) return "Student"
    const lower = role.toLowerCase().trim()
    if (lower === "user") return "Student"
    return lower.charAt(0).toUpperCase() + lower.slice(1)
  }

  const displayName =
    currentUser?.fullName?.trim() ||
    (currentUser?.email
      ? currentUser.email
          .split("@")[0]
          .split(/[._-]/)
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
          .join(" ")
      : "Badal Patel")

  const initials = getInitials(displayName)
  const displayRole = formatRole(currentUser?.role)

  return (
    <header className="flex h-16 items-center gap-4 border-b border-slate-200/80 bg-white/95 px-4 lg:px-8 sticky top-0 z-30 backdrop-blur-xl shadow-2xs">
      <Sheet>
        <SheetTrigger className="shrink-0 md:hidden p-2 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition cursor-pointer">
          <Menu className="h-5 w-5" />
          <span className="sr-only">Toggle navigation menu</span>
        </SheetTrigger>
        <SheetContent side="left" className="flex flex-col p-0 w-64 bg-white border-r border-slate-200">
          <Sidebar />
        </SheetContent>
      </Sheet>
      
      {/* Search Input Bar */}
      <div className="w-full flex-1 max-w-md">
        <div className="relative group">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
          <Input
            type="search"
            placeholder="Search district, indicator or data..."
            className="w-full appearance-none bg-slate-50/90 border-slate-200/90 pl-10 text-xs text-slate-800 placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-blue-500/20 focus-visible:border-blue-500 focus-visible:bg-white transition-all rounded-full h-10 shadow-2xs"
          />
        </div>
      </div>

      <div className="ml-auto flex items-center gap-3">
        {/* User Account Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center gap-2.5 rounded-full border border-slate-200 bg-white pl-1 pr-3 py-1 text-slate-700 hover:bg-slate-50 transition shadow-2xs cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-blue-500/20">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-[11px] font-bold text-white shadow-2xs uppercase">
              {initials}
            </div>
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-xs font-bold leading-tight text-[#101b4d]">
                {displayName}
              </span>
              <span className="text-[10px] font-medium text-slate-400 leading-none">
                {displayRole}
              </span>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 bg-white border border-slate-200 rounded-2xl shadow-xl p-1.5">
            <DropdownMenuGroup>
              <div className="px-3 py-2">
                <div className="flex items-center gap-2.5 mb-1.5">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-[11px] font-bold text-white uppercase">
                    {initials}
                  </div>
                  <div className="flex flex-col text-left min-w-0">
                    <span className="font-bold text-[#101b4d] text-xs truncate">
                      {displayName}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {displayRole}
                    </span>
                  </div>
                </div>
                {currentUser?.email && (
                  <div className="text-[11px] text-slate-500 truncate bg-slate-50 px-2 py-1 rounded-lg border border-slate-100">
                    {currentUser.email}
                  </div>
                )}
              </div>
            </DropdownMenuGroup>
            <DropdownMenuSeparator className="bg-slate-100 my-1" />
            <DropdownMenuItem 
              onClick={() => router.push("/dashboard")}
              className="cursor-pointer rounded-xl px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-700"
            >
              Dashboard Overview
            </DropdownMenuItem>
            <DropdownMenuItem 
              onClick={() => router.push("/dashboard/districts")}
              className="cursor-pointer rounded-xl px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-700"
            >
              District Analysis
            </DropdownMenuItem>
            <DropdownMenuItem 
              onClick={() => router.push("/dashboard/settings")}
              className="cursor-pointer rounded-xl px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-700"
            >
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-slate-100 my-1" />
            <DropdownMenuItem 
              onClick={handleLogout}
              className="cursor-pointer rounded-xl px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50 flex items-center justify-between"
            >
              <span>Sign Out</span>
              <LogOut className="h-3.5 w-3.5" />
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}

