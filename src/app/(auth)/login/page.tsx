"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  Loader2,
  CheckCircle2,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { authService } from "@/lib/auth"
import { isKeyPastedAsUrl } from "@/lib/insforge"
import { AuthHeroShowcase } from "@/components/auth/AuthHeroShowcase"

export default function LoginPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [socialLoading, setSocialLoading] = useState<string | null>(null)
  const [error, setError] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [loggedOutNotice, setLoggedOutNotice] = useState(false)
  const [redirectNotice, setRedirectNotice] = useState(false)

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search)
      if (params.get("logged_out") === "true") {
        setLoggedOutNotice(true)
      }
      if (params.get("redirect")) {
        setRedirectNotice(true)
      }
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    const formData = new FormData(e.currentTarget)
    const submittedEmail = email.trim() || (formData.get("email") as string)?.trim() || ""
    const submittedPassword = password || (formData.get("password") as string) || ""

    if (!submittedEmail || !submittedPassword) {
      setError("Please enter your email and password.")
      setIsLoading(false)
      return
    }

    try {
      const res = await authService.signIn(submittedEmail, submittedPassword)
      if (!res.success) {
        setError(res.error || "Invalid email or password.")
        setIsLoading(false)
        return
      }

      const params = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null
      const redirectPath = params?.get("redirect") || "/dashboard"
      router.push(redirectPath)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred during login.")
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
    <div className="relative min-h-screen lg:h-screen lg:max-h-screen w-full flex items-center justify-center bg-gradient-to-br from-[#f8fbff] via-[#f1f6fd] to-[#e6effa] text-slate-800 lg:overflow-hidden p-3 sm:p-5 lg:p-6 xl:p-8 selection:bg-blue-600 selection:text-white">
      {/* Decorative ambient background grid & orbs */}
      <div className="absolute inset-0 bg-[radial-gradient(#3b82f612_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
      <div className="absolute top-10 left-10 w-96 h-96 rounded-full bg-blue-300/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-80 h-80 rounded-full bg-sky-300/15 blur-3xl pointer-events-none" />

      {/* Top Right "Back to Home" Button */}
      <div className="absolute top-4 right-4 sm:top-5 sm:right-6 lg:top-6 lg:right-8 z-30">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border border-slate-200/90 bg-white/90 backdrop-blur-md text-xs font-semibold text-slate-700 hover:text-blue-600 hover:border-blue-200 hover:bg-white shadow-2xs hover:shadow-xs transition-all"
        >
          <ArrowLeft size={14} />
          <span>Back to Home</span>
        </Link>
      </div>

      {/* Main Centered Composition */}
      <div className="w-full max-w-[1140px] xl:max-w-[1200px] h-full max-h-[620px] flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-8 xl:gap-10 relative z-10">
        {/* LEFT SHOWCASE PANEL: Unified Glassmorphic Hero Stage */}
        <AuthHeroShowcase />

        {/* RIGHT SECTION: Floating Elevated Sign In Card */}
        <div className="w-full lg:w-[390px] xl:w-[400px] shrink-0 flex items-center justify-center z-20">
          <div className="w-full rounded-3xl bg-white p-4 sm:p-5 shadow-[0_24px_60px_-15px_rgba(30,58,138,0.12)] border border-slate-100 relative">
            {/* Heading */}
            <div className="text-center mb-2.5">
              <h2 className="text-xl sm:text-2xl font-black text-[#101b4d] tracking-tight">
                Welcome Back
              </h2>
              <p className="text-[11px] text-slate-500 mt-0.5 font-normal leading-relaxed">
                Sign in to your account to continue exploring Gujarat&apos;s demographic data.
              </p>
            </div>

            {/* Notices */}
            {loggedOutNotice && (
              <div className="bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-[11px] p-2 rounded-xl font-medium flex items-center gap-1.5 mb-2 shadow-2xs">
                <CheckCircle2 size={13} className="text-emerald-600 shrink-0" />
                <span>You have signed out. Sign in anytime to access your dashboard.</span>
              </div>
            )}

            {redirectNotice && !loggedOutNotice && (
              <div className="bg-blue-50 border border-blue-200/80 text-blue-800 text-[11px] p-2 rounded-xl font-medium flex items-center gap-1.5 mb-2 shadow-2xs">
                <Lock size={13} className="text-blue-600 shrink-0" />
                <span>Please sign in to access the dashboard.</span>
              </div>
            )}

            {isKeyPastedAsUrl && (
              <div className="bg-amber-500/15 border border-amber-500/40 text-amber-900 text-[10.5px] p-2 rounded-xl space-y-0.5 mb-2 shadow-2xs">
                <p className="font-semibold text-amber-950 flex items-center gap-1">
                  <span>⚠️</span>
                  <span>InsForge Notice</span>
                </p>
                <p className="leading-relaxed">
                  Connect your live project with the Base URL in <code className="bg-amber-500/20 px-1 py-0.2 rounded font-mono font-medium">.env.local</code>.
                </p>
              </div>
            )}

            {error && (
              <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs p-2 rounded-xl font-medium mb-2">
                {error}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-2">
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
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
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
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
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

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between pt-0.5">
                <label className="flex items-center gap-1.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-3.5 w-3.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500 accent-blue-600 cursor-pointer"
                  />
                  <span className="text-[10.5px] font-medium text-slate-600">Remember me</span>
                </label>
                <Link
                  href="/forgot-password"
                  className="text-[10.5px] font-semibold text-blue-600 hover:text-blue-700 hover:underline"
                >
                  Forgot password?
                </Link>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-9 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-semibold text-xs shadow-md shadow-blue-600/25 flex items-center justify-center gap-1.5 transition-all cursor-pointer mt-0.5"
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <span>Sign In</span>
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
                  or continue with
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
                  title="Continue with Google"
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
                  title="Continue with GitHub"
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
                  title="Continue with Microsoft"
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
                Don&apos;t have an account?{" "}
                <Link
                  href="/signup"
                  className="text-blue-600 hover:text-blue-700 font-semibold hover:underline"
                >
                  Create an account
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
