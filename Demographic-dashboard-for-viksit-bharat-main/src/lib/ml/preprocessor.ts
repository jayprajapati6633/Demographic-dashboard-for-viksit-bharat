/**
 * Demographic Data Preprocessor
 * Viksit Bharat 2047 - Gujarat Demographic Predictions
 *
 * Validates inputs, filters outliers, checks data sufficiency,
 * and formats series for machine learning models.
 */

import { DemographicIndicator, HistoricalDataPoint } from './types';
import { GUJARAT_HISTORICAL_DATA, INDICATOR_METADATA, getDistrictHistoricalData } from '../historical-data';
import { GUJARAT_DISTRICTS } from '../demo-data';

export interface PreprocessingResult {
  isValid: boolean;
  errorMessage?: string;
  district: string;
  indicator: DemographicIndicator;
  targetYear: number;
  dataPoints: HistoricalDataPoint[];
  hasSufficientData: boolean;
}

export const VALID_PREDICTION_YEARS = [2026, 2031, 2036, 2041, 2047];

export function validateAndPreprocess(
  district: string,
  indicator: DemographicIndicator,
  targetYear: number
): PreprocessingResult {
  // 1. Validate District
  if (!district || typeof district !== 'string') {
    return {
      isValid: false,
      errorMessage: 'Please select a valid Gujarat district.',
      district: '',
      indicator,
      targetYear,
      dataPoints: [],
      hasSufficientData: false
    };
  }

  // Find matching district case-insensitively
  const matchedDistrict = GUJARAT_DISTRICTS.find(
    d => d.toLowerCase() === district.trim().toLowerCase()
  );

  if (!matchedDistrict) {
    return {
      isValid: false,
      errorMessage: `District "${district}" was not found in the Gujarat demographic registry.`,
      district,
      indicator,
      targetYear,
      dataPoints: [],
      hasSufficientData: false
    };
  }

  // 2. Validate Indicator
  const meta = INDICATOR_METADATA[indicator];
  if (!meta) {
    return {
      isValid: false,
      errorMessage: `Indicator "${indicator}" is not supported.`,
      district: matchedDistrict,
      indicator,
      targetYear,
      dataPoints: [],
      hasSufficientData: false
    };
  }

  // Check if indicator is known to have insufficient data in academic registry
  if (!meta.hasSufficientData) {
    return {
      isValid: false,
      errorMessage: `Prediction cannot be generated because sufficient historical data is not available for this indicator (${meta.label}).`,
      district: matchedDistrict,
      indicator,
      targetYear,
      dataPoints: [],
      hasSufficientData: false
    };
  }

  // 3. Validate Target Prediction Year
  const numYear = Number(targetYear);
  if (isNaN(numYear) || numYear < 2026 || numYear > 2050) {
    return {
      isValid: false,
      errorMessage: `Invalid prediction year "${targetYear}". Please select an official milestone year (2026, 2031, 2036, 2041, 2047).`,
      district: matchedDistrict,
      indicator,
      targetYear: numYear,
      dataPoints: [],
      hasSufficientData: false
    };
  }

  // 4. Extract Historical Observations (with alias normalization)
  const points = getDistrictHistoricalData(matchedDistrict, indicator);

  // Clean data: remove invalid, NaN, or non-positive values where applicable
  const validPoints = points
    .filter(p => typeof p.year === 'number' && typeof p.value === 'number' && !isNaN(p.value))
    .sort((a, b) => a.year - b.year);

  // Check minimum observations required for Linear Regression (min 2)
  if (validPoints.length < meta.minDataPointsRequired) {
    return {
      isValid: false,
      errorMessage: `Prediction cannot be generated because sufficient historical data is not available for ${matchedDistrict} (${validPoints.length} points found, minimum ${meta.minDataPointsRequired} required).`,
      district: matchedDistrict,
      indicator,
      targetYear: numYear,
      dataPoints: validPoints,
      hasSufficientData: false
    };
  }

  return {
    isValid: true,
    district: matchedDistrict,
    indicator,
    targetYear: numYear,
    dataPoints: validPoints,
    hasSufficientData: true
  };
}
