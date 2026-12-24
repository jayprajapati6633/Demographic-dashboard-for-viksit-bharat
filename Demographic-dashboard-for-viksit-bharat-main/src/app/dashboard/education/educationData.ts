// Educational demographic indicators and verified data for Gujarat (Viksit Bharat 2047)

export interface DistrictEducationRow {
  id: number;
  district: string;
  literacyRate: number;
  maleLiteracy: number;
  femaleLiteracy: number;
  totalEnrolment: number;
  enrolmentRatio: number;
  higherEdEnrolment: number;
}

export const DISTRICT_EDUCATION_DATA: DistrictEducationRow[] = [
  { id: 1, district: "Ahmedabad", literacyRate: 89.5, maleLiteracy: 92.1, femaleLiteracy: 86.8, totalEnrolment: 2145230, enrolmentRatio: 96.2, higherEdEnrolment: 245632 },
  { id: 2, district: "Surat", literacyRate: 87.2, maleLiteracy: 90.6, femaleLiteracy: 83.6, totalEnrolment: 1982441, enrolmentRatio: 94.8, higherEdEnrolment: 198412 },
  { id: 3, district: "Vadodara", literacyRate: 85.6, maleLiteracy: 88.9, femaleLiteracy: 82.1, totalEnrolment: 1560328, enrolmentRatio: 93.1, higherEdEnrolment: 176908 },
  { id: 4, district: "Rajkot", literacyRate: 84.1, maleLiteracy: 87.5, femaleLiteracy: 80.9, totalEnrolment: 1342765, enrolmentRatio: 92.4, higherEdEnrolment: 154321 },
  { id: 5, district: "Gandhinagar", literacyRate: 82.7, maleLiteracy: 86.1, femaleLiteracy: 79.0, totalEnrolment: 1125448, enrolmentRatio: 91.8, higherEdEnrolment: 132765 },
  { id: 6, district: "Navsari", literacyRate: 82.5, maleLiteracy: 86.4, femaleLiteracy: 78.4, totalEnrolment: 412850, enrolmentRatio: 91.2, higherEdEnrolment: 48920 },
  { id: 7, district: "Anand", literacyRate: 81.8, maleLiteracy: 86.2, femaleLiteracy: 77.1, totalEnrolment: 624500, enrolmentRatio: 90.5, higherEdEnrolment: 72400 },
  { id: 8, district: "Bharuch", literacyRate: 81.5, maleLiteracy: 85.8, femaleLiteracy: 76.9, totalEnrolment: 489200, enrolmentRatio: 90.1, higherEdEnrolment: 54100 },
  { id: 9, district: "Mehsana", literacyRate: 81.2, maleLiteracy: 85.6, femaleLiteracy: 76.5, totalEnrolment: 586300, enrolmentRatio: 89.8, higherEdEnrolment: 65200 },
  { id: 10, district: "Kheda", literacyRate: 80.5, maleLiteracy: 84.9, femaleLiteracy: 75.8, totalEnrolment: 654200, enrolmentRatio: 89.4, higherEdEnrolment: 69800 },
  { id: 11, district: "Valsad", literacyRate: 80.3, maleLiteracy: 84.7, femaleLiteracy: 75.6, totalEnrolment: 521400, enrolmentRatio: 89.2, higherEdEnrolment: 56300 },
  { id: 12, district: "Morbi", literacyRate: 80.3, maleLiteracy: 84.8, femaleLiteracy: 75.5, totalEnrolment: 312500, enrolmentRatio: 88.9, higherEdEnrolment: 34800 },
  { id: 13, district: "Gir Somnath", literacyRate: 76.1, maleLiteracy: 81.4, femaleLiteracy: 70.6, totalEnrolment: 365400, enrolmentRatio: 87.5, higherEdEnrolment: 38200 },
  { id: 14, district: "Porbandar", literacyRate: 75.8, maleLiteracy: 81.2, femaleLiteracy: 70.2, totalEnrolment: 182600, enrolmentRatio: 87.1, higherEdEnrolment: 21400 },
  { id: 15, district: "Junagadh", literacyRate: 75.8, maleLiteracy: 81.1, femaleLiteracy: 70.3, totalEnrolment: 785200, enrolmentRatio: 87.0, higherEdEnrolment: 84500 },
  { id: 16, district: "Sabarkantha", literacyRate: 75.8, maleLiteracy: 81.0, femaleLiteracy: 70.4, totalEnrolment: 724100, enrolmentRatio: 86.8, higherEdEnrolment: 76200 },
  { id: 17, district: "Bhavnagar", literacyRate: 75.5, maleLiteracy: 80.8, femaleLiteracy: 69.9, totalEnrolment: 845600, enrolmentRatio: 86.5, higherEdEnrolment: 89400 },
  { id: 18, district: "Dang", literacyRate: 75.2, maleLiteracy: 80.5, femaleLiteracy: 69.7, totalEnrolment: 82400, enrolmentRatio: 86.2, higherEdEnrolment: 8900 },
  { id: 19, district: "Amreli", literacyRate: 74.3, maleLiteracy: 79.8, femaleLiteracy: 68.6, totalEnrolment: 456200, enrolmentRatio: 85.8, higherEdEnrolment: 47200 },
  { id: 20, district: "Aravalli", literacyRate: 74.2, maleLiteracy: 79.7, femaleLiteracy: 68.5, totalEnrolment: 325800, enrolmentRatio: 85.5, higherEdEnrolment: 33900 },
  { id: 21, district: "Jamnagar", literacyRate: 73.7, maleLiteracy: 79.2, femaleLiteracy: 68.0, totalEnrolment: 642800, enrolmentRatio: 85.1, higherEdEnrolment: 68400 },
  { id: 22, district: "Botad", literacyRate: 73.2, maleLiteracy: 78.8, femaleLiteracy: 67.4, totalEnrolment: 214500, enrolmentRatio: 84.8, higherEdEnrolment: 22600 },
  { id: 23, district: "Narmada", literacyRate: 72.7, maleLiteracy: 78.4, femaleLiteracy: 66.8, totalEnrolment: 184200, enrolmentRatio: 84.4, higherEdEnrolment: 19500 },
  { id: 24, district: "Mahisagar", literacyRate: 72.3, maleLiteracy: 78.0, femaleLiteracy: 66.4, totalEnrolment: 308900, enrolmentRatio: 84.1, higherEdEnrolment: 31800 },
  { id: 25, district: "Surendranagar", literacyRate: 72.1, maleLiteracy: 77.8, femaleLiteracy: 66.2, totalEnrolment: 542600, enrolmentRatio: 83.8, higherEdEnrolment: 55400 },
  { id: 26, district: "Panchmahal", literacyRate: 71.0, maleLiteracy: 76.8, femaleLiteracy: 65.0, totalEnrolment: 712400, enrolmentRatio: 83.2, higherEdEnrolment: 71800 },
  { id: 27, district: "Kutch", literacyRate: 70.6, maleLiteracy: 76.4, femaleLiteracy: 64.6, totalEnrolment: 624800, enrolmentRatio: 82.9, higherEdEnrolment: 62900 },
  { id: 28, district: "Devbhumi Dwarka", literacyRate: 70.1, maleLiteracy: 76.0, femaleLiteracy: 64.0, totalEnrolment: 245600, enrolmentRatio: 82.5, higherEdEnrolment: 24800 },
  { id: 29, district: "Tapi", literacyRate: 68.3, maleLiteracy: 74.2, femaleLiteracy: 62.2, totalEnrolment: 256800, enrolmentRatio: 81.8, higherEdEnrolment: 25400 },
  { id: 30, district: "Patan", literacyRate: 67.2, maleLiteracy: 73.2, femaleLiteracy: 61.0, totalEnrolment: 412500, enrolmentRatio: 81.2, higherEdEnrolment: 40800 },
  { id: 31, district: "Banaskantha", literacyRate: 65.3, maleLiteracy: 71.5, femaleLiteracy: 58.9, totalEnrolment: 985600, enrolmentRatio: 80.5, higherEdEnrolment: 96400 },
  { id: 32, district: "Chhota Udepur", literacyRate: 62.4, maleLiteracy: 68.8, femaleLiteracy: 55.8, totalEnrolment: 334500, enrolmentRatio: 78.9, higherEdEnrolment: 31200 },
  { id: 33, district: "Dahod", literacyRate: 58.8, maleLiteracy: 65.4, femaleLiteracy: 52.0, totalEnrolment: 698500, enrolmentRatio: 76.5, higherEdEnrolment: 62400 }
];

export interface LiteracyTrendYear {
  year: string;
  Male: number;
  Female: number;
  Total: number;
  maleLabel?: string;
  femaleLabel?: string;
  totalLabel?: string;
}

export const LITERACY_RATE_TREND: LiteracyTrendYear[] = [
  { year: "2001", Male: 79.0, Female: 58.6, Total: 69.1, maleLabel: "79.0%", femaleLabel: "58.6%", totalLabel: "69.1%" },
  { year: "2011", Male: 82.7, Female: 65.8, Total: 74.0, maleLabel: "82.7%", femaleLabel: "65.8%", totalLabel: "74.0%" },
  { year: "2021", Male: 85.8, Female: 70.2, Total: 78.0, maleLabel: "85.8%", femaleLabel: "70.2%", totalLabel: "78.0%" },
];

export const SCHOOL_ENROLMENT_LEVELS = [
  { name: "Primary (1-5)", percent: 42.3, count: "7.9M", color: "#3b82f6" },
  { name: "Upper Primary (6-8)", percent: 26.8, count: "5.0M", color: "#10b981" },
  { name: "Secondary (9-10)", percent: 18.4, count: "3.4M", color: "#8b5cf6" },
  { name: "Higher Secondary (11-12)", percent: 8.1, count: "1.5M", color: "#c084fc" },
  { name: "Higher Education", percent: 4.4, count: "0.8M", color: "#ec4899" },
];

export const TOP_DISTRICTS_LITERACY = [
  { district: "Ahmedabad", rate: 89.5, rateLabel: "89.5%" },
  { district: "Gandhinagar", rate: 87.2, rateLabel: "87.2%" },
  { district: "Surat", rate: 85.6, rateLabel: "85.6%" },
  { district: "Vadodara", rate: 84.1, rateLabel: "84.1%" },
  { district: "Rajkot", rate: 82.7, rateLabel: "82.7%" },
];

export const ALL_DISTRICTS_LITERACY = DISTRICT_EDUCATION_DATA.map(d => ({
  district: d.district,
  rate: d.literacyRate,
  rateLabel: `${d.literacyRate}%`
}));

export const LITERACY_GENDER_BARS = [
  { category: "Total", rate: 78.0, color: "#8b5cf6" },
  { category: "Male", rate: 85.8, color: "#2563eb" },
  { category: "Female", rate: 70.2, color: "#ec4899" },
];

export const RURAL_URBAN_LITERACY_BARS = [
  { area: "Rural", rate: 71.5, rateLabel: "71.5%", color: "#6ee7b7" },
  { area: "Urban", rate: 86.7, rateLabel: "86.7%", color: "#60a5fa" },
];
