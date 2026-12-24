"use client";

import { useState, useEffect } from "react";
import { User, ShieldCheck, Database, Bell, Check, Palette, Sparkles } from "lucide-react";
import { authService, UserProfile } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SettingsPage() {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    authService.getCurrentUser().then((u) => {
      if (u) setCurrentUser(u);
    });
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="flex flex-col gap-6 max-w-4xl pb-12">
      <div className="flex flex-col gap-1.5 border-b border-slate-100 pb-4">
        <h1 className="text-3xl font-extrabold tracking-tight text-[#101b4d]">Settings & Profile</h1>
        <p className="text-sm text-slate-500">
          Manage system configurations, user profile, and demographic visualization preferences
        </p>
      </div>

      <div className="grid gap-6">
        {/* Profile Card */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-4 mb-5">
            <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
              <User className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#101b4d]">Administrative Profile</h2>
              <p className="text-xs text-slate-500">Your account identity within Viksit Bharat 2047 Dashboard</p>
            </div>
          </div>

          <form onSubmit={handleSave} className="space-y-4 max-w-lg">
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-600">Full Name</Label>
              <Input
                defaultValue={currentUser?.fullName || "Administrative Officer"}
                className="rounded-xl border-slate-200 bg-white text-xs h-10 font-medium text-[#101b4d] shadow-2xs"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-600">Email Address</Label>
              <Input
                defaultValue={currentUser?.email || "admin@viksitbharat.gov.in"}
                disabled
                className="rounded-xl border-slate-200 bg-slate-50 text-xs h-10 font-medium text-slate-500 shadow-2xs"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-600">Jurisdiction / Department</Label>
              <Input
                defaultValue="Government of Gujarat • Demographic & Planning Bureau"
                disabled
                className="rounded-xl border-slate-200 bg-slate-50 text-xs h-10 font-medium text-slate-500 shadow-2xs"
              />
            </div>

            <div className="pt-2">
              <Button
                type="submit"
                className="rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs h-10 px-5 shadow-xs cursor-pointer"
              >
                {saved ? (
                  <>
                    <Check className="mr-1.5 h-3.5 w-3.5" />
                    Changes Saved
                  </>
                ) : (
                  "Save Profile Changes"
                )}
              </Button>
            </div>
          </form>
        </div>

        {/* Theme & Visual Identity Card */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-4 mb-5">
            <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl">
              <Palette className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#101b4d]">Unified Theme & Design System</h2>
              <p className="text-xs text-slate-500">Color harmony and visual language configuration</p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="p-4 rounded-xl border border-blue-200 bg-blue-50/50 flex flex-col gap-1.5">
              <span className="text-xs font-bold text-[#101b4d]">Viksit Navy</span>
              <span className="text-[11px] text-slate-500 font-mono">#101b4d</span>
              <span className="text-[10px] text-blue-700 font-medium mt-1">Headings & Titles</span>
            </div>

            <div className="p-4 rounded-xl border border-blue-200 bg-blue-50/50 flex flex-col gap-1.5">
              <span className="text-xs font-bold text-blue-700">Royal Blue</span>
              <span className="text-[11px] text-slate-500 font-mono">#2563eb</span>
              <span className="text-[10px] text-blue-700 font-medium mt-1">Primary Buttons & Accent</span>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/80 flex flex-col gap-1.5">
              <span className="text-xs font-bold text-slate-700">Slate Canvas</span>
              <span className="text-[11px] text-slate-500 font-mono">#f8fafc</span>
              <span className="text-[10px] text-slate-500 font-medium mt-1">Background Surface</span>
            </div>
          </div>
        </div>

        {/* InsForge Backend Status */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-4 mb-4">
            <div className="p-2.5 bg-violet-50 text-violet-600 rounded-xl">
              <Database className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#101b4d]">InsForge Cloud BaaS Connection</h2>
              <p className="text-xs text-slate-500">Backend database and authentication service</p>
            </div>
          </div>

          <div className="space-y-3 text-xs text-slate-600">
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
              <span className="font-semibold text-[#101b4d]">Database Table</span>
              <code className="font-mono bg-white px-2 py-0.5 rounded border text-blue-700 font-semibold">
                gujarat_districts
              </code>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
              <span className="font-semibold text-[#101b4d]">Districts Seeded</span>
              <span className="text-emerald-700 font-bold">33 of 33 Districts</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
