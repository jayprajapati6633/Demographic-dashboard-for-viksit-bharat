import { DEMO_DATA_2026 } from "@/lib/demo-data";
import { insforge, isInsForgeLive, supabase } from "@/lib/insforge";
import { IndicatorType } from "./districtColors";

// Standard normalisation mapping
const NAME_MAP: Record<string, string> = {
  "dang": "Dang",
  "dangs": "Dang",
  "the dangs": "Dang",
  "chhota udaipur": "Chhota Udepur",
  "chhota udepur": "Chhota Udepur",
  "mehsana": "Mehsana",
  "mahesana": "Mehsana",
  "kutch": "Kutch",
  "kachchh": "Kutch",
  "sabarkantha": "Sabarkantha",
  "sabar kantha": "Sabarkantha",
  "banaskantha": "Banaskantha",
  "banswara": "Banaskantha",
  "vav-tharad": "Banaskantha", // Historical / bifurcated area in GeoJSON
  "panchmahal": "Panchmahal",
  "panch mahals": "Panchmahal",
  "devbhumi dwarka": "Devbhumi Dwarka",
  "gir somnath": "Gir Somnath"
};

export function normalizeDistrictName(rawName: string): string {
  if (!rawName) return "";
  const cleaned = rawName.trim().toLowerCase();
  if (NAME_MAP[cleaned]) {
    return NAME_MAP[cleaned];
  }

  // Check matching district in DEMO_DATA_2026 case-insensitively
  const match = DEMO_DATA_2026.find(
    (d) => d.district.toLowerCase() === cleaned
  );
  if (match) return match.district;

  return rawName.trim();
}

export interface DistrictStats {
  district: string;
  population?: {
    total: number;
    male?: number;
    female?: number;
    urban?: number;
    rural?: number;
    density?: number;
    growthRate?: number;
  };
  education?: {
    literacyRate: number;
    maleLiteracy?: number;
    femaleLiteracy?: number;
    schoolsCount?: number;
  };
  employment?: {
    employmentRate: number;
    unemploymentRate?: number;
    workforceParticipation?: number;
  };
  health?: {
    lifeExpectancy: number;
    hospitalsCount?: number;
    infantMortalityRate?: number;
  };
  urbanizationRate?: number;
}

// In-memory cache for all district data to prevent redundant network requests
let cachedDistrictsMap: Map<string, DistrictStats> | null = null;
let cachedGeoJson: GeoJSON.FeatureCollection | null = null;

export function getLocalDistrictData(districtName: string): DistrictStats | null {
  const normalized = normalizeDistrictName(districtName);
  const found = DEMO_DATA_2026.find(
    (d) => d.district.toLowerCase() === normalized.toLowerCase()
  );
  if (!found) return null;

  const urbanizationRate =
    found.population.urban && found.population.total
      ? (found.population.urban / found.population.total) * 100
      : undefined;

  return {
    ...found,
    urbanizationRate
  };
}

export async function fetchAllDistrictsData(): Promise<Map<string, DistrictStats>> {
  if (cachedDistrictsMap) {
    return cachedDistrictsMap;
  }

  const map = new Map<string, DistrictStats>();

  // Initialize with local verified demo data
  for (const item of DEMO_DATA_2026) {
    const norm = normalizeDistrictName(item.district);
    const urbanizationRate =
      item.population.urban && item.population.total
        ? (item.population.urban / item.population.total) * 100
        : undefined;

    map.set(norm.toLowerCase(), {
      ...item,
      urbanizationRate
    });
  }

  // Connect to InsForge if live and augment with any live database rows
  if (isInsForgeLive) {
    try {
      const { data: dbDistricts, error: distError } = await supabase
        .from("districts")
        .select("id, name");

      if (!distError && dbDistricts && dbDistricts.length > 0) {
        const { data: popData } = await supabase
          .from("population_data")
          .select("*")
          .eq("year", 2026);

        const { data: eduData } = await supabase
          .from("education_data")
          .select("*")
          .eq("year", 2026);

        const { data: empData } = await supabase
          .from("employment_data")
          .select("*")
          .eq("year", 2026);

        const { data: healthData } = await supabase
          .from("health_data")
          .select("*")
          .eq("year", 2026);

        for (const dist of dbDistricts) {
          const norm = normalizeDistrictName(dist.name).toLowerCase();
          const p = popData?.find((x) => x.district_id === dist.id);
          const e = eduData?.find((x) => x.district_id === dist.id);
          const em = empData?.find((x) => x.district_id === dist.id);
          const h = healthData?.find((x) => x.district_id === dist.id);

          const existing = map.get(norm);
          if (p || e || em || h) {
            map.set(norm, {
              district: dist.name,
              population: p
                ? {
                    total: Number(p.total_population),
                    male: Number(p.male_population),
                    female: Number(p.female_population),
                    urban: Number(p.urban_population),
                    rural: Number(p.rural_population),
                    density: Number(p.population_density),
                    growthRate: Number(p.growth_rate)
                  }
                : existing?.population,
              education: e
                ? {
                    literacyRate: Number(e.overall_literacy_rate),
                    maleLiteracy: Number(e.male_literacy_rate),
                    femaleLiteracy: Number(e.female_literacy_rate),
                    schoolsCount: existing?.education?.schoolsCount
                  }
                : existing?.education,
              employment: em
                ? {
                    employmentRate: Number(em.employment_rate),
                    unemploymentRate: Number(em.unemployment_rate),
                    workforceParticipation: Number(em.workforce_participation)
                  }
                : existing?.employment,
              health: h
                ? {
                    lifeExpectancy: Number(h.life_expectancy),
                    hospitalsCount: Number(h.hospitals_count),
                    infantMortalityRate: Number(h.infant_mortality_rate)
                  }
                : existing?.health,
              urbanizationRate:
                p && p.urban_population && p.total_population
                  ? (Number(p.urban_population) / Number(p.total_population)) * 100
                  : existing?.urbanizationRate
            });
          }
        }
      }
    } catch {
      // Graceful fallback to verified local demo data without crashing
    }
  }

  cachedDistrictsMap = map;
  return map;
}

export function extractDistrictMetric(
  districtStats: DistrictStats | null | undefined,
  indicator: IndicatorType
): number | null {
  if (!districtStats) return null;

  switch (indicator) {
    case "population":
      return districtStats.population?.total ?? null;
    case "literacy":
      return districtStats.education?.literacyRate ?? null;
    case "employment":
      return districtStats.employment?.employmentRate ?? null;
    case "education":
      return districtStats.education?.schoolsCount ?? null;
    case "health":
      return districtStats.health?.lifeExpectancy ?? null;
    case "urbanization":
      return districtStats.urbanizationRate ?? null;
    default:
      return null;
  }
}

let geoJsonPromise: Promise<GeoJSON.FeatureCollection> | null = null;

export async function fetchGujaratGeoJson(): Promise<GeoJSON.FeatureCollection> {
  if (cachedGeoJson) return cachedGeoJson;

  if (!geoJsonPromise) {
    geoJsonPromise = fetch("/geo/gujarat-districts.geojson")
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to load GeoJSON: ${res.statusText}`);
        }
        return res.json();
      })
      .then((data) => {
        cachedGeoJson = data;
        return data;
      });
  }

  return geoJsonPromise;
}
