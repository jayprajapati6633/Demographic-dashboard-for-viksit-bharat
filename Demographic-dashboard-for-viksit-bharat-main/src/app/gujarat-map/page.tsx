"use client"

import React from "react"
import DashboardLayout from "@/app/dashboard/layout"
import { GujaratDemographicMapSection } from "@/components/maps/GujaratDemographicMapSection"

export default function GujaratMapPage() {
  return (
    <DashboardLayout>
      <GujaratDemographicMapSection />
    </DashboardLayout>
  )
}
