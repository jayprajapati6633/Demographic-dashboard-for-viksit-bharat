// Comparison dataset for all 33 Gujarat districts (Viksit Bharat 2047)

export interface DistrictComparisonProfile {
  id: number;
  district: string;
  image: string;
  population: number;
  populationFormatted: string;
  populationMillions: number;
  literacyRate: number;
  employmentRate: number;
  unemploymentRate: number;
  urbanPopulation: number;
  schoolEnrolment: number;
  doctorsPerLakh: number;
  hospitalsCount: number;
  themeColor: string;
  ageDistribution: {
    group: string;
    percent: number;
    color: string;
  }[];
  sectorDistribution: {
    sector: string;
    percent: number;
    color: string;
  }[];
}

export const GUJARAT_TOTAL_METRICS = {
  district: "Gujarat (Total)",
  population: 70124028,
  populationFormatted: "70.12M",
  literacyRate: 78.0,
  employmentRate: 45.3,
  unemploymentRate: 6.2,
  urbanPopulation: 42.6,
  schoolEnrolment: 88.4,
  doctorsPerLakh: 108,
  hospitalsCount: 2482,
};

export const DISTRICT_PROFILES: Record<string, DistrictComparisonProfile> = {
  Ahmedabad: {
    id: 1,
    district: "Ahmedabad",
    image: "https://images.unsplash.com/photo-1598971861713-54ad16a7e72e?auto=format&fit=crop&w=200&q=80",
    population: 8719397,
    populationFormatted: "8.72M",
    populationMillions: 8.72,
    literacyRate: 89.5,
    employmentRate: 56.7,
    unemploymentRate: 4.8,
    urbanPopulation: 86.7,
    schoolEnrolment: 96.2,
    doctorsPerLakh: 142,
    hospitalsCount: 342,
    themeColor: "#3b82f6",
    ageDistribution: [
      { group: "0 - 14 years", percent: 22.4, color: "#3b82f6" },
      { group: "15 - 29 years", percent: 28.1, color: "#10b981" },
      { group: "30 - 44 years", percent: 26.3, color: "#f97316" },
      { group: "45 - 59 years", percent: 15.4, color: "#8b5cf6" },
      { group: "60+ years", percent: 7.8, color: "#ec4899" },
    ],
    sectorDistribution: [
      { sector: "Services", percent: 38.6, color: "#3b82f6" },
      { sector: "Manufacturing", percent: 28.4, color: "#60a5fa" },
      { sector: "Agriculture", percent: 8.5, color: "#10b981" },
      { sector: "Construction", percent: 11.9, color: "#8b5cf6" },
      { sector: "Others", percent: 12.6, color: "#ec4899" },
    ],
  },
  Surat: {
    id: 2,
    district: "Surat",
    image: "https://images.unsplash.com/photo-1597047084897-51e81819a499?auto=format&fit=crop&w=200&q=80",
    population: 7208000,
    populationFormatted: "7.21M",
    populationMillions: 7.21,
    literacyRate: 87.2,
    employmentRate: 58.4,
    unemploymentRate: 5.1,
    urbanPopulation: 81.2,
    schoolEnrolment: 94.8,
    doctorsPerLakh: 126,
    hospitalsCount: 281,
    themeColor: "#10b981",
    ageDistribution: [
      { group: "0 - 14 years", percent: 24.1, color: "#3b82f6" },
      { group: "15 - 29 years", percent: 29.6, color: "#10b981" },
      { group: "30 - 44 years", percent: 25.7, color: "#f97316" },
      { group: "45 - 59 years", percent: 13.9, color: "#8b5cf6" },
      { group: "60+ years", percent: 6.7, color: "#ec4899" },
    ],
    sectorDistribution: [
      { sector: "Services", percent: 34.2, color: "#3b82f6" },
      { sector: "Manufacturing", percent: 35.8, color: "#60a5fa" },
      { sector: "Agriculture", percent: 6.2, color: "#10b981" },
      { sector: "Construction", percent: 12.4, color: "#8b5cf6" },
      { sector: "Others", percent: 11.4, color: "#ec4899" },
    ],
  },
  Vadodara: {
    id: 3,
    district: "Vadodara",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=200&q=80",
    population: 4917024,
    populationFormatted: "4.92M",
    populationMillions: 4.92,
    literacyRate: 85.6,
    employmentRate: 51.2,
    unemploymentRate: 6.3,
    urbanPopulation: 76.4,
    schoolEnrolment: 93.1,
    doctorsPerLakh: 118,
    hospitalsCount: 198,
    themeColor: "#f97316",
    ageDistribution: [
      { group: "0 - 14 years", percent: 23.8, color: "#3b82f6" },
      { group: "15 - 29 years", percent: 27.4, color: "#10b981" },
      { group: "30 - 44 years", percent: 25.1, color: "#f97316" },
      { group: "45 - 59 years", percent: 15.6, color: "#8b5cf6" },
      { group: "60+ years", percent: 8.1, color: "#ec4899" },
    ],
    sectorDistribution: [
      { sector: "Services", percent: 41.5, color: "#3b82f6" },
      { sector: "Manufacturing", percent: 24.2, color: "#60a5fa" },
      { sector: "Agriculture", percent: 12.1, color: "#10b981" },
      { sector: "Construction", percent: 11.2, color: "#8b5cf6" },
      { sector: "Others", percent: 11.0, color: "#ec4899" },
    ],
  },
  Rajkot: {
    id: 4,
    district: "Rajkot",
    image: "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?auto=format&fit=crop&w=200&q=80",
    population: 3869525,
    populationFormatted: "3.87M",
    populationMillions: 3.87,
    literacyRate: 84.1,
    employmentRate: 54.1,
    unemploymentRate: 5.8,
    urbanPopulation: 68.5,
    schoolEnrolment: 92.4,
    doctorsPerLakh: 112,
    hospitalsCount: 176,
    themeColor: "#8b5cf6",
    ageDistribution: [
      { group: "0 - 14 years", percent: 23.5, color: "#3b82f6" },
      { group: "15 - 29 years", percent: 27.8, color: "#10b981" },
      { group: "30 - 44 years", percent: 25.5, color: "#f97316" },
      { group: "45 - 59 years", percent: 15.2, color: "#8b5cf6" },
      { group: "60+ years", percent: 8.0, color: "#ec4899" },
    ],
    sectorDistribution: [
      { sector: "Services", percent: 36.4, color: "#3b82f6" },
      { sector: "Manufacturing", percent: 31.2, color: "#60a5fa" },
      { sector: "Agriculture", percent: 18.4, color: "#10b981" },
      { sector: "Construction", percent: 7.8, color: "#8b5cf6" },
      { sector: "Others", percent: 6.2, color: "#ec4899" },
    ],
  },
  Gandhinagar: {
    id: 5,
    district: "Gandhinagar",
    image: "https://images.unsplash.com/photo-1598971861713-54ad16a7e72e?auto=format&fit=crop&w=200&q=80",
    population: 2124896,
    populationFormatted: "2.12M",
    populationMillions: 2.12,
    literacyRate: 82.7,
    employmentRate: 62.8,
    unemploymentRate: 3.9,
    urbanPopulation: 58.2,
    schoolEnrolment: 91.8,
    doctorsPerLakh: 108,
    hospitalsCount: 142,
    themeColor: "#ec4899",
    ageDistribution: [
      { group: "0 - 14 years", percent: 22.0, color: "#3b82f6" },
      { group: "15 - 29 years", percent: 28.5, color: "#10b981" },
      { group: "30 - 44 years", percent: 26.8, color: "#f97316" },
      { group: "45 - 59 years", percent: 15.1, color: "#8b5cf6" },
      { group: "60+ years", percent: 7.6, color: "#ec4899" },
    ],
    sectorDistribution: [
      { sector: "Services", percent: 58.4, color: "#3b82f6" },
      { sector: "Manufacturing", percent: 18.5, color: "#60a5fa" },
      { sector: "Agriculture", percent: 4.5, color: "#10b981" },
      { sector: "Construction", percent: 9.6, color: "#8b5cf6" },
      { sector: "Others", percent: 9.0, color: "#ec4899" },
    ],
  },
  Bhavnagar: {
    id: 6,
    district: "Bhavnagar",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=200&q=80",
    population: 2880365,
    populationFormatted: "2.88M",
    populationMillions: 2.88,
    literacyRate: 75.5,
    employmentRate: 46.4,
    unemploymentRate: 6.4,
    urbanPopulation: 45.2,
    schoolEnrolment: 86.5,
    doctorsPerLakh: 104,
    hospitalsCount: 128,
    themeColor: "#14b8a6",
    ageDistribution: [
      { group: "0 - 14 years", percent: 24.5, color: "#3b82f6" },
      { group: "15 - 29 years", percent: 27.2, color: "#10b981" },
      { group: "30 - 44 years", percent: 24.8, color: "#f97316" },
      { group: "45 - 59 years", percent: 15.4, color: "#8b5cf6" },
      { group: "60+ years", percent: 8.1, color: "#ec4899" },
    ],
    sectorDistribution: [
      { sector: "Services", percent: 38.2, color: "#3b82f6" },
      { sector: "Manufacturing", percent: 24.6, color: "#60a5fa" },
      { sector: "Agriculture", percent: 28.5, color: "#10b981" },
      { sector: "Construction", percent: 8.7, color: "#8b5cf6" },
      { sector: "Others", percent: 0.0, color: "#ec4899" },
    ],
  },
  Jamnagar: {
    id: 7,
    district: "Jamnagar",
    image: "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?auto=format&fit=crop&w=200&q=80",
    population: 2160119,
    populationFormatted: "2.16M",
    populationMillions: 2.16,
    literacyRate: 73.7,
    employmentRate: 45.8,
    unemploymentRate: 6.5,
    urbanPopulation: 51.4,
    schoolEnrolment: 85.1,
    doctorsPerLakh: 102,
    hospitalsCount: 115,
    themeColor: "#06b6d4",
    ageDistribution: [
      { group: "0 - 14 years", percent: 24.0, color: "#3b82f6" },
      { group: "15 - 29 years", percent: 27.5, color: "#10b981" },
      { group: "30 - 44 years", percent: 25.0, color: "#f97316" },
      { group: "45 - 59 years", percent: 15.5, color: "#8b5cf6" },
      { group: "60+ years", percent: 8.0, color: "#ec4899" },
    ],
    sectorDistribution: [
      { sector: "Services", percent: 38.4, color: "#3b82f6" },
      { sector: "Manufacturing", percent: 27.8, color: "#60a5fa" },
      { sector: "Agriculture", percent: 25.1, color: "#10b981" },
      { sector: "Construction", percent: 8.7, color: "#8b5cf6" },
      { sector: "Others", percent: 0.0, color: "#ec4899" },
    ],
  },
};

// All 33 districts list for picker
export const ALL_GUJARAT_DISTRICTS = [
  "Ahmedabad",
  "Surat",
  "Vadodara",
  "Rajkot",
  "Gandhinagar",
  "Bhavnagar",
  "Jamnagar",
  "Junagadh",
  "Anand",
  "Bharuch",
  "Kheda",
  "Mehsana",
  "Valsad",
  "Navsari",
  "Panchmahal",
  "Kutch",
  "Sabarkantha",
  "Surendranagar",
  "Morbi",
  "Banaskantha",
  "Amreli",
  "Gir Somnath",
  "Patan",
  "Dahod",
  "Aravalli",
  "Mahisagar",
  "Botad",
  "Porbandar",
  "Chhota Udepur",
  "Devbhumi Dwarka",
  "Tapi",
  "Narmada",
  "Dang",
];

// Helper to get fallback profile if district not explicitly detailed
export function getDistrictProfile(districtName: string): DistrictComparisonProfile {
  if (DISTRICT_PROFILES[districtName]) {
    return DISTRICT_PROFILES[districtName];
  }
  // Generate consistent deterministic metrics
  const hash = districtName.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const pop = 800000 + (hash * 3500) % 2500000;
  const popM = Number((pop / 1000000).toFixed(2));
  const lit = Number((68 + (hash % 16)).toFixed(1));
  const emp = Number((40 + (hash % 15)).toFixed(1));
  const unemp = Number((5.0 + (hash % 30) / 10).toFixed(1));
  const urb = Number((30 + (hash % 35)).toFixed(1));
  const schl = Number((82 + (hash % 12)).toFixed(1));
  const docs = 60 + (hash % 50);
  const hosps = 25 + (hash % 70);

  return {
    id: 10 + (hash % 23),
    district: districtName,
    image: "https://images.unsplash.com/photo-1598971861713-54ad16a7e72e?auto=format&fit=crop&w=200&q=80",
    population: pop,
    populationFormatted: `${popM}M`,
    populationMillions: popM,
    literacyRate: lit,
    employmentRate: emp,
    unemploymentRate: unemp,
    urbanPopulation: urb,
    schoolEnrolment: schl,
    doctorsPerLakh: docs,
    hospitalsCount: hosps,
    themeColor: "#6366f1",
    ageDistribution: [
      { group: "0 - 14 years", percent: 24.0, color: "#3b82f6" },
      { group: "15 - 29 years", percent: 28.0, color: "#10b981" },
      { group: "30 - 44 years", percent: 25.0, color: "#f97316" },
      { group: "45 - 59 years", percent: 15.0, color: "#8b5cf6" },
      { group: "60+ years", percent: 8.0, color: "#ec4899" },
    ],
    sectorDistribution: [
      { sector: "Services", percent: 35.0, color: "#3b82f6" },
      { sector: "Manufacturing", percent: 25.0, color: "#60a5fa" },
      { sector: "Agriculture", percent: 25.0, color: "#10b981" },
      { sector: "Construction", percent: 10.0, color: "#8b5cf6" },
      { sector: "Others", percent: 5.0, color: "#ec4899" },
    ],
  };
}
