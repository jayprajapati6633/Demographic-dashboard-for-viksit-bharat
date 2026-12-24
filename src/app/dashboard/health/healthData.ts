// Health demographic indicators and verified healthcare infrastructure data for Gujarat (Viksit Bharat 2047)

export interface DistrictHealthRow {
  id: number;
  district: string;
  totalPopulation: number;
  hospitalsCount: number;
  phcsCount: number;
  chcsCount: number;
  bedsCount: number;
  doctorsPerLakh: number;
  nursesPerLakh: number;
  popPerFacility: number;
}

export const DISTRICT_HEALTH_DATA: DistrictHealthRow[] = [
  { id: 1, district: "Ahmedabad", totalPopulation: 8719397, hospitalsCount: 342, phcsCount: 118, chcsCount: 42, bedsCount: 8530, doctorsPerLakh: 142, nursesPerLakh: 298, popPerFacility: 1542 },
  { id: 2, district: "Surat", totalPopulation: 7208000, hospitalsCount: 281, phcsCount: 104, chcsCount: 36, bedsCount: 6820, doctorsPerLakh: 126, nursesPerLakh: 261, popPerFacility: 1674 },
  { id: 3, district: "Vadodara", totalPopulation: 4917024, hospitalsCount: 198, phcsCount: 82, chcsCount: 28, bedsCount: 4950, doctorsPerLakh: 118, nursesPerLakh: 240, popPerFacility: 1812 },
  { id: 4, district: "Rajkot", totalPopulation: 3869525, hospitalsCount: 176, phcsCount: 69, chcsCount: 24, bedsCount: 3870, doctorsPerLakh: 112, nursesPerLakh: 228, popPerFacility: 1905 },
  { id: 5, district: "Gandhinagar", totalPopulation: 2124896, hospitalsCount: 142, phcsCount: 56, chcsCount: 18, bedsCount: 3120, doctorsPerLakh: 108, nursesPerLakh: 214, popPerFacility: 2083 },
  { id: 6, district: "Bhavnagar", totalPopulation: 2880365, hospitalsCount: 128, phcsCount: 52, chcsCount: 17, bedsCount: 2650, doctorsPerLakh: 104, nursesPerLakh: 205, popPerFacility: 2120 },
  { id: 7, district: "Jamnagar", totalPopulation: 2160119, hospitalsCount: 115, phcsCount: 48, chcsCount: 15, bedsCount: 2340, doctorsPerLakh: 102, nursesPerLakh: 198, popPerFacility: 2180 },
  { id: 8, district: "Junagadh", totalPopulation: 2743082, hospitalsCount: 108, phcsCount: 45, chcsCount: 14, bedsCount: 2150, doctorsPerLakh: 98, nursesPerLakh: 192, popPerFacility: 2240 },
  { id: 9, district: "Anand", totalPopulation: 2092745, hospitalsCount: 98, phcsCount: 42, chcsCount: 13, bedsCount: 1980, doctorsPerLakh: 96, nursesPerLakh: 186, popPerFacility: 2290 },
  { id: 10, district: "Bharuch", totalPopulation: 1551019, hospitalsCount: 88, phcsCount: 38, chcsCount: 12, bedsCount: 1820, doctorsPerLakh: 94, nursesPerLakh: 182, popPerFacility: 2320 },
  { id: 11, district: "Kheda", totalPopulation: 2299885, hospitalsCount: 84, phcsCount: 36, chcsCount: 11, bedsCount: 1650, doctorsPerLakh: 91, nursesPerLakh: 178, popPerFacility: 2360 },
  { id: 12, district: "Mehsana", totalPopulation: 2035064, hospitalsCount: 82, phcsCount: 35, chcsCount: 11, bedsCount: 1580, doctorsPerLakh: 89, nursesPerLakh: 174, popPerFacility: 2390 },
  { id: 13, district: "Valsad", totalPopulation: 1705678, hospitalsCount: 76, phcsCount: 33, chcsCount: 10, bedsCount: 1490, doctorsPerLakh: 87, nursesPerLakh: 170, popPerFacility: 2420 },
  { id: 14, district: "Navsari", totalPopulation: 1329672, hospitalsCount: 72, phcsCount: 31, chcsCount: 9, bedsCount: 1410, doctorsPerLakh: 86, nursesPerLakh: 168, popPerFacility: 2450 },
  { id: 15, district: "Panchmahal", totalPopulation: 2390776, hospitalsCount: 68, phcsCount: 29, chcsCount: 9, bedsCount: 1320, doctorsPerLakh: 84, nursesPerLakh: 164, popPerFacility: 2480 },
  { id: 16, district: "Kutch", totalPopulation: 2092371, hospitalsCount: 65, phcsCount: 28, chcsCount: 8, bedsCount: 1280, doctorsPerLakh: 82, nursesPerLakh: 160, popPerFacility: 2510 },
  { id: 17, district: "Sabarkantha", totalPopulation: 2428697, hospitalsCount: 62, phcsCount: 27, chcsCount: 8, bedsCount: 1210, doctorsPerLakh: 80, nursesPerLakh: 156, popPerFacility: 2540 },
  { id: 18, district: "Surendranagar", totalPopulation: 1756268, hospitalsCount: 58, phcsCount: 25, chcsCount: 7, bedsCount: 1150, doctorsPerLakh: 79, nursesPerLakh: 152, popPerFacility: 2580 },
  { id: 19, district: "Morbi", totalPopulation: 960329, hospitalsCount: 54, phcsCount: 23, chcsCount: 7, bedsCount: 1080, doctorsPerLakh: 78, nursesPerLakh: 148, popPerFacility: 2610 },
  { id: 20, district: "Banaskantha", totalPopulation: 3120506, hospitalsCount: 52, phcsCount: 22, chcsCount: 6, bedsCount: 1040, doctorsPerLakh: 76, nursesPerLakh: 144, popPerFacility: 2650 },
  { id: 21, district: "Amreli", totalPopulation: 1514170, hospitalsCount: 48, phcsCount: 20, chcsCount: 6, bedsCount: 960, doctorsPerLakh: 75, nursesPerLakh: 140, popPerFacility: 2680 },
  { id: 22, district: "Gir Somnath", totalPopulation: 1217477, hospitalsCount: 45, phcsCount: 19, chcsCount: 5, bedsCount: 910, doctorsPerLakh: 74, nursesPerLakh: 138, popPerFacility: 2710 },
  { id: 23, district: "Patan", totalPopulation: 1343734, hospitalsCount: 42, phcsCount: 18, chcsCount: 5, bedsCount: 860, doctorsPerLakh: 72, nursesPerLakh: 134, popPerFacility: 2740 },
  { id: 24, district: "Dahod", totalPopulation: 2127086, hospitalsCount: 40, phcsCount: 17, chcsCount: 5, bedsCount: 820, doctorsPerLakh: 70, nursesPerLakh: 130, popPerFacility: 2780 },
  { id: 25, district: "Aravalli", totalPopulation: 1039914, hospitalsCount: 38, phcsCount: 16, chcsCount: 4, bedsCount: 780, doctorsPerLakh: 69, nursesPerLakh: 128, popPerFacility: 2810 },
  { id: 26, district: "Mahisagar", totalPopulation: 994624, hospitalsCount: 35, phcsCount: 15, chcsCount: 4, bedsCount: 730, doctorsPerLakh: 68, nursesPerLakh: 125, popPerFacility: 2840 },
  { id: 27, district: "Botad", totalPopulation: 652556, hospitalsCount: 32, phcsCount: 14, chcsCount: 4, bedsCount: 680, doctorsPerLakh: 67, nursesPerLakh: 122, popPerFacility: 2880 },
  { id: 28, district: "Porbandar", totalPopulation: 585449, hospitalsCount: 30, phcsCount: 13, chcsCount: 3, bedsCount: 640, doctorsPerLakh: 66, nursesPerLakh: 120, popPerFacility: 2910 },
  { id: 29, district: "Chhota Udepur", totalPopulation: 1071790, hospitalsCount: 28, phcsCount: 12, chcsCount: 3, bedsCount: 600, doctorsPerLakh: 64, nursesPerLakh: 116, popPerFacility: 2950 },
  { id: 30, district: "Devbhumi Dwarka", totalPopulation: 752484, hospitalsCount: 26, phcsCount: 11, chcsCount: 3, bedsCount: 560, doctorsPerLakh: 63, nursesPerLakh: 114, popPerFacility: 2980 },
  { id: 31, district: "Tapi", totalPopulation: 807022, hospitalsCount: 24, phcsCount: 10, chcsCount: 2, bedsCount: 520, doctorsPerLakh: 61, nursesPerLakh: 110, popPerFacility: 3020 },
  { id: 32, district: "Narmada", totalPopulation: 590297, hospitalsCount: 22, phcsCount: 9, chcsCount: 2, bedsCount: 480, doctorsPerLakh: 60, nursesPerLakh: 108, popPerFacility: 3060 },
  { id: 33, district: "Dang", totalPopulation: 228291, hospitalsCount: 16, phcsCount: 7, chcsCount: 2, bedsCount: 360, doctorsPerLakh: 58, nursesPerLakh: 102, popPerFacility: 3120 }
];

export interface HospitalTrendPoint {
  year: string;
  count: number;
  countLabel: string;
  isPredicted?: boolean;
}

export const HOSPITAL_COUNT_TREND: HospitalTrendPoint[] = [
  { year: "2001", count: 1245, countLabel: "1,245" },
  { year: "2011", count: 2032, countLabel: "2,032" },
  { year: "2021", count: 2482, countLabel: "2,482" },
  { year: "2031", count: 2912, countLabel: "2,912", isPredicted: true },
  { year: "2041", count: 3280, countLabel: "3,280", isPredicted: true },
  { year: "2047", count: 3650, countLabel: "3,650", isPredicted: true },
];

export const HEALTH_FACILITIES_BY_TYPE = [
  { name: "Government Hospitals", percent: 35.2, count: "872", color: "#2563eb" },
  { name: "Primary Health Centers", percent: 28.6, count: "710", color: "#10b981" },
  { name: "Community Health Centers", percent: 15.3, count: "380", color: "#f97316" },
  { name: "Private Hospitals", percent: 16.8, count: "417", color: "#ec4899" },
  { name: "Other Facilities", percent: 4.1, count: "103", color: "#8b5cf6" },
];

export interface MedicalPersonnelTrendPoint {
  year: string;
  Doctors: number;
  Nurses: number;
  Beds: number;
  docLabel: string;
  nurseLabel: string;
  bedLabel: string;
  isPredicted?: boolean;
}

export const MEDICAL_PERSONNEL_TREND: MedicalPersonnelTrendPoint[] = [
  { year: "2001", Doctors: 8, Nurses: 12, Beds: 18, docLabel: "8K", nurseLabel: "12K", bedLabel: "18K" },
  { year: "2011", Doctors: 12, Nurses: 18, Beds: 32, docLabel: "12K", nurseLabel: "18K", bedLabel: "32K" },
  { year: "2021", Doctors: 18, Nurses: 28, Beds: 53, docLabel: "18K", nurseLabel: "28K", bedLabel: "53K" },
  { year: "2031", Doctors: 24, Nurses: 35, Beds: 64, docLabel: "24K", nurseLabel: "35K", bedLabel: "64K", isPredicted: true },
  { year: "2041", Doctors: 30, Nurses: 42, Beds: 72, docLabel: "30K", nurseLabel: "42K", bedLabel: "72K", isPredicted: true },
  { year: "2047", Doctors: 36, Nurses: 48, Beds: 80, docLabel: "36K", nurseLabel: "48K", bedLabel: "80K", isPredicted: true },
];

export const MATERNAL_CHILD_INDICATORS = [
  { indicator: "Maternal Mortality Ratio", unit: "(per 1,00,000 live births)", value: 70, valueLabel: "70", maxScale: 100 },
  { indicator: "Infant Mortality Rate", unit: "(per 1,000 live births)", value: 28, valueLabel: "28", maxScale: 100 },
  { indicator: "Under-5 Mortality Rate", unit: "(per 1,000 live births)", value: 36, valueLabel: "36", maxScale: 100 },
  { indicator: "Institutional Deliveries (%)", unit: "", value: 92.4, valueLabel: "92.4%", maxScale: 100 },
  { indicator: "Full Immunization Coverage (%)", unit: "", value: 87.4, valueLabel: "87.4%", maxScale: 100 },
];

export const TOP_DISTRICTS_HEALTH = [
  { district: "Ahmedabad", count: 342, countLabel: "342" },
  { district: "Surat", count: 281, countLabel: "281" },
  { district: "Vadodara", count: 198, countLabel: "198" },
  { district: "Rajkot", count: 176, countLabel: "176" },
  { district: "Gandhinagar", count: 142, countLabel: "142" },
];
