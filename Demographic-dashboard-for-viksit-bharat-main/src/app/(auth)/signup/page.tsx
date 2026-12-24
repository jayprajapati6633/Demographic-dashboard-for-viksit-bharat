"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  Loader2,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { authService, clearLocalUsersCache } from "@/lib/auth"
import { isKeyPastedAsUrl } from "@/lib/insforge"
import { AuthHeroShowcase } from "@/components/auth/AuthHeroShowcase"

export default function SignupPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [socialLoading, setSocialLoading] = useState<string | null>(null)
  const [error, setError] = useState("")
  const [resetSuccess, setResetSuccess] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const handleResetCache = () => {
    clearLocalUsersCache()
    setResetSuccess(true)
    setError("")
    setTimeout(() => setResetSuccess(false), 3000)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    const formData = new FormData(e.currentTarget)
    const name = (formData.get("name") as string)?.trim() || ""
    const email = (formData.get("email") as string)?.trim() || ""
    const password = formData.get("password") as string
    const confirmPassword = formData.get("confirmPassword") as string

    if (!name || !email || !password) {
      setError("Please fill out all required fields.")
      setIsLoading(false)
      return
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.")
      setIsLoading(false)
      return
    }

    try {
      const res = await authService.signUp(email, password, name)
      if (!res.success) {
        setError(res.error || "Failed to create account in InsForge.")
        setIsLoading(false)
        return
      }

      router.push("/dashboard")
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An unexpected authentication error occurred.")
      setIsLoading(false)
    }
  }

  const handleSocialLogin = async (provider: string) => {
    setSocialLoading(provider)
    setError("")
    try {
      const res = await authService.signInWithOAuth(provider)
      if (res.success) {
        const params = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null
        const redirectPath = params?.get("redirect") || "/dashboard"
        router.push(redirectPath)
      } else {
        setError(res.error || `Failed to sign in with ${provider}`)
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : `Failed to sign in with ${provider}`)
    } finally {
      setSocialLoading(null)
    }
  }

  return (
    <div className="relative min-h-screen lg:h-screen lg:max-h-screen w-full flex items-center justify-center bg-gradient-to-br from-[#f8fbff] via-[#f1f6fd] to-[#e6effa] text-slate-800 lg:overflow-hidden p-4 sm:p-6 lg:p-8 xl:p-10 selection:bg-blue-600 selection:text-white">
      {/* Ambient background glows */}
      <div className="absolute top-10 left-10 w-96 h-96 rounded-full bg-blue-200/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/3 w-80 h-80 rounded-full bg-sky-200/20 blur-3xl pointer-events-none" />

      {/* Top Right "Back to Home" Button */}
      <div className="absolute top-5 right-5 lg:top-7 lg:right-10 z-30">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border border-slate-200/90 bg-white/90 backdrop-blur-xs text-xs font-semibold text-slate-700 hover:text-blue-600 hover:border-blue-200 hover:bg-white shadow-2xs transition-all"
        >
          <ArrowLeft size={14} />
          <span>Back to Home</span>
        </Link>
      </div>

      {/* Centered Main Content Container with Tight Proximity */}
      <div className="w-full max-w-[1140px] xl:max-w-[1200px] h-full max-h-[620px] flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-8 xl:gap-10 relative z-10">
        {/* LEFT SHOWCASE PANEL: Dedicated AuthHeroShowcase Component */}
        <AuthHeroShowcase />

        {/* RIGHT SECTION: Floating Sign Up Card */}
        <div className="w-full lg:w-[390px] xl:w-[400px] shrink-0 flex items-center justify-center z-20">
          <div className="w-full rounded-3xl bg-white p-4 sm:p-5 shadow-[0_20px_50px_rgba(30,58,138,0.08)] border border-slate-100 relative">
            {/* Heading */}
            <div className="text-center mb-2.5">
              <h2 className="text-xl sm:text-2xl font-black text-[#101b4d] tracking-tight">
                Create an account
              </h2>
              <p className="text-[11px] text-slate-500 mt-0.5 font-normal leading-relaxed">
                Register to save customized views, reports, and AI projections.
              </p>
            </div>

            {/* Notices */}
            {isKeyPastedAsUrl && (
              <div className="bg-amber-500/15 border border-amber-500/40 text-amber-900 text-xs p-2 rounded-xl space-y-0.5 mb-2 shadow-2xs">
                <p className="font-semibold text-amber-950 flex items-center gap-1 text-[11px]">
                  <span>⚠️</span>
                  <span>InsForge Notice</span>
                </p>
                <p className="text-[10px] leading-relaxed">
                  Connect your live project with the Base URL in <code className="bg-amber-500/20 px-1 py-0.2 rounded font-mono font-medium">.env.local</code>.
                </p>
              </div>
            )}

            {error && (
              <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs p-2 rounded-xl space-y-1 font-medium mb-2">
                <div className="text-[11px]">{error}</div>
                {error.includes("already registered") && (
                  <div className="flex items-center gap-2 pt-0.5 text-[10.5px] border-t border-rose-200/60">
                    <Link href="/login" className="underline font-semibold hover:text-blue-700">
                      Sign in instead
                    </Link>
                    <span>•</span>
                    <button
                      type="button"
                      onClick={handleResetCache}
                      className="underline hover:text-blue-700 cursor-pointer"
                    >
                      Clear demo cache
                    </button>
                  </div>
                )}
              </div>
            )}

            {resetSuccess && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] p-2 rounded-xl font-medium mb-2">
                Local demo cache cleared! You can now register this email address.
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-2">
              {/* Full Name */}
              <div className="space-y-0.5">
                <Label htmlFor="name" className="text-[11px] font-semibold text-slate-700">
                  Full Name
                </Label>
                <div className="relative">
                  <User className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400 pointer-events-none" />
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="e.g. Dr. Rajesh Patel"
                    required
                    className="h-8.5 rounded-xl border-slate-200 bg-white pl-8 pr-3 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-2xs"
                  />
                </div>
              </div>

              {/* Email Address */}
              <div className="space-y-0.5">
                <Label htmlFor="email" className="text-[11px] font-semibold text-slate-700">
                  Email address
                </Label>
                <div className="relative">
                  <Mail className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400 pointer-events-none" />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="admin@viksitbharat.gov.in"
                    required
                    className="h-8.5 rounded-xl border-slate-200 bg-white pl-8 pr-3 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-2xs"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-0.5">
                <Label htmlFor="password" className="text-[11px] font-semibold text-slate-700">
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400 pointer-events-none" />
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    required
                    className="h-8.5 rounded-xl border-slate-200 bg-white pl-8 pr-8 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-2xs"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none cursor-pointer"
                  >
                    {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div className="space-y-0.5">
                <Label htmlFor="confirmPassword" className="text-[11px] font-semibold text-slate-700">
                  Confirm Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400 pointer-events-none" />
                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Repeat password"
                    required
                    className="h-8.5 rounded-xl border-slate-200 bg-white pl-8 pr-8 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-2xs"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none cursor-pointer"
                  >
                    {showConfirmPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-9 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-md shadow-blue-600/25 flex items-center justify-center gap-1.5 transition-all cursor-pointer mt-1"
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <span>Create Account</span>
                    <ArrowRight size={14} />
                  </>
                )}
              </Button>

              {/* Divider */}
              <div className="relative my-1.5 flex items-center justify-center">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200/90" />
                </div>
                <span className="relative bg-white px-2 text-[10px] font-medium text-slate-400">
                  or sign up with
                </span>
              </div>

              {/* 3-Column Social Buttons */}
              <div className="grid grid-cols-3 gap-1.5">
                {/* Google */}
                <button
                  type="button"
                  onClick={() => handleSocialLogin("Google")}
                  disabled={socialLoading !== null}
                  className="h-8 rounded-xl border border-slate-200/90 hover:border-slate-300 hover:bg-slate-50/80 bg-white text-[11px] font-semibold text-slate-700 flex items-center justify-center gap-1.5 transition-colors shadow-2xs cursor-pointer disabled:opacity-60"
                  title="Sign up with Google"
                >
                  {socialLoading === "Google" ? (
                    <Loader2 className="h-3 w-3 animate-spin text-blue-600" />
                  ) : (
                    <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24">
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                      />
                    </svg>
                  )}
                  <span>Google</span>
                </button>

                {/* GitHub */}
                <button
                  type="button"
                  onClick={() => handleSocialLogin("GitHub")}
                  disabled={socialLoading !== null}
                  className="h-8 rounded-xl border border-slate-200/90 hover:border-slate-300 hover:bg-slate-50/80 bg-white text-[11px] font-semibold text-slate-700 flex items-center justify-center gap-1.5 transition-colors shadow-2xs cursor-pointer disabled:opacity-60"
                  title="Sign up with GitHub"
                >
                  {socialLoading === "GitHub" ? (
                    <Loader2 className="h-3 w-3 animate-spin text-slate-800" />
                  ) : (
                    <svg className="w-3.5 h-3.5 fill-slate-900 shrink-0" viewBox="0 0 24 24">
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                      />
                    </svg>
                  )}
                  <span>GitHub</span>
                </button>

                {/* Microsoft */}
                <button
                  type="button"
                  onClick={() => handleSocialLogin("Microsoft")}
                  disabled={socialLoading !== null}
                  className="h-8 rounded-xl border border-slate-200/90 hover:border-slate-300 hover:bg-slate-50/80 bg-white text-[11px] font-semibold text-slate-700 flex items-center justify-center gap-1.5 transition-colors shadow-2xs cursor-pointer disabled:opacity-60"
                  title="Sign up with Microsoft"
                >
                  {socialLoading === "Microsoft" ? (
                    <Loader2 className="h-3 w-3 animate-spin text-blue-600" />
                  ) : (
                    <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 21 21">
                      <path fill="#f25022" d="M1 1h9v9H1z" />
                      <path fill="#00a4ef" d="M1 11h9v9H1z" />
                      <path fill="#7fba00" d="M11 1h9v9h-9z" />
                      <path fill="#ffb900" d="M11 11h9v9h-9z" />
                    </svg>
                  )}
                  <span>Microsoft</span>
                </button>
              </div>

              {/* Footer */}
              <div className="text-center text-[11px] text-slate-500 pt-0.5">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="text-blue-600 hover:text-blue-700 font-semibold hover:underline"
                >
                  Sign in
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
