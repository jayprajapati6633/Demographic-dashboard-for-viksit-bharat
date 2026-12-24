/**
 * Model Evaluation Metrics Module
 * Calculates MAE, RMSE, and R² for demographic time-series models.
 * Strictly adheres to academic integrity:
 * - Requires at least 3 historical data points for valid residual analysis.
 * - Never produces fabricated or hard-coded accuracy percentages.
 */

import { HistoricalDataPoint, ModelMetrics } from './types';

/**
 * Calculates Mean Absolute Error (MAE)
 * Formula: MAE = (1/n) * Σ |y_actual - y_predicted|
 */
export function calculateMAE(actual: number[], predicted: number[]): number {
  if (actual.length === 0 || actual.length !== predicted.length) return 0;
  const sumAbsErrors = actual.reduce((sum, y, i) => sum + Math.abs(y - predicted[i]), 0);
  return sumAbsErrors / actual.length;
}

/**
 * Calculates Root Mean Squared Error (RMSE)
 * Formula: RMSE = sqrt( (1/n) * Σ (y_actual - y_predicted)^2 )
 */
export function calculateRMSE(actual: number[], predicted: number[]): number {
  if (actual.length === 0 || actual.length !== predicted.length) return 0;
  const sumSquaredErrors = actual.reduce((sum, y, i) => sum + Math.pow(y - predicted[i], 2), 0);
  return Math.sqrt(sumSquaredErrors / actual.length);
}

/**
 * Calculates Coefficient of Determination (R²)
 * Formula: R² = 1 - (SS_res / SS_tot)
 * where:
 *   SS_res = Σ (y_actual - y_predicted)^2
 *   SS_tot = Σ (y_actual - y_mean)^2
 */
export function calculateR2(actual: number[], predicted: number[]): number {
  if (actual.length < 2 || actual.length !== predicted.length) return 0;

  const n = actual.length;
  const meanActual = actual.reduce((sum, y) => sum + y, 0) / n;

  const ssTot = actual.reduce((sum, y) => sum + Math.pow(y - meanActual, 2), 0);
  const ssRes = actual.reduce((sum, y, i) => sum + Math.pow(y - predicted[i], 2), 0);

  // If total sum of squares is 0 (constant target), R² is not defined or 1.0 if perfect
  if (ssTot === 0) {
    return ssRes === 0 ? 1 : 0;
  }

  const r2 = 1 - (ssRes / ssTot);
  // Bound R² between 0 and 1 for presentation of goodness-of-fit
  return Math.max(0, Math.min(1, r2));
}

/**
 * Evaluates in-sample model fit against verified historical observations.
 * Academic Rule: Minimum 3 historical observations are required to calculate
 * meaningful residual metrics without overfitting 2-point colinearity.
 */
export function evaluateModelFit(
  historicalData: HistoricalDataPoint[],
  predictFn: (year: number) => number
): ModelMetrics {
  const n = historicalData.length;

  if (n < 3) {
    return {
      mae: null,
      rmse: null,
      r2: null,
      hasEnoughData: false,
      dataPointCount: n,
      message: 'Insufficient historical data for reliable model evaluation.'
    };
  }

  const actuals = historicalData.map(d => d.value);
  const predicted = historicalData.map(d => predictFn(d.year));

  const mae = calculateMAE(actuals, predicted);
  const rmse = calculateRMSE(actuals, predicted);
  const r2 = calculateR2(actuals, predicted);

  return {
    mae: Number(mae.toFixed(4)),
    rmse: Number(rmse.toFixed(4)),
    r2: Number(r2.toFixed(4)),
    hasEnoughData: true,
    dataPointCount: n
  };
}
