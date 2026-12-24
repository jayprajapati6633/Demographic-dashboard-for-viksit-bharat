import { createClient } from "@insforge/sdk";
import { insforge, insforgeUrl, insforgeAnonKey } from "@/lib/insforge";

export const INSFORGE_PROJECT_URL = "https://6eh9m7zh.us-east.insforge.app";
export const GUJARAT_DISTRICTS_TABLE = "gujarat_districts";

export interface GujaratDistrictRecord {
  id?: string;
  district: string;
  population_millions: number;
  literacy_rate_percent: number;
  school_dropout_rate_percent: number;
  higher_ed_ger_percent: number;
  infant_mortality_per_1000: number;
  unemployment_rate_percent: number;
  labour_force_participation_percent: number;
  created_at?: string;
  updated_at?: string;
}

/**
 * Returns an initialized InsForge client instance
 */
export function getInsForgeClient() {
  if (insforge) {
    return insforge;
  }

  const url = process.env.NEXT_PUBLIC_INSFORGE_URL || INSFORGE_PROJECT_URL;
  const anonKey =
    process.env.NEXT_PUBLIC_INSFORGE_ANON_KEY ||
    "anon_ad189f3660a58ff6a2a9da61a6782715f4cbd412847bd8e344f0c85aea1fafbf";

  return createClient({
    baseUrl: url,
    anonKey: anonKey,
  });
}

/**
 * Fetch all 33 Gujarat district records from the InsForge database table,
 * sorted alphabetically by district name, with robust error handling.
 */
export async function fetchGujaratDistricts(): Promise<{
  data: GujaratDistrictRecord[];
  error: string | null;
  isLive: boolean;
}> {
  try {
    const client = getInsForgeClient();
    if (!client) {
      throw new Error("Could not initialize InsForge SDK client.");
    }

    const { data, error } = await client.database
      .from(GUJARAT_DISTRICTS_TABLE)
      .select("*")
      .order("district", { ascending: true });

    if (error) {
      throw new Error(error.message || `Error fetching ${GUJARAT_DISTRICTS_TABLE}`);
    }

    if (!data || data.length === 0) {
      throw new Error("No district records returned from database.");
    }

    return {
      data: data as GujaratDistrictRecord[],
      error: null,
      isLive: true,
    };
  } catch (err: unknown) {
    const errorMsg =
      err instanceof Error
        ? err.message
        : "Failed to connect to InsForge live database.";
    console.error("[InsForge API Error]:", errorMsg);

    return {
      data: FALLBACK_DISTRICTS,
      error: errorMsg,
      isLive: false,
    };
  }
}

// Resilient fallback dataset covering all 33 districts if network is offline
export const FALLBACK_DISTRICTS: GujaratDistrictRecord[] = [
  { district: "Ahmedabad", population_millions: 7.9, literacy_rate_percent: 85.3, school_dropout_rate_percent: 1.8, higher_ed_ger_percent: 28.5, infant_mortality_per_1000: 15, unemployment_rate_percent: 3.1, labour_force_participation_percent: 46.2 },
  { district: "Amreli", population_millions: 1.5, literacy_rate_percent: 74.3, school_dropout_rate_percent: 3.6, higher_ed_ger_percent: 20.2, infant_mortality_per_1000: 21, unemployment_rate_percent: 3.6, labour_force_participation_percent: 43 },
  { district: "Anand", population_millions: 2.1, literacy_rate_percent: 84.4, school_dropout_rate_percent: 2, higher_ed_ger_percent: 25.9, infant_mortality_per_1000: 16, unemployment_rate_percent: 3.1, labour_force_participation_percent: 44.9 },
  { district: "Aravalli", population_millions: 1, literacy_rate_percent: 74.2, school_dropout_rate_percent: 3.5, higher_ed_ger_percent: 21, infant_mortality_per_1000: 20, unemployment_rate_percent: 3.5, labour_force_participation_percent: 43.6 },
  { district: "Banaskantha", population_millions: 3.4, literacy_rate_percent: 65.3, school_dropout_rate_percent: 5.4, higher_ed_ger_percent: 18.1, infant_mortality_per_1000: 26, unemployment_rate_percent: 3.8, labour_force_participation_percent: 42.1 },
  { district: "Bharuch", population_millions: 1.6, literacy_rate_percent: 82.6, school_dropout_rate_percent: 2.4, higher_ed_ger_percent: 24.1, infant_mortality_per_1000: 18, unemployment_rate_percent: 3.2, labour_force_participation_percent: 45.8 },
  { district: "Bhavnagar", population_millions: 2.9, literacy_rate_percent: 75.5, school_dropout_rate_percent: 3.2, higher_ed_ger_percent: 21.3, infant_mortality_per_1000: 20, unemployment_rate_percent: 3.5, labour_force_participation_percent: 43.4 },
  { district: "Botad", population_millions: 0.7, literacy_rate_percent: 73.2, school_dropout_rate_percent: 3.7, higher_ed_ger_percent: 20.1, infant_mortality_per_1000: 21, unemployment_rate_percent: 3.5, labour_force_participation_percent: 43.2 },
  { district: "Chhota Udepur", population_millions: 1.1, literacy_rate_percent: 62.4, school_dropout_rate_percent: 5.6, higher_ed_ger_percent: 16.5, infant_mortality_per_1000: 27, unemployment_rate_percent: 3.9, labour_force_participation_percent: 41.8 },
  { district: "Dahod", population_millions: 2.3, literacy_rate_percent: 58.8, school_dropout_rate_percent: 6.1, higher_ed_ger_percent: 15.2, infant_mortality_per_1000: 29, unemployment_rate_percent: 4.1, labour_force_participation_percent: 41.5 },
  { district: "Dang", population_millions: 0.2, literacy_rate_percent: 75.2, school_dropout_rate_percent: 4.8, higher_ed_ger_percent: 17.5, infant_mortality_per_1000: 25, unemployment_rate_percent: 3.9, labour_force_participation_percent: 42 },
  { district: "Devbhumi Dwarka", population_millions: 0.8, literacy_rate_percent: 70.1, school_dropout_rate_percent: 4.2, higher_ed_ger_percent: 19.1, infant_mortality_per_1000: 23, unemployment_rate_percent: 3.7, labour_force_participation_percent: 42.7 },
  { district: "Gandhinagar", population_millions: 1.4, literacy_rate_percent: 84.2, school_dropout_rate_percent: 1.9, higher_ed_ger_percent: 29.1, infant_mortality_per_1000: 14, unemployment_rate_percent: 2.9, labour_force_participation_percent: 45.5 },
  { district: "Gir Somnath", population_millions: 1.2, literacy_rate_percent: 76.1, school_dropout_rate_percent: 3.3, higher_ed_ger_percent: 20.9, infant_mortality_per_1000: 19, unemployment_rate_percent: 3.4, labour_force_participation_percent: 43.3 },
  { district: "Jamnagar", population_millions: 2.2, literacy_rate_percent: 73.7, school_dropout_rate_percent: 3.5, higher_ed_ger_percent: 20.8, infant_mortality_per_1000: 21, unemployment_rate_percent: 3.4, labour_force_participation_percent: 43.9 },
  { district: "Junagadh", population_millions: 2.7, literacy_rate_percent: 75.8, school_dropout_rate_percent: 3.1, higher_ed_ger_percent: 21.1, infant_mortality_per_1000: 19, unemployment_rate_percent: 3.5, labour_force_participation_percent: 43.2 },
  { district: "Kheda", population_millions: 2.3, literacy_rate_percent: 80.5, school_dropout_rate_percent: 2.7, higher_ed_ger_percent: 22.8, infant_mortality_per_1000: 18, unemployment_rate_percent: 3.3, labour_force_participation_percent: 44.1 },
  { district: "Kutch", population_millions: 2.1, literacy_rate_percent: 70.6, school_dropout_rate_percent: 4.1, higher_ed_ger_percent: 19.5, infant_mortality_per_1000: 23, unemployment_rate_percent: 3.6, labour_force_participation_percent: 43.6 },
  { district: "Mahisagar", population_millions: 1, literacy_rate_percent: 72.3, school_dropout_rate_percent: 4, higher_ed_ger_percent: 19.3, infant_mortality_per_1000: 22, unemployment_rate_percent: 3.6, labour_force_participation_percent: 42.9 },
  { district: "Mehsana", population_millions: 2, literacy_rate_percent: 83.6, school_dropout_rate_percent: 2.1, higher_ed_ger_percent: 25.2, infant_mortality_per_1000: 16, unemployment_rate_percent: 3, labour_force_participation_percent: 45.3 },
  { district: "Morbi", population_millions: 1, literacy_rate_percent: 80.3, school_dropout_rate_percent: 2.5, higher_ed_ger_percent: 23.2, infant_mortality_per_1000: 17, unemployment_rate_percent: 3, labour_force_participation_percent: 46.3 },
  { district: "Narmada", population_millions: 0.6, literacy_rate_percent: 72.7, school_dropout_rate_percent: 4.2, higher_ed_ger_percent: 19, infant_mortality_per_1000: 23, unemployment_rate_percent: 3.6, labour_force_participation_percent: 42.8 },
  { district: "Navsari", population_millions: 1.3, literacy_rate_percent: 83.8, school_dropout_rate_percent: 2.2, higher_ed_ger_percent: 24.6, infant_mortality_per_1000: 15, unemployment_rate_percent: 3, labour_force_participation_percent: 45.9 },
  { district: "Panchmahal", population_millions: 2.4, literacy_rate_percent: 71, school_dropout_rate_percent: 4.5, higher_ed_ger_percent: 18.9, infant_mortality_per_1000: 24, unemployment_rate_percent: 3.7, labour_force_participation_percent: 42.6 },
  { district: "Patan", population_millions: 1.3, literacy_rate_percent: 67.2, school_dropout_rate_percent: 4.9, higher_ed_ger_percent: 18.4, infant_mortality_per_1000: 25, unemployment_rate_percent: 3.8, labour_force_participation_percent: 42.3 },
  { district: "Porbandar", population_millions: 0.6, literacy_rate_percent: 75.8, school_dropout_rate_percent: 3.2, higher_ed_ger_percent: 21, infant_mortality_per_1000: 19, unemployment_rate_percent: 3.5, labour_force_participation_percent: 43.1 },
  { district: "Rajkot", population_millions: 3.8, literacy_rate_percent: 82.2, school_dropout_rate_percent: 2.3, higher_ed_ger_percent: 25.4, infant_mortality_per_1000: 17, unemployment_rate_percent: 3.2, labour_force_participation_percent: 44.8 },
  { district: "Sabarkantha", population_millions: 2.4, literacy_rate_percent: 75.8, school_dropout_rate_percent: 3.3, higher_ed_ger_percent: 21.4, infant_mortality_per_1000: 20, unemployment_rate_percent: 3.4, labour_force_participation_percent: 43.8 },
  { district: "Surat", population_millions: 6.8, literacy_rate_percent: 86.5, school_dropout_rate_percent: 1.5, higher_ed_ger_percent: 27.2, infant_mortality_per_1000: 14, unemployment_rate_percent: 2.8, labour_force_participation_percent: 48.5 },
  { district: "Surendranagar", population_millions: 1.8, literacy_rate_percent: 72.1, school_dropout_rate_percent: 3.9, higher_ed_ger_percent: 19.8, infant_mortality_per_1000: 22, unemployment_rate_percent: 3.6, labour_force_participation_percent: 43.5 },
  { district: "Tapi", population_millions: 0.8, literacy_rate_percent: 68.3, school_dropout_rate_percent: 4.6, higher_ed_ger_percent: 17.8, infant_mortality_per_1000: 24, unemployment_rate_percent: 3.7, labour_force_participation_percent: 43.1 },
  { district: "Vadodara", population_millions: 4.5, literacy_rate_percent: 84.9, school_dropout_rate_percent: 2.1, higher_ed_ger_percent: 26.8, infant_mortality_per_1000: 16, unemployment_rate_percent: 3.3, labour_force_participation_percent: 45.1 },
  { district: "Valsad", population_millions: 1.7, literacy_rate_percent: 80.3, school_dropout_rate_percent: 2.8, higher_ed_ger_percent: 23, infant_mortality_per_1000: 17, unemployment_rate_percent: 3.1, labour_force_participation_percent: 46.1 },
];
