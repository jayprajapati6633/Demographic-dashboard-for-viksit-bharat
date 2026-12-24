"use client";

import { useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function RedirectContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const district = searchParams.get("district");
    if (district) {
      router.replace(`/dashboard/ai-predictions?district=${encodeURIComponent(district)}`);
    } else {
      router.replace("/dashboard/ai-predictions");
    }
  }, [router, searchParams]);

  return (
    <div className="flex h-screen w-full items-center justify-center bg-slate-50">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
        <p className="text-sm font-medium text-slate-600">Navigating to AI Predictions...</p>
      </div>
    </div>
  );
}

export default function AiPredictionsRedirect() {
  return (
    <Suspense fallback={null}>
      <RedirectContent />
    </Suspense>
  );
}
