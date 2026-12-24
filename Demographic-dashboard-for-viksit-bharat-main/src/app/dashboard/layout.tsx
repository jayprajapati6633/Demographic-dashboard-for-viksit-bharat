"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Loader2, ShieldAlert } from "lucide-react";

import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { authService } from "@/lib/auth";
import { ViksitBharatAiCopilot } from "@/components/ai/ViksitBharatAiCopilot";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    let isMounted = true;

    const checkAuthorization = async () => {
      const isOAuthRedirect =
        typeof window !== "undefined" &&
        (window.location.search.includes("insforge_code") ||
          window.location.search.includes("code="));

      // 1. Fast local verification (allow OAuth code exchange when returning from social login)
      const hasLocalToken = authService.isAuthenticated();
      if (!hasLocalToken && !isOAuthRedirect) {
        if (isMounted) {
          setIsAuthenticated(false);
          router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
        }
        return;
      }

      // 2. Validate current user session
      try {
        const user = await authService.getCurrentUser();
        if (!isMounted) return;

        if (!user) {
          setIsAuthenticated(false);
          router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
        } else {
          setIsAuthenticated(true);
        }
      } catch {
        if (!isMounted) return;
        setIsAuthenticated(false);
        router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
      }
    };

    checkAuthorization();

    // Listen to real-time auth/logout events across tabs and components
    const handleAuthChange = () => {
      const stillLoggedIn = authService.isAuthenticated();
      if (!stillLoggedIn) {
        setIsAuthenticated(false);
        router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
      }
    };

    window.addEventListener("auth-change", handleAuthChange);
    window.addEventListener("storage", handleAuthChange);

    return () => {
      isMounted = false;
      window.removeEventListener("auth-change", handleAuthChange);
      window.removeEventListener("storage", handleAuthChange);
    };
  }, [pathname, router]);

  // While checking auth status, display a secure loader to prevent content flash
  if (isAuthenticated === null) {
    return (
      <div className="flex min-h-screen w-full flex-col items-center justify-center bg-slate-50 p-4">
        <div className="flex flex-col items-center gap-3.5 text-center max-w-sm w-full p-8 bg-white rounded-3xl border border-slate-200/80 shadow-xl">
          <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <Loader2 className="h-7 w-7 animate-spin stroke-[2.2]" />
          </div>
          <div>
            <h2 className="text-base font-bold text-[#101b4d]">Verifying Authorization...</h2>
            <p className="text-xs text-slate-500 mt-1">
              Confirming secure access to Viksit Bharat Dashboard
            </p>
          </div>
        </div>
      </div>
    );
  }

  // If user is logged out, show access restricted and redirect
  if (isAuthenticated === false) {
    return (
      <div className="flex min-h-screen w-full flex-col items-center justify-center bg-slate-50 p-4">
        <div className="flex flex-col items-center gap-3.5 text-center max-w-sm w-full p-8 bg-white rounded-3xl border border-slate-200/80 shadow-xl">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
            <ShieldAlert className="h-7 w-7 stroke-[2.2]" />
          </div>
          <div>
            <h2 className="text-base font-bold text-rose-700">Access Restricted</h2>
            <p className="text-xs text-slate-500 mt-1">
              You are logged out. Redirecting to login...
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Authenticated: Render dashboard
  return (
    <div className="flex min-h-screen w-full flex-col md:flex-row bg-slate-50/60 text-slate-900">
      <div className="hidden md:block">
        <Sidebar />
      </div>
      <div className="flex flex-col flex-1 min-w-0">
        <Header />
        <main className="flex-1 items-start p-4 sm:p-6 lg:p-8 max-w-[1600px] w-full mx-auto">
          {children}
        </main>
      </div>
      <ViksitBharatAiCopilot />
    </div>
  );
}
