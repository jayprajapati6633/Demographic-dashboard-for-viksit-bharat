"use client";

import { useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function DistrictRedirectContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const district = searchParams.get("district");
    if (district) {
      router.replace(`/dashboard/districts?district=${encodeURIComponent(district)}`);
    } else {
      router.replace("/dashboard/districts");
    }
  }, [router, searchParams]);

  return (
    <div className="flex h-screen w-full items-center justify-center bg-slate-50">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
        <p className="text-sm font-medium text-slate-600">Navigating to District Analysis...</p>
      </div>
    </div>
  );
}

export default function DistrictAnalysisRedirect() {
  return (
    <Suspense fallback={null}>
      <DistrictRedirectContent />
    </Suspense>
  );
}
