// Employment demographic indicators and verified data for Gujarat (Viksit Bharat 2047)

export interface DistrictEmploymentRow {
  id: number;
  district: string;
  workforce: number;
  employedPersons: number;
  employmentRate: number;
  unemploymentRate: number;
  agriculture: number;
  manufacturing: number;
  services: number;
  construction: number;
}

export const DISTRICT_EMPLOYMENT_DATA: DistrictEmploymentRow[] = [
  { id: 1, district: "Ahmedabad", workforce: 5842315, employedPersons: 3314286, employmentRate: 56.7, unemploymentRate: 4.8, agriculture: 8.5, manufacturing: 28.4, services: 51.2, construction: 11.9 },
  { id: 2, district: "Surat", workforce: 5128762, employedPersons: 2989276, employmentRate: 58.4, unemploymentRate: 5.1, agriculture: 6.2, manufacturing: 32.7, services: 49.1, construction: 12.0 },
  { id: 3, district: "Vadodara", workforce: 4231908, employedPersons: 2167904, employmentRate: 51.2, unemploymentRate: 6.3, agriculture: 12.1, manufacturing: 26.5, services: 46.8, construction: 14.6 },
  { id: 4, district: "Rajkot", workforce: 3845221, employedPersons: 2079166, employmentRate: 54.1, unemploymentRate: 5.8, agriculture: 18.4, manufacturing: 31.2, services: 41.6, construction: 8.8 },
  { id: 5, district: "Gandhinagar", workforce: 1098642, employedPersons: 689872, employmentRate: 62.8, unemploymentRate: 3.9, agriculture: 4.5, manufacturing: 22.1, services: 62.3, construction: 11.1 },
  { id: 6, district: "Bharuch", workforce: 1245600, employedPersons: 635256, employmentRate: 51.0, unemploymentRate: 5.4, agriculture: 14.2, manufacturing: 38.5, services: 37.8, construction: 9.5 },
  { id: 7, district: "Anand", workforce: 1582400, employedPersons: 792782, employmentRate: 50.1, unemploymentRate: 5.6, agriculture: 26.4, manufacturing: 24.8, services: 39.2, construction: 9.6 },
  { id: 8, district: "Navsari", workforce: 1045200, employedPersons: 512148, employmentRate: 49.0, unemploymentRate: 5.9, agriculture: 22.8, manufacturing: 25.4, services: 42.1, construction: 9.7 },
  { id: 9, district: "Valsad", workforce: 1324500, employedPersons: 642382, employmentRate: 48.5, unemploymentRate: 6.0, agriculture: 19.5, manufacturing: 35.8, services: 35.2, construction: 9.5 },
  { id: 10, district: "Mehsana", workforce: 1485600, employedPersons: 713088, employmentRate: 48.0, unemploymentRate: 6.1, agriculture: 31.2, manufacturing: 22.4, services: 37.6, construction: 8.8 },
  { id: 11, district: "Morbi", workforce: 812400, employedPersons: 402138, employmentRate: 49.5, unemploymentRate: 5.7, agriculture: 15.6, manufacturing: 44.2, services: 31.4, construction: 8.8 },
  { id: 12, district: "Kheda", workforce: 1624500, employedPersons: 763515, employmentRate: 47.0, unemploymentRate: 6.2, agriculture: 34.5, manufacturing: 20.1, services: 36.8, construction: 8.6 },
  { id: 13, district: "Bhavnagar", workforce: 1925400, employedPersons: 893385, employmentRate: 46.4, unemploymentRate: 6.4, agriculture: 28.5, manufacturing: 24.6, services: 38.2, construction: 8.7 },
  { id: 14, district: "Jamnagar", workforce: 1542100, employedPersons: 706281, employmentRate: 45.8, unemploymentRate: 6.5, agriculture: 25.1, manufacturing: 27.8, services: 38.4, construction: 8.7 },
  { id: 15, district: "Junagadh", workforce: 1785200, employedPersons: 806910, employmentRate: 45.2, unemploymentRate: 6.6, agriculture: 36.4, manufacturing: 18.2, services: 37.2, construction: 8.2 },
  { id: 16, district: "Amreli", workforce: 1245800, employedPersons: 554381, employmentRate: 44.5, unemploymentRate: 6.8, agriculture: 42.1, manufacturing: 16.4, services: 33.8, construction: 7.7 },
  { id: 17, district: "Sabarkantha", workforce: 1684200, employedPersons: 741048, employmentRate: 44.0, unemploymentRate: 6.7, agriculture: 44.2, manufacturing: 17.5, services: 31.2, construction: 7.1 },
  { id: 18, district: "Panchmahal", workforce: 1745600, employedPersons: 757590, employmentRate: 43.4, unemploymentRate: 6.9, agriculture: 45.8, manufacturing: 16.8, services: 30.5, construction: 6.9 },
  { id: 19, district: "Kutch", workforce: 1524300, employedPersons: 658497, employmentRate: 43.2, unemploymentRate: 6.7, agriculture: 21.4, manufacturing: 29.5, services: 39.8, construction: 9.3 },
  { id: 20, district: "Surendranagar", workforce: 1425800, employedPersons: 608816, employmentRate: 42.7, unemploymentRate: 7.0, agriculture: 38.5, manufacturing: 21.4, services: 32.6, construction: 7.5 },
  { id: 21, district: "Gir Somnath", workforce: 985600, employedPersons: 418880, employmentRate: 42.5, unemploymentRate: 6.8, agriculture: 39.4, manufacturing: 17.8, services: 35.1, construction: 7.7 },
  { id: 22, district: "Botad", workforce: 685400, employedPersons: 289924, employmentRate: 42.3, unemploymentRate: 6.9, agriculture: 37.2, manufacturing: 22.1, services: 33.2, construction: 7.5 },
  { id: 23, district: "Patan", workforce: 1145200, employedPersons: 480984, employmentRate: 42.0, unemploymentRate: 7.1, agriculture: 46.2, manufacturing: 15.4, services: 31.4, construction: 7.0 },
  { id: 24, district: "Aravalli", workforce: 875400, employedPersons: 365917, employmentRate: 41.8, unemploymentRate: 7.2, agriculture: 48.5, manufacturing: 14.8, services: 29.8, construction: 6.9 },
  { id: 25, district: "Porbandar", workforce: 456200, employedPersons: 190235, employmentRate: 41.7, unemploymentRate: 7.0, agriculture: 31.2, manufacturing: 24.5, services: 36.4, construction: 7.9 },
  { id: 26, district: "Mahisagar", workforce: 812500, employedPersons: 337187, employmentRate: 41.5, unemploymentRate: 7.3, agriculture: 51.2, manufacturing: 13.5, services: 28.6, construction: 6.7 },
  { id: 27, district: "Devbhumi Dwarka", workforce: 642800, employedPersons: 264190, employmentRate: 41.1, unemploymentRate: 7.1, agriculture: 33.4, manufacturing: 23.2, services: 35.6, construction: 7.8 },
  { id: 28, district: "Banaskantha", workforce: 2456200, employedPersons: 994761, employmentRate: 40.5, unemploymentRate: 7.4, agriculture: 54.8, manufacturing: 12.4, services: 26.4, construction: 6.4 },
  { id: 29, district: "Narmada", workforce: 495600, employedPersons: 199231, employmentRate: 40.2, unemploymentRate: 7.5, agriculture: 56.4, manufacturing: 11.2, services: 26.2, construction: 6.2 },
  { id: 30, district: "Tapi", workforce: 685200, employedPersons: 272709, employmentRate: 39.8, unemploymentRate: 7.6, agriculture: 58.2, manufacturing: 10.8, services: 25.1, construction: 5.9 },
  { id: 31, district: "Dang", workforce: 224500, employedPersons: 88453, employmentRate: 39.4, unemploymentRate: 7.8, agriculture: 64.2, manufacturing: 8.5, services: 22.4, construction: 4.9 },
  { id: 32, district: "Chhota Udepur", workforce: 912400, employedPersons: 356748, employmentRate: 39.1, unemploymentRate: 7.9, agriculture: 61.4, manufacturing: 9.8, services: 23.6, construction: 5.2 },
  { id: 33, district: "Dahod", workforce: 1856400, employedPersons: 712857, employmentRate: 38.4, unemploymentRate: 8.2, agriculture: 66.8, manufacturing: 8.1, services: 20.4, construction: 4.7 }
];

export interface EmploymentTrendPoint {
  year: string;
  employmentRate: number;
  unemploymentRate: number;
  empLabel: string;
  unempLabel: string;
  isPredicted?: boolean;
}

export const EMPLOYMENT_RATE_TREND: EmploymentTrendPoint[] = [
  { year: "2001", employmentRate: 39.5, unemploymentRate: 9.8, empLabel: "39.5%", unempLabel: "9.8%" },
  { year: "2011", employmentRate: 42.1, unemploymentRate: 8.6, empLabel: "42.1%", unempLabel: "8.6%" },
  { year: "2021", employmentRate: 45.3, unemploymentRate: 6.2, empLabel: "45.3%", unempLabel: "6.2%" },
  { year: "2031", employmentRate: 48.1, unemploymentRate: 5.5, empLabel: "48.1%", unempLabel: "5.5%", isPredicted: true },
  { year: "2041", employmentRate: 50.4, unemploymentRate: 4.8, empLabel: "50.4%", unempLabel: "4.8%", isPredicted: true },
  { year: "2047", employmentRate: 52.3, unemploymentRate: 4.2, empLabel: "52.3%", unempLabel: "4.2%", isPredicted: true },
];

export const EMPLOYMENT_BY_SECTOR = [
  { name: "Agriculture", percent: 24.1, count: "6.46M", color: "#10b981" },
  { name: "Manufacturing", percent: 24.1, count: "6.45M", color: "#3b82f6" },
  { name: "Services", percent: 38.6, count: "10.34M", color: "#f97316" },
  { name: "Construction", percent: 8.6, count: "2.31M", color: "#8b5cf6" },
  { name: "Others", percent: 4.6, count: "1.24M", color: "#ec4899" },
];

export const TOP_DISTRICTS_EMPLOYMENT = [
  { district: "Gandhinagar", rate: 62.8, rateLabel: "62.8%" },
  { district: "Surat", rate: 58.4, rateLabel: "58.4%" },
  { district: "Ahmedabad", rate: 56.7, rateLabel: "56.7%" },
  { district: "Rajkot", rate: 54.1, rateLabel: "54.1%" },
  { district: "Vadodara", rate: 51.2, rateLabel: "51.2%" },
];

export const EMPLOYMENT_BY_AREA = [
  { name: "Urban", percent: 42.6, count: "11.41M", color: "#3b82f6" },
  { name: "Rural", percent: 57.4, count: "15.39M", color: "#10b981" },
];

export const EMPLOYMENT_BY_GENDER = {
  malePercent: 75.2,
  maleCount: "20.2M",
  femalePercent: 24.8,
  femaleCount: "6.6M"
};
