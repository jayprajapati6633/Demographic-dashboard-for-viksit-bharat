// Population demographic datasets for Viksit Bharat 2047 (Gujarat)

export interface DistrictPopulationRow {
  id: number;
  district: string;
  pop2001: number;
  pop2011: number;
  pop2021: number;
  growth: number; // percentage
  density: number;
  urbanPercent: number;
  ruralPercent: number;
}

export const DISTRICT_POPULATION_DATA: DistrictPopulationRow[] = [
  { id: 1, district: "Ahmedabad", pop2001: 5816519, pop2011: 7059056, pop2021: 8719397, growth: 23.4, density: 1436, urbanPercent: 86.7, ruralPercent: 13.3 },
  { id: 2, district: "Surat", pop2001: 4275540, pop2011: 6081322, pop2021: 7208000, growth: 18.5, density: 1207, urbanPercent: 81.2, ruralPercent: 18.8 },
  { id: 3, district: "Vadodara", pop2001: 3641802, pop2011: 4170806, pop2021: 4917024, growth: 17.9, density: 988, urbanPercent: 76.4, ruralPercent: 23.6 },
  { id: 4, district: "Rajkot", pop2001: 2437842, pop2011: 3069104, pop2021: 3869525, growth: 26.1, density: 842, urbanPercent: 71.3, ruralPercent: 28.7 },
  { id: 5, district: "Bhavnagar", pop2001: 1623892, pop2011: 1857485, pop2021: 2124896, growth: 14.4, density: 610, urbanPercent: 68.1, ruralPercent: 31.9 },
  { id: 6, district: "Banaskantha", pop2001: 2504244, pop2011: 3120506, pop2021: 3410500, growth: 9.3, density: 377, urbanPercent: 13.3, ruralPercent: 86.7 },
  { id: 7, district: "Anand", pop2001: 1856872, pop2011: 2078654, pop2021: 2150000, growth: 3.4, density: 711, urbanPercent: 30.3, ruralPercent: 69.7 },
  { id: 8, district: "Bharuch", pop2001: 1370656, pop2011: 1551019, pop2021: 1620000, growth: 4.4, density: 238, urbanPercent: 33.8, ruralPercent: 66.2 },
  { id: 9, district: "Jamnagar", pop2001: 1904278, pop2011: 2160119, pop2021: 2210000, growth: 2.3, density: 153, urbanPercent: 44.9, ruralPercent: 55.1 },
  { id: 10, district: "Junagadh", pop2001: 2448392, pop2011: 2743082, pop2021: 2750000, growth: 0.3, density: 310, urbanPercent: 33.0, ruralPercent: 67.0 },
  { id: 11, district: "Kheda", pop2001: 2024720, pop2011: 2299885, pop2021: 2340000, growth: 1.7, density: 541, urbanPercent: 22.8, ruralPercent: 77.2 },
  { id: 12, district: "Kutch", pop2001: 1583225, pop2011: 2092371, pop2021: 2130000, growth: 1.8, density: 46, urbanPercent: 34.8, ruralPercent: 65.2 },
  { id: 13, district: "Mehsana", pop2001: 1837892, pop2011: 2035064, pop2021: 2060000, growth: 1.2, density: 462, urbanPercent: 25.3, ruralPercent: 74.7 },
  { id: 14, district: "Panchmahal", pop2001: 2025277, pop2011: 2390776, pop2021: 2420000, growth: 1.2, density: 458, urbanPercent: 14.0, ruralPercent: 86.0 },
  { id: 15, district: "Sabarkantha", pop2001: 2082531, pop2011: 2428689, pop2021: 2450000, growth: 0.9, density: 328, urbanPercent: 14.9, ruralPercent: 85.1 },
  { id: 16, district: "Valsad", pop2001: 1410553, pop2011: 1705678, pop2021: 1740000, growth: 2.0, density: 561, urbanPercent: 37.2, ruralPercent: 62.8 },
  { id: 17, district: "Amreli", pop2001: 1393880, pop2011: 1504639, pop2021: 1540000, growth: 2.4, density: 205, urbanPercent: 25.6, ruralPercent: 74.4 },
  { id: 18, district: "Gandhinagar", pop2001: 1042767, pop2011: 1391753, pop2021: 1440000, growth: 3.5, density: 660, urbanPercent: 43.2, ruralPercent: 56.8 },
  { id: 19, district: "Navsari", pop2001: 1229463, pop2011: 1329672, pop2021: 1360000, growth: 2.3, density: 602, urbanPercent: 30.8, ruralPercent: 69.2 },
  { id: 20, district: "Patan", pop2001: 1182709, pop2011: 1343734, pop2021: 1370000, growth: 2.0, density: 234, urbanPercent: 20.9, ruralPercent: 79.1 },
  { id: 21, district: "Dahod", pop2001: 1636433, pop2011: 2127086, pop2021: 2330000, growth: 9.5, density: 582, urbanPercent: 9.0, ruralPercent: 91.0 },
  { id: 22, district: "Tapi", pop2001: 719634, pop2011: 807022, pop2021: 830000, growth: 2.8, density: 249, urbanPercent: 9.8, ruralPercent: 90.2 },
  { id: 23, district: "Narmada", pop2001: 514404, pop2011: 590297, pop2021: 610000, growth: 3.3, density: 214, urbanPercent: 10.5, ruralPercent: 89.5 },
  { id: 24, district: "Dang", pop2001: 186729, pop2011: 228291, pop2021: 240000, growth: 5.1, density: 129, urbanPercent: 10.8, ruralPercent: 89.2 },
  { id: 25, district: "Porbandar", pop2001: 536835, pop2011: 585449, pop2021: 610000, growth: 4.2, density: 255, urbanPercent: 48.8, ruralPercent: 51.2 },
  { id: 26, district: "Surendranagar", pop2001: 1515147, pop2011: 1756268, pop2021: 1810000, growth: 3.1, density: 167, urbanPercent: 28.3, ruralPercent: 71.7 },
  { id: 27, district: "Morbi", pop2001: 825300, pop2011: 960329, pop2021: 1040000, growth: 8.3, density: 206, urbanPercent: 37.6, ruralPercent: 62.4 },
  { id: 28, district: "Gir Somnath", pop2001: 1045200, pop2011: 1217477, pop2021: 1250000, growth: 2.7, density: 324, urbanPercent: 27.9, ruralPercent: 72.1 },
  { id: 29, district: "Botad", pop2001: 547500, pop2011: 652556, pop2021: 710000, growth: 8.8, density: 254, urbanPercent: 33.2, ruralPercent: 66.8 },
  { id: 30, district: "Chhota Udepur", pop2001: 924300, pop2011: 1071790, pop2021: 1120000, growth: 4.5, density: 317, urbanPercent: 7.2, ruralPercent: 92.8 },
  { id: 31, district: "Mahisagar", pop2001: 864200, pop2011: 994624, pop2021: 1030000, growth: 3.6, density: 440, urbanPercent: 7.9, ruralPercent: 92.1 },
  { id: 32, district: "Devbhumi Dwarka", pop2001: 642100, pop2011: 752484, pop2021: 810000, growth: 7.6, density: 185, urbanPercent: 31.5, ruralPercent: 68.5 },
  { id: 33, district: "Aravalli", pop2001: 885400, pop2011: 1039918, pop2021: 1080000, growth: 3.9, density: 323, urbanPercent: 12.1, ruralPercent: 87.9 }
];

export interface TrendYearData {
  year: string;
  value: number;
  displayValue: string;
  isPredicted?: boolean;
}

export const STATE_POPULATION_TREND: TrendYearData[] = [
  { year: "2001", value: 50.7, displayValue: "50.7M", isPredicted: false },
  { year: "2011", value: 60.4, displayValue: "60.4M", isPredicted: false },
  { year: "2021", value: 70.1, displayValue: "70.1M", isPredicted: false },
  { year: "2031", value: 78.4, displayValue: "78.4M", isPredicted: true },
  { year: "2041", value: 86.2, displayValue: "86.2M", isPredicted: true },
  { year: "2047", value: 92.1, displayValue: "92.1M", isPredicted: true },
];

export const TOP_5_DISTRICTS = [
  { name: "Ahmedabad", population: 8.72, display: "8.72M" },
  { name: "Surat", population: 7.21, display: "7.21M" },
  { name: "Vadodara", population: 4.92, display: "4.92M" },
  { name: "Rajkot", population: 3.87, display: "3.87M" },
  { name: "Bhavnagar", population: 2.12, display: "2.12M" },
];

export const AGE_GROUP_DATA = [
  { name: "0 - 14 years", percent: 24.1, population: 16.9, color: "#3b82f6" },
  { name: "15 - 29 years", percent: 27.8, population: 19.5, color: "#10b981" },
  { name: "30 - 44 years", percent: 23.6, population: 16.5, color: "#f59e0b" },
  { name: "45 - 59 years", percent: 15.8, population: 11.1, color: "#8b5cf6" },
  { name: "60+ years", percent: 8.7, population: 6.1, color: "#f43f5e" },
];

export const GENDER_DISTRIBUTION = [
  { name: "Male", percent: 51.8, population: 36.3, color: "#2563eb" },
  { name: "Female", percent: 48.2, population: 33.8, color: "#ec4899" },
];

export const RURAL_URBAN_DATA = [
  { name: "Urban Population", percent: 42.6, population: 29.9, color: "#3b82f6" },
  { name: "Rural Population", percent: 57.4, population: 40.2, color: "#10b981" },
];
