/**
 * Ordinary Least Squares (OLS) Linear Regression Model
 * Academic Implementation for Demographic Time-Series Projections
 *
 * Mathematical Foundations:
 * Given a set of n observations (x_i, y_i), where:
 *   x_i = Census/Reporting Year (independent variable)
 *   y_i = Demographic Metric Value (dependent variable)
 *
 * The best-fit linear model minimizes the Sum of Squared Residuals (SSR):
 *   SSR = Σ (y_i - (m * x_i + c))^2
 *
 * The optimal parameters (Slope m, Intercept c) are computed analytically via:
 *   m = Σ ((x_i - x_mean) * (y_i - y_mean)) / Σ (x_i - x_mean)^2
 *   c = y_mean - (m * x_mean)
 *
 * Prediction equation for future year X:
 *   Y_hat(X) = m * X + c
 */

import { HistoricalDataPoint, ModelMetrics, PredictionModel } from '../types';
import { evaluateModelFit } from '../metrics';

export class LinearRegressionModel implements PredictionModel {
  public name = 'Linear Regression';
  public description = 'Ordinary Least Squares (OLS) trend-line extrapolation from verified historical milestones.';

  private slope: number = 0;
  private intercept: number = 0;
  private isFitted: boolean = false;
  private historicalData: HistoricalDataPoint[] = [];

  /**
   * Fits the model to historical time-series points.
   * Throws an error if fewer than 2 valid data points are provided.
   */
  public fit(data: HistoricalDataPoint[]): void {
    if (!data || data.length < 2) {
      throw new Error('Linear Regression requires at least 2 historical observations to fit a trend line.');
    }

    // Sort observations chronologically
    const sorted = [...data].sort((a, b) => a.year - b.year);
    this.historicalData = sorted;

    const n = sorted.length;
    let sumX = 0;
    let sumY = 0;

    for (let i = 0; i < n; i++) {
      sumX += sorted[i].year;
      sumY += sorted[i].value;
    }

    const meanX = sumX / n;
    const meanY = sumY / n;

    let numerator = 0;
    let denominator = 0;

    for (let i = 0; i < n; i++) {
      const xDiff = sorted[i].year - meanX;
      const yDiff = sorted[i].value - meanY;
      numerator += xDiff * yDiff;
      denominator += xDiff * xDiff;
    }

    if (denominator === 0) {
      // Degenerate case: identical years
      this.slope = 0;
      this.intercept = meanY;
    } else {
      this.slope = numerator / denominator;
      this.intercept = meanY - this.slope * meanX;
    }

    this.isFitted = true;
  }

  /**
   * Evaluates the linear model for a target future year.
   * Clamps non-physical values (e.g. population cannot be negative, literacy bounded at [0, 100]).
   */
  public predict(year: number, indicatorType?: string): number {
    if (!this.isFitted) {
      throw new Error('Model must be fitted to historical data before generating predictions.');
    }

    let prediction = this.slope * year + this.intercept;

    // Boundary constraints for physical realism in demographic statistics:
    if (indicatorType === 'population' || indicatorType === 'urbanization') {
      prediction = Math.max(0, prediction);
    }

    if (indicatorType === 'literacy' || indicatorType === 'urbanization') {
      prediction = Math.min(100, Math.max(0, prediction));
    }

    return prediction;
  }

  /**
   * Calculates MAE, RMSE, and R² against the training historical data.
   */
  public evaluate(): ModelMetrics {
    if (!this.isFitted) {
      return {
        mae: null,
        rmse: null,
        r2: null,
        hasEnoughData: false,
        dataPointCount: 0,
        message: 'Model has not been fitted.'
      };
    }

    return evaluateModelFit(this.historicalData, (yr) => this.predict(yr));
  }

  /**
   * Formats the mathematical equation for academic clarity.
   */
  public getEquation(): string {
    if (!this.isFitted) return 'y = mx + c (Not Fitted)';
    const sign = this.intercept >= 0 ? '+' : '-';
    const absIntercept = Math.abs(this.intercept).toLocaleString(undefined, { maximumFractionDigits: 2 });
    return `y = ${this.slope.toFixed(2)} * (Year) ${sign} ${absIntercept}`;
  }

  public getSlope(): number {
    return this.slope;
  }

  public getIntercept(): number {
    return this.intercept;
  }
}
