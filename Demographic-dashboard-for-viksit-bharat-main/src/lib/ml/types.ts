/**
 * Types and interfaces for Demographic AI/ML Prediction Engine
 * Viksit Bharat 2047 - Gujarat Demographic Dashboard
 */

export type DemographicIndicator = 
  | 'population'
  | 'literacy'
  | 'urbanization'
  | 'employment'
  | 'education'
  | 'health';

export interface IndicatorMeta {
  id: DemographicIndicator;
  label: string;
  unit: string;
  description: string;
  hasSufficientData: boolean;
  minDataPointsRequired: number;
  formatValue: (val: number) => string;
}

export interface HistoricalDataPoint {
  year: number;
  value: number;
  source?: string;
  isEstimate?: boolean;
}

export interface PredictionDataPoint {
  year: number;
  actual?: number | null;
  predicted?: number | null;
  isProjected: boolean;
}

export interface ModelMetrics {
  mae: number | null; // Mean Absolute Error
  rmse: number | null; // Root Mean Square Error
  r2: number | null; // Coefficient of Determination
  hasEnoughData: boolean;
  dataPointCount: number;
  message?: string;
}

/**
 * Common interface for ML prediction algorithms.
 * Allows seamless plugging of Linear Regression, Random Forest, or XGBoost.
 */
export interface PredictionModel {
  name: string;
  description: string;
  fit(data: HistoricalDataPoint[]): void;
  predict(year: number): number;
  evaluate(): ModelMetrics;
  getEquation?(): string;
}

export interface PredictionRequest {
  district: string;
  indicator: DemographicIndicator;
  targetYear: number;
}

export interface PredictionResponse {
  success: boolean;
  district: string;
  indicator: DemographicIndicator;
  indicatorLabel: string;
  unit: string;
  predictionYear: number;
  predictedValue: number;
  predictedValueFormatted: string;
  latestActualYear: number;
  latestActualValue: number;
  latestActualFormatted: string;
  growthPercentage: number;
  growthPercentageFormatted: string;
  modelUsed: string;
  modelEquation?: string;
  historicalData: HistoricalDataPoint[];
  futureProjections: Array<{ year: number; value: number }>;
  chartTimeline: PredictionDataPoint[];
  metrics: ModelMetrics;
  aiInsight: string;
  disclaimer: string;
  error?: string;
}

export interface ComparisonRequest {
  districts: string[];
  indicator: DemographicIndicator;
  years?: number[];
}

export interface DistrictProjectionSeries {
  district: string;
  data: Array<{ year: number; value: number; formatted: string }>;
}

export interface ComparisonResponse {
  success: boolean;
  indicator: DemographicIndicator;
  indicatorLabel: string;
  unit: string;
  years: number[];
  districts: string[];
  series: DistrictProjectionSeries[];
  combinedChartData: Array<{ year: number; [district: string]: number | string }>;
  error?: string;
}
