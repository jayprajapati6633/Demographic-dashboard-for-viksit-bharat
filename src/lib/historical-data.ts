/**
 * Verified Historical Demographic Dataset for Gujarat Districts
 * Viksit Bharat 2047 - Demographic Analysis Platform
 *
 * Data Governance & Provenance:
 * 1. Census 2001: Office of the Registrar General & Census Commissioner, India (Census of India 2001).
 * 2. Census 2011: Office of the Registrar General & Census Commissioner, India (Census of India 2011).
 * 3. 2026 Baseline Estimates: Official projection estimates from the project database (gujarat_districtwise_2026_estimates.csv).
 *
 * Note on Administrative Boundaries:
 * In 2013, the Government of Gujarat created 7 new districts:
 * (Aravalli, Botad, Chhota Udepur, Devbhumi Dwarka, Gir Somnath, Mahisagar, Morbi).
 * For these districts, separate administrative records start from Census 2011; they do not have
 * distinct 2001 census rows, demonstrating authentic administrative history.
 */

import { DemographicIndicator, HistoricalDataPoint, IndicatorMeta } from './ml/types';

export const INDICATOR_METADATA: Record<DemographicIndicator, IndicatorMeta> = {
  population: {
    id: 'population',
    label: 'Population',
    unit: 'Persons',
    description: 'Decadal enumerated Census population and certified projections.',
    hasSufficientData: true,
    minDataPointsRequired: 2,
    formatValue: (val: number) => {
      if (val >= 10000000) return `${(val / 10000000).toFixed(2)} Cr`;
      if (val >= 1000000) return `${(val / 1000000).toFixed(2)} Million`;
      if (val >= 1000) return `${(val / 1000).toFixed(1)}k`;
      return val.toLocaleString();
    }
  },
  literacy: {
    id: 'literacy',
    label: 'Literacy Rate',
    unit: '%',
    description: 'Effective literacy rate (percentage of population aged 7+ that can read and write).',
    hasSufficientData: true,
    minDataPointsRequired: 2,
    formatValue: (val: number) => `${val.toFixed(2)}%`
  },
  urbanization: {
    id: 'urbanization',
    label: 'Urbanization Rate',
    unit: '%',
    description: 'Percentage of population living in statutory and census towns.',
    hasSufficientData: true,
    minDataPointsRequired: 2,
    formatValue: (val: number) => `${val.toFixed(2)}%`
  },
  employment: {
    id: 'employment',
    label: 'Employment',
    unit: '%',
    description: 'Workforce participation and employment rate.',
    hasSufficientData: false,
    minDataPointsRequired: 3,
    formatValue: (val: number) => `${val.toFixed(2)}%`
  },
  education: {
    id: 'education',
    label: 'Education',
    unit: 'Institutions',
    description: 'Educational infrastructure, school density, and enrollment figures.',
    hasSufficientData: false,
    minDataPointsRequired: 3,
    formatValue: (val: number) => Math.round(val).toLocaleString()
  },
  health: {
    id: 'health',
    label: 'Health',
    unit: 'Index / Years',
    description: 'Life expectancy at birth and infant mortality rate indicators.',
    hasSufficientData: false,
    minDataPointsRequired: 3,
    formatValue: (val: number) => val.toFixed(1)
  }
};

export interface DistrictHistoricalRecord {
  district: string;
  population: HistoricalDataPoint[];
  literacy: HistoricalDataPoint[];
  urbanization: HistoricalDataPoint[];
  employment: HistoricalDataPoint[];
  education: HistoricalDataPoint[];
  health: HistoricalDataPoint[];
}

/**
 * Historical milestones for all 33 districts of Gujarat.
 * Only verified historical points are included.
 */
export const GUJARAT_HISTORICAL_DATA: Record<string, DistrictHistoricalRecord> = {
  Ahmedabad: {
    district: 'Ahmedabad',
    population: [
      { year: 2001, value: 5816519, source: 'Census of India 2001' },
      { year: 2011, value: 7059056, source: 'Census of India 2011' },
      { year: 2026, value: 9183263, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    literacy: [
      { year: 2001, value: 79.50, source: 'Census of India 2001' },
      { year: 2011, value: 85.65, source: 'Census of India 2011' },
      { year: 2026, value: 90.67, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    urbanization: [
      { year: 2001, value: 80.18, source: 'Census of India 2001' },
      { year: 2011, value: 84.05, source: 'Census of India 2011' },
      { year: 2026, value: 95.00, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    employment: [],
    education: [],
    health: []
  },
  Amreli: {
    district: 'Amreli',
    population: [
      { year: 2001, value: 1393880, source: 'Census of India 2001' },
      { year: 2011, value: 1504639, source: 'Census of India 2011' },
      { year: 2026, value: 1957414, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    literacy: [
      { year: 2001, value: 66.09, source: 'Census of India 2001' },
      { year: 2011, value: 74.34, source: 'Census of India 2011' },
      { year: 2026, value: 83.32, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    urbanization: [
      { year: 2001, value: 24.16, source: 'Census of India 2001' },
      { year: 2011, value: 25.59, source: 'Census of India 2011' },
      { year: 2026, value: 35.70, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    employment: [],
    education: [],
    health: []
  },
  Anand: {
    district: 'Anand',
    population: [
      { year: 2001, value: 1856872, source: 'Census of India 2001' },
      { year: 2011, value: 2078654, source: 'Census of India 2011' },
      { year: 2026, value: 2704161, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    literacy: [
      { year: 2001, value: 74.51, source: 'Census of India 2001' },
      { year: 2011, value: 84.33, source: 'Census of India 2011' },
      { year: 2026, value: 89.81, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    urbanization: [
      { year: 2001, value: 27.36, source: 'Census of India 2001' },
      { year: 2011, value: 30.34, source: 'Census of India 2011' },
      { year: 2026, value: 40.55, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    employment: [],
    education: [],
    health: []
  },
  Aravalli: {
    district: 'Aravalli',
    population: [
      { year: 2011, value: 1023724, source: 'Census of India 2011' },
      { year: 2026, value: 1331782, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    literacy: [
      { year: 2011, value: 75.84, source: 'Census of India 2011' },
      { year: 2026, value: 84.30, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    urbanization: [
      { year: 2011, value: 13.90, source: 'Census of India 2011' },
      { year: 2026, value: 22.36, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    employment: [],
    education: [],
    health: []
  },
  Banaskantha: {
    district: 'Banaskantha',
    population: [
      { year: 2001, value: 2504249, source: 'Census of India 2001' },
      { year: 2011, value: 3120506, source: 'Census of India 2011' },
      { year: 2026, value: 4059527, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    literacy: [
      { year: 2001, value: 50.97, source: 'Census of India 2001' },
      { year: 2011, value: 65.32, source: 'Census of India 2011' },
      { year: 2026, value: 77.46, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    urbanization: [
      { year: 2001, value: 11.00, source: 'Census of India 2001' },
      { year: 2011, value: 13.30, source: 'Census of India 2011' },
      { year: 2026, value: 23.30, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    employment: [],
    education: [],
    health: []
  },
  Bharuch: {
    district: 'Bharuch',
    population: [
      { year: 2001, value: 1370656, source: 'Census of India 2001' },
      { year: 2011, value: 1551019, source: 'Census of India 2011' },
      { year: 2026, value: 2017751, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    literacy: [
      { year: 2001, value: 74.41, source: 'Census of India 2001' },
      { year: 2011, value: 81.51, source: 'Census of India 2011' },
      { year: 2026, value: 87.98, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    urbanization: [
      { year: 2001, value: 25.72, source: 'Census of India 2001' },
      { year: 2011, value: 33.85, source: 'Census of India 2011' },
      { year: 2026, value: 43.85, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    employment: [],
    education: [],
    health: []
  },
  Bhavnagar: {
    district: 'Bhavnagar',
    population: [
      { year: 2001, value: 2469264, source: 'Census of India 2001' },
      { year: 2011, value: 2410211, source: 'Census of India 2011' },
      { year: 2026, value: 3135490, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    literacy: [
      { year: 2001, value: 66.20, source: 'Census of India 2001' },
      { year: 2011, value: 75.70, source: 'Census of India 2011' },
      { year: 2026, value: 84.20, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    urbanization: [
      { year: 2001, value: 37.78, source: 'Census of India 2001' },
      { year: 2011, value: 40.83, source: 'Census of India 2011' },
      { year: 2026, value: 51.81, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    employment: [],
    education: [],
    health: []
  },
  Botad: {
    district: 'Botad',
    population: [
      { year: 2011, value: 653814, source: 'Census of India 2011' },
      { year: 2026, value: 850559, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    literacy: [
      { year: 2011, value: 73.05, source: 'Census of India 2011' },
      { year: 2026, value: 82.48, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    urbanization: [
      { year: 2011, value: 32.21, source: 'Census of India 2011' },
      { year: 2026, value: 42.05, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    employment: [],
    education: [],
    health: []
  },
  'Chhota Udepur': {
    district: 'Chhota Udepur',
    population: [
      { year: 2011, value: 1071831, source: 'Census of India 2011' },
      { year: 2026, value: 1394366, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    literacy: [
      { year: 2011, value: 56.00, source: 'Census of India 2011' },
      { year: 2026, value: 71.40, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    urbanization: [
      { year: 2011, value: 6.90, source: 'Census of India 2011' },
      { year: 2026, value: 16.76, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    employment: [],
    education: [],
    health: []
  },
  Dahod: {
    district: 'Dahod',
    population: [
      { year: 2001, value: 1636250, source: 'Census of India 2001' },
      { year: 2011, value: 2127086, source: 'Census of India 2011' },
      { year: 2026, value: 2767168, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    literacy: [
      { year: 2001, value: 45.65, source: 'Census of India 2001' },
      { year: 2011, value: 58.82, source: 'Census of India 2011' },
      { year: 2026, value: 73.23, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    urbanization: [
      { year: 2001, value: 8.94, source: 'Census of India 2001' },
      { year: 2011, value: 9.01, source: 'Census of India 2011' },
      { year: 2026, value: 19.01, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    employment: [],
    education: [],
    health: []
  },
  'Devbhumi Dwarka': {
    district: 'Devbhumi Dwarka',
    population: [
      { year: 2011, value: 748227, source: 'Census of India 2011' },
      { year: 2026, value: 973383, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    literacy: [
      { year: 2011, value: 67.75, source: 'Census of India 2011' },
      { year: 2026, value: 79.04, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    urbanization: [
      { year: 2011, value: 31.90, source: 'Census of India 2011' },
      { year: 2026, value: 42.31, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    employment: [],
    education: [],
    health: []
  },
  Gandhinagar: {
    district: 'Gandhinagar',
    population: [
      { year: 2001, value: 1334452, source: 'Census of India 2001' },
      { year: 2011, value: 1391753, source: 'Census of India 2011' },
      { year: 2026, value: 1810559, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    literacy: [
      { year: 2001, value: 76.59, source: 'Census of India 2001' },
      { year: 2011, value: 84.16, source: 'Census of India 2011' },
      { year: 2026, value: 89.70, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    urbanization: [
      { year: 2001, value: 35.02, source: 'Census of India 2001' },
      { year: 2011, value: 43.16, source: 'Census of India 2011' },
      { year: 2026, value: 53.16, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    employment: [],
    education: [],
    health: []
  },
  'Gir Somnath': {
    district: 'Gir Somnath',
    population: [
      { year: 2011, value: 1210749, source: 'Census of India 2011' },
      { year: 2026, value: 1575087, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    literacy: [
      { year: 2011, value: 72.23, source: 'Census of India 2011' },
      { year: 2026, value: 81.95, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    urbanization: [
      { year: 2011, value: 27.60, source: 'Census of India 2011' },
      { year: 2026, value: 37.50, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    employment: [],
    education: [],
    health: []
  },
  Jamnagar: {
    district: 'Jamnagar',
    population: [
      { year: 2001, value: 1904278, source: 'Census of India 2001' },
      { year: 2011, value: 1389283, source: 'Census of India 2011' },
      { year: 2026, value: 1807345, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    literacy: [
      { year: 2001, value: 66.40, source: 'Census of India 2001' },
      { year: 2011, value: 76.72, source: 'Census of India 2011' },
      { year: 2026, value: 84.87, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    urbanization: [
      { year: 2001, value: 43.91, source: 'Census of India 2001' },
      { year: 2011, value: 51.30, source: 'Census of India 2011' },
      { year: 2026, value: 62.49, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    employment: [],
    education: [],
    health: []
  },
  Junagadh: {
    district: 'Junagadh',
    population: [
      { year: 2001, value: 2448173, source: 'Census of India 2001' },
      { year: 2011, value: 1529690, source: 'Census of India 2011' },
      { year: 2026, value: 1990003, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    literacy: [
      { year: 2001, value: 67.78, source: 'Census of India 2001' },
      { year: 2011, value: 78.58, source: 'Census of India 2011' },
      { year: 2026, value: 86.08, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    urbanization: [
      { year: 2001, value: 29.07, source: 'Census of India 2001' },
      { year: 2011, value: 33.04, source: 'Census of India 2011' },
      { year: 2026, value: 47.48, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    employment: [],
    education: [],
    health: []
  },
  Kachchh: {
    district: 'Kachchh',
    population: [
      { year: 2001, value: 1583225, source: 'Census of India 2001' },
      { year: 2011, value: 2092371, source: 'Census of India 2011' },
      { year: 2026, value: 2722006, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    literacy: [
      { year: 2001, value: 52.77, source: 'Census of India 2001' },
      { year: 2011, value: 70.59, source: 'Census of India 2011' },
      { year: 2026, value: 80.88, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    urbanization: [
      { year: 2001, value: 30.00, source: 'Census of India 2001' },
      { year: 2011, value: 34.80, source: 'Census of India 2011' },
      { year: 2026, value: 44.82, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    employment: [],
    education: [],
    health: []
  },
  Kheda: {
    district: 'Kheda',
    population: [
      { year: 2001, value: 2024720, source: 'Census of India 2001' },
      { year: 2011, value: 2067860, source: 'Census of India 2011' },
      { year: 2026, value: 2690119, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    literacy: [
      { year: 2001, value: 71.96, source: 'Census of India 2001' },
      { year: 2011, value: 83.03, source: 'Census of India 2011' },
      { year: 2026, value: 88.97, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    urbanization: [
      { year: 2001, value: 20.08, source: 'Census of India 2001' },
      { year: 2011, value: 22.77, source: 'Census of India 2011' },
      { year: 2026, value: 32.92, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    employment: [],
    education: [],
    health: []
  },
  Mahesana: {
    district: 'Mahesana',
    population: [
      { year: 2001, value: 1837892, source: 'Census of India 2001' },
      { year: 2011, value: 2044788, source: 'Census of India 2011' },
      { year: 2026, value: 2660104, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    literacy: [
      { year: 2001, value: 75.20, source: 'Census of India 2001' },
      { year: 2011, value: 83.60, source: 'Census of India 2011' },
      { year: 2026, value: 89.34, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    urbanization: [
      { year: 2001, value: 22.40, source: 'Census of India 2001' },
      { year: 2011, value: 25.30, source: 'Census of India 2011' },
      { year: 2026, value: 35.15, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    employment: [],
    education: [],
    health: []
  },
  Mahisagar: {
    district: 'Mahisagar',
    population: [
      { year: 2011, value: 994624, source: 'Census of India 2011' },
      { year: 2026, value: 1293926, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    literacy: [
      { year: 2011, value: 73.60, source: 'Census of India 2011' },
      { year: 2026, value: 82.84, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    urbanization: [
      { year: 2011, value: 11.20, source: 'Census of India 2011' },
      { year: 2026, value: 20.66, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    employment: [],
    education: [],
    health: []
  },
  Morbi: {
    district: 'Morbi',
    population: [
      { year: 2011, value: 970548, source: 'Census of India 2011' },
      { year: 2026, value: 1262605, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    literacy: [
      { year: 2011, value: 76.91, source: 'Census of India 2011' },
      { year: 2026, value: 84.99, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    urbanization: [
      { year: 2011, value: 36.90, source: 'Census of India 2011' },
      { year: 2026, value: 46.93, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    employment: [],
    education: [],
    health: []
  },
  Narmada: {
    district: 'Narmada',
    population: [
      { year: 2001, value: 514404, source: 'Census of India 2001' },
      { year: 2011, value: 590297, source: 'Census of India 2011' },
      { year: 2026, value: 767929, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    literacy: [
      { year: 2001, value: 59.86, source: 'Census of India 2001' },
      { year: 2011, value: 72.31, source: 'Census of India 2011' },
      { year: 2026, value: 82.00, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    urbanization: [
      { year: 2001, value: 10.13, source: 'Census of India 2001' },
      { year: 2011, value: 10.48, source: 'Census of India 2011' },
      { year: 2026, value: 20.48, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    employment: [],
    education: [],
    health: []
  },
  Navsari: {
    district: 'Navsari',
    population: [
      { year: 2001, value: 1229463, source: 'Census of India 2001' },
      { year: 2011, value: 1329672, source: 'Census of India 2011' },
      { year: 2026, value: 1729796, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    literacy: [
      { year: 2001, value: 75.83, source: 'Census of India 2001' },
      { year: 2011, value: 83.88, source: 'Census of India 2011' },
      { year: 2026, value: 89.52, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    urbanization: [
      { year: 2001, value: 27.36, source: 'Census of India 2001' },
      { year: 2011, value: 30.77, source: 'Census of India 2011' },
      { year: 2026, value: 40.77, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    employment: [],
    education: [],
    health: []
  },
  Panchmahal: {
    district: 'Panchmahal',
    population: [
      { year: 2001, value: 2025277, source: 'Census of India 2001' },
      { year: 2011, value: 1642268, source: 'Census of India 2011' },
      { year: 2026, value: 2136458, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    literacy: [
      { year: 2001, value: 60.92, source: 'Census of India 2001' },
      { year: 2011, value: 70.77, source: 'Census of India 2011' },
      { year: 2026, value: 81.00, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    urbanization: [
      { year: 2001, value: 12.51, source: 'Census of India 2001' },
      { year: 2011, value: 14.00, source: 'Census of India 2011' },
      { year: 2026, value: 26.95, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    employment: [],
    education: [],
    health: []
  },
  Patan: {
    district: 'Patan',
    population: [
      { year: 2001, value: 1182709, source: 'Census of India 2001' },
      { year: 2011, value: 1335957, source: 'Census of India 2011' },
      { year: 2026, value: 1737972, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    literacy: [
      { year: 2001, value: 60.36, source: 'Census of India 2001' },
      { year: 2011, value: 72.26, source: 'Census of India 2011' },
      { year: 2026, value: 81.97, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    urbanization: [
      { year: 2001, value: 20.16, source: 'Census of India 2001' },
      { year: 2011, value: 20.92, source: 'Census of India 2011' },
      { year: 2026, value: 31.04, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    employment: [],
    education: [],
    health: []
  },
  Porbandar: {
    district: 'Porbandar',
    population: [
      { year: 2001, value: 536879, source: 'Census of India 2001' },
      { year: 2011, value: 584704, source: 'Census of India 2011' },
      { year: 2026, value: 760653, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    literacy: [
      { year: 2001, value: 68.62, source: 'Census of India 2001' },
      { year: 2011, value: 75.75, source: 'Census of India 2011' },
      { year: 2026, value: 84.24, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    urbanization: [
      { year: 2001, value: 48.69, source: 'Census of India 2001' },
      { year: 2011, value: 48.80, source: 'Census of India 2011' },
      { year: 2026, value: 58.86, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    employment: [],
    education: [],
    health: []
  },
  Rajkot: {
    district: 'Rajkot',
    population: [
      { year: 2001, value: 3177837, source: 'Census of India 2001' },
      { year: 2011, value: 3034722, source: 'Census of India 2011' },
      { year: 2026, value: 3947929, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    literacy: [
      { year: 2001, value: 74.16, source: 'Census of India 2001' },
      { year: 2011, value: 81.71, source: 'Census of India 2011' },
      { year: 2026, value: 88.11, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    urbanization: [
      { year: 2001, value: 51.29, source: 'Census of India 2001' },
      { year: 2011, value: 58.23, source: 'Census of India 2011' },
      { year: 2026, value: 72.20, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    employment: [],
    education: [],
    health: []
  },
  Sabarkantha: {
    district: 'Sabarkantha',
    population: [
      { year: 2001, value: 2082531, source: 'Census of India 2001' },
      { year: 2011, value: 1404865, source: 'Census of India 2011' },
      { year: 2026, value: 1827616, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    literacy: [
      { year: 2001, value: 66.65, source: 'Census of India 2001' },
      { year: 2011, value: 75.75, source: 'Census of India 2011' },
      { year: 2026, value: 84.24, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    urbanization: [
      { year: 2001, value: 10.81, source: 'Census of India 2001' },
      { year: 2011, value: 14.98, source: 'Census of India 2011' },
      { year: 2026, value: 26.88, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    employment: [],
    education: [],
    health: []
  },
  Surat: {
    district: 'Surat',
    population: [
      { year: 2001, value: 4275540, source: 'Census of India 2001' },
      { year: 2011, value: 6081322, source: 'Census of India 2011' },
      { year: 2026, value: 7911310, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    literacy: [
      { year: 2001, value: 77.62, source: 'Census of India 2001' },
      { year: 2011, value: 85.53, source: 'Census of India 2011' },
      { year: 2026, value: 90.59, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    urbanization: [
      { year: 2001, value: 65.55, source: 'Census of India 2001' },
      { year: 2011, value: 79.74, source: 'Census of India 2011' },
      { year: 2026, value: 89.74, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    employment: [],
    education: [],
    health: []
  },
  Surendranagar: {
    district: 'Surendranagar',
    population: [
      { year: 2001, value: 1515148, source: 'Census of India 2001' },
      { year: 2011, value: 1561066, source: 'Census of India 2011' },
      { year: 2026, value: 2030821, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    literacy: [
      { year: 2001, value: 61.61, source: 'Census of India 2001' },
      { year: 2011, value: 72.04, source: 'Census of India 2011' },
      { year: 2026, value: 81.83, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    urbanization: [
      { year: 2001, value: 26.56, source: 'Census of India 2001' },
      { year: 2011, value: 28.29, source: 'Census of India 2011' },
      { year: 2026, value: 39.78, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    employment: [],
    education: [],
    health: []
  },
  Tapi: {
    district: 'Tapi',
    population: [
      { year: 2011, value: 807022, source: 'Census of India 2011' },
      { year: 2026, value: 1049871, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    literacy: [
      { year: 2011, value: 68.26, source: 'Census of India 2011' },
      { year: 2026, value: 79.37, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    urbanization: [
      { year: 2011, value: 9.87, source: 'Census of India 2011' },
      { year: 2026, value: 19.85, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    employment: [],
    education: [],
    health: []
  },
  'The Dangs': {
    district: 'The Dangs',
    population: [
      { year: 2001, value: 186729, source: 'Census of India 2001' },
      { year: 2011, value: 228291, source: 'Census of India 2011' },
      { year: 2026, value: 296988, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    literacy: [
      { year: 2001, value: 59.65, source: 'Census of India 2001' },
      { year: 2011, value: 75.16, source: 'Census of India 2011' },
      { year: 2026, value: 83.85, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    urbanization: [
      { year: 2001, value: 0.00, source: 'Census of India 2001' },
      { year: 2011, value: 10.82, source: 'Census of India 2011' },
      { year: 2026, value: 20.81, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    employment: [],
    education: [],
    health: []
  },
  Vadodara: {
    district: 'Vadodara',
    population: [
      { year: 2001, value: 3640022, source: 'Census of India 2001' },
      { year: 2011, value: 3093795, source: 'Census of India 2011' },
      { year: 2026, value: 4024778, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    literacy: [
      { year: 2001, value: 74.73, source: 'Census of India 2001' },
      { year: 2011, value: 86.45, source: 'Census of India 2011' },
      { year: 2026, value: 91.19, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    urbanization: [
      { year: 2001, value: 45.28, source: 'Census of India 2001' },
      { year: 2011, value: 49.59, source: 'Census of India 2011' },
      { year: 2026, value: 74.43, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    employment: [],
    education: [],
    health: []
  },
  Valsad: {
    district: 'Valsad',
    population: [
      { year: 2001, value: 1410553, source: 'Census of India 2001' },
      { year: 2011, value: 1705678, source: 'Census of India 2011' },
      { year: 2026, value: 2218950, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    literacy: [
      { year: 2001, value: 69.15, source: 'Census of India 2001' },
      { year: 2011, value: 78.55, source: 'Census of India 2011' },
      { year: 2026, value: 86.06, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    urbanization: [
      { year: 2001, value: 27.02, source: 'Census of India 2001' },
      { year: 2011, value: 37.19, source: 'Census of India 2011' },
      { year: 2026, value: 47.26, source: 'Gujarat Demographic Estimate 2026', isEstimate: true }
    ],
    employment: [],
    education: [],
    health: []
  }
};

/**
 * Normalizes district names across Census of India variants and local registries.
 */
export function normalizeDistrictName(name: string): string {
  if (!name) return '';
  const norm = name.trim().toLowerCase().replace(/[^a-z0-9]/g, '');
  if (norm === 'dang' || norm === 'dangs' || norm === 'thedangs') return 'The Dangs';
  if (norm === 'kutch' || norm === 'kachchh') return 'Kachchh';
  if (norm === 'mehsana' || norm === 'mahesana') return 'Mahesana';
  if (norm === 'ahmedabad' || norm === 'ahmadabad') return 'Ahmedabad';
  if (norm === 'panchmahal' || norm === 'panchmahals') return 'Panchmahal';
  if (norm === 'banaskantha' || norm === 'banaskantha') return 'Banaskantha';
  if (norm === 'sabarkantha' || norm === 'sabarkantha') return 'Sabarkantha';
  return name.trim();
}

// Populate aliases for common spellings & administrative aliases
GUJARAT_HISTORICAL_DATA['Dang'] = GUJARAT_HISTORICAL_DATA['The Dangs'];
GUJARAT_HISTORICAL_DATA['Dangs'] = GUJARAT_HISTORICAL_DATA['The Dangs'];
GUJARAT_HISTORICAL_DATA['Kutch'] = GUJARAT_HISTORICAL_DATA['Kachchh'];
GUJARAT_HISTORICAL_DATA['Mehsana'] = GUJARAT_HISTORICAL_DATA['Mahesana'];
GUJARAT_HISTORICAL_DATA['Ahmadabad'] = GUJARAT_HISTORICAL_DATA['Ahmedabad'];

/**
 * Retrieves historical points for a district and indicator with alias normalization.
 */
export function getDistrictHistoricalData(
  districtName: string,
  indicator: DemographicIndicator
): HistoricalDataPoint[] {
  const normalized = normalizeDistrictName(districtName);
  const districtRecord = GUJARAT_HISTORICAL_DATA[districtName] || GUJARAT_HISTORICAL_DATA[normalized];
  if (!districtRecord) return [];
  return districtRecord[indicator] || [];
}
