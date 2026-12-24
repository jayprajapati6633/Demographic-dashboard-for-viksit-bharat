"use client"

import { useState, useEffect } from "react"
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet"
import "leaflet/dist/leaflet.css"
import L from "leaflet"

import { Card, CardContent } from "@/components/ui/card"
import { DEMO_DATA_2024 } from "@/lib/demo-data"

// Fix for leaflet marker icons in Next.js
const icon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
})

// Hardcoded coordinates for some major Gujarat districts for demo purposes
const districtCoordinates: Record<string, [number, number]> = {
  "Ahmedabad": [23.0225, 72.5714],
  "Surat": [21.1702, 72.8311],
  "Vadodara": [22.3072, 73.1812],
  "Rajkot": [22.3039, 70.8022],
  "Bhavnagar": [21.7645, 72.1519],
  "Jamnagar": [22.4707, 70.0577],
  "Gandhinagar": [23.2156, 72.6369],
  "Junagadh": [21.5222, 70.4579],
  "Kutch": [23.7337, 69.8597],
  "Bharuch": [21.7051, 72.9959],
}

export default function GujaratMap() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="h-[600px] w-full flex items-center justify-center bg-muted/20 rounded-md border">
        Loading Map...
      </div>
    )
  }

  return (
    <div className="h-[600px] w-full rounded-md overflow-hidden border">
      <MapContainer 
        center={[22.2587, 71.1924]} // Center of Gujarat
        zoom={7} 
        style={{ height: "100%", width: "100%" }}
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ'
          url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}"
        />
        
        {DEMO_DATA_2024.map((district) => {
          const coords = districtCoordinates[district.district]
          if (!coords) return null

          return (
            <Marker key={district.district} position={coords} icon={icon}>
              <Popup>
                <div className="p-1">
                  <h3 className="font-bold text-base mb-2">{district.district}</h3>
                  <div className="text-sm space-y-1">
                    <p><span className="font-semibold">Population:</span> {(district.population.total / 1000000).toFixed(2)}M</p>
                    <p><span className="font-semibold">Literacy:</span> {district.education.literacyRate.toFixed(1)}%</p>
                    <p><span className="font-semibold">Employment:</span> {district.employment.employmentRate.toFixed(1)}%</p>
                  </div>
                </div>
              </Popup>
            </Marker>
          )
        })}
      </MapContainer>
    </div>
  )
}
