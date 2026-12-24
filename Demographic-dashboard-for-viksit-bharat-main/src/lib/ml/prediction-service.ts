/**
 * Core Demographic Prediction Service
 * Viksit Bharat 2047 - Gujarat Demographic Dashboard
 *
 * Implements the end-to-end analytical pipeline:
 * 1. Fetch historical data from InsForge / verified local repository
 * 2. Preprocess & validate data sufficiency
 * 3. Fit Linear Regression ML model
 * 4. Compute target prediction & 2026-2047 trajectory
 * 5. Compute model evaluation metrics (MAE, RMSE, R²)
 * 6. Generate AI demographic insight
 */

import { supabase, insforge } from '../insforge';
import {
  ComparisonRequest,
  ComparisonResponse,
  DemographicIndicator,
  HistoricalDataPoint,
  PredictionDataPoint,
  PredictionRequest,
  PredictionResponse
} from './types';
import { LinearRegressionModel } from './models/linear-regression';
import { validateAndPreprocess, VALID_PREDICTION_YEARS } from './preprocessor';
import { INDICATOR_METADATA } from '../historical-data';
import { generateAiInsight } from './insight-generator';

const OFFICIAL_PROJECTION_YEARS = [2026, 2031, 2036, 2041, 2047];

export class PredictionService {
  /**
   * Attempts to fetch district demographic records from InsForge / Supabase database.
   * If remote database is unavailable or tables are unpopulated, returns null to fallback to repository dataset.
   */
  private static async fetchFromInsForge(
    districtName: string,
    indicator: DemographicIndicator
  ): Promise<HistoricalDataPoint[] | null> {
    try {
      // Check if Supabase URL is real and not mock placeholder
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
      if (!supabaseUrl || supabaseUrl.includes('mock-project.supabase.co')) {
        return null;
      }

      // Query district id
      const { data: districtRow, error: distError } = await supabase
        .from('districts')
        .select('id, name')
        .ilike('name', districtName)
        .maybeSingle();

      if (distError || !districtRow) {
        return null;
      }

      // Query corresponding indicator table
      let table = 'population_data';
      let valueCol = 'total_population';

      if (indicator === 'literacy') {
        table = 'education_data';
        valueCol = 'overall_literacy_rate';
      } else if (indicator === 'employment') {
        table = 'employment_data';
        valueCol = 'employment_rate';
      } else if (indicator === 'health') {
        table = 'health_data';
        valueCol = 'life_expectancy';
      }

      const { data: rows, error: queryError } = await supabase
        .from(table)
        .select(`year, ${valueCol}`)
        .eq('district_id', districtRow.id)
        .order('year', { ascending: true });

      if (queryError || !rows || rows.length === 0) {
        return null;
      }

      const points: HistoricalDataPoint[] = rows
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .filter((r: any) => r[valueCol] !== null && !isNaN(Number(r[valueCol])))
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .map((r: any) => ({
          year: Number(r.year),
          value: Number(r[valueCol]),
          source: 'InsForge Database'
        }));

      return points.length > 0 ? points : null;
    } catch {
      return null;
    }
  }

  /**
   * Generates a future demographic prediction for a district and indicator.
   */
  public static async generatePrediction(
    request: PredictionRequest
  ): Promise<PredictionResponse> {
    const { district, indicator, targetYear } = request;

    // 1. Validation & Preprocessing
    const prep = validateAndPreprocess(district, indicator, targetYear);
    if (!prep.isValid) {
      return this.createErrorResponse(
        prep.district || district,
        indicator,
        targetYear,
        prep.errorMessage || 'Invalid prediction parameters.'
      );
    }

    // 2. Fetch data (InsForge if available, otherwise verified repository points)
    let historicalData: HistoricalDataPoint[] = prep.dataPoints;
    const remoteData = await this.fetchFromInsForge(prep.district, indicator);
    if (remoteData && remoteData.length >= 2) {
      historicalData = remoteData;
    }

    const meta = INDICATOR_METADATA[indicator];

    // 3. Train Machine Learning Model (Linear Regression)
    const model = new LinearRegressionModel();
    try {
      model.fit(historicalData);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Model training failure';
      return this.createErrorResponse(prep.district, indicator, targetYear, msg);
    }

    // 4. Calculate Predicted Value for Target Year
    const predictedValue = model.predict(targetYear, indicator);

    // Latest historical actual value
    const latestActualPoint = historicalData[historicalData.length - 1];
    const latestActualValue = latestActualPoint.value;
    const latestActualYear = latestActualPoint.year;

    // Calculate growth percentage from latest actual benchmark
    let growthPercentage = 0;
    if (latestActualValue !== 0) {
      growthPercentage = ((predictedValue - latestActualValue) / Math.abs(latestActualValue)) * 100;
    }

    // 5. Compute full future projections for milestone years (2026, 2031, 2036, 2041, 2047)
    const futureProjections = OFFICIAL_PROJECTION_YEARS.map(yr => ({
      year: yr,
      value: Number(model.predict(yr, indicator).toFixed(2))
    }));

    // 6. Build combined timeline for Recharts visualization
    // Historical actual points
    const chartTimeline: PredictionDataPoint[] = [];

    // Add historical actual points
    historicalData.forEach(pt => {
      chartTimeline.push({
        year: pt.year,
        actual: Number(pt.value.toFixed(2)),
        predicted: null,
        isProjected: false
      });
    });

    // Add predicted points (including connection point at latest actual or 2026)
    OFFICIAL_PROJECTION_YEARS.forEach(yr => {
      // Avoid duplicate year if 2026 was in historical data
      const existing = chartTimeline.find(c => c.year === yr);
      const val = Number(model.predict(yr, indicator).toFixed(2));
      if (existing) {
        existing.predicted = val;
      } else {
        chartTimeline.push({
          year: yr,
          actual: null,
          predicted: val,
          isProjected: true
        });
      }
    });

    // Sort chart timeline chronologically
    chartTimeline.sort((a, b) => a.year - b.year);

    // 7. Calculate Model Evaluation Metrics (MAE, RMSE, R²)
    const metrics = model.evaluate();

    // 8. Generate AI Insight
    const aiInsight = await generateAiInsight({
      district: prep.district,
      indicator,
      targetYear,
      predictedValue,
      latestActualYear,
      latestActualValue,
      growthPercentage,
      modelUsed: model.name,
      historicalPoints: historicalData
    });

    const disclaimer =
      'Predictions are estimates calculated dynamically via Machine Learning using available verified historical data. They are intended for academic research and planning analysis, and should not be interpreted as official government projections.';

    return {
      success: true,
      district: prep.district,
      indicator,
      indicatorLabel: meta.label,
      unit: meta.unit,
      predictionYear: targetYear,
      predictedValue: Number(predictedValue.toFixed(2)),
      predictedValueFormatted: meta.formatValue(predictedValue),
      latestActualYear,
      latestActualValue,
      latestActualFormatted: meta.formatValue(latestActualValue),
      growthPercentage: Number(growthPercentage.toFixed(2)),
      growthPercentageFormatted: `${growthPercentage >= 0 ? '+' : ''}${growthPercentage.toFixed(1)}%`,
      modelUsed: model.name,
      modelEquation: model.getEquation(),
      historicalData,
      futureProjections,
      chartTimeline,
      metrics,
      aiInsight,
      disclaimer
    };
  }

  /**
   * Compares future projections across up to 3 districts.
   */
  public static async compareDistricts(
    request: ComparisonRequest
  ): Promise<ComparisonResponse> {
    const { districts, indicator, years = OFFICIAL_PROJECTION_YEARS } = request;
    const meta = INDICATOR_METADATA[indicator];

    if (!meta.hasSufficientData) {
      return {
        success: false,
        indicator,
        indicatorLabel: meta.label,
        unit: meta.unit,
        years,
        districts: [],
        series: [],
        combinedChartData: [],
        error: `Insufficient historical data available to compare districts for ${meta.label}.`
      };
    }

    const selectedDistricts = districts.slice(0, 3);
    const seriesList: { district: string; data: Array<{ year: number; value: number; formatted: string }> }[] = [];

    for (const dist of selectedDistricts) {
      const predResult = await this.generatePrediction({
        district: dist,
        indicator,
        targetYear: 2047
      });

      if (!predResult.success) {
        continue;
      }

      const distProjections = years.map(yr => {
        const match = predResult.futureProjections.find(f => f.year === yr);
        const val = match ? match.value : predResult.predictedValue;
        return {
          year: yr,
          value: val,
          formatted: meta.formatValue(val)
        };
      });

      seriesList.push({
        district: dist,
        data: distProjections
      });
    }

    if (seriesList.length === 0) {
      return {
        success: false,
        indicator,
        indicatorLabel: meta.label,
        unit: meta.unit,
        years,
        districts: [],
        series: [],
        combinedChartData: [],
        error: 'Unable to generate comparison. Please check that selected districts have valid historical records.'
      };
    }

    // Build unified tabular chart format for Recharts
    const combinedChartData = years.map(yr => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const row: any = { year: yr };
      seriesList.forEach(s => {
        const point = s.data.find(d => d.year === yr);
        row[s.district] = point ? point.value : null;
      });
      return row;
    });

    return {
      success: true,
      indicator,
      indicatorLabel: meta.label,
      unit: meta.unit,
      years,
      districts: seriesList.map(s => s.district),
      series: seriesList,
      combinedChartData
    };
  }

  private static createErrorResponse(
    district: string,
    indicator: DemographicIndicator,
    targetYear: number,
    error: string
  ): PredictionResponse {
    const meta = INDICATOR_METADATA[indicator] || {
      id: indicator,
      label: indicator,
      unit: '',
      description: '',
      hasSufficientData: false,
      minDataPointsRequired: 2,
      formatValue: (v: number) => String(v)
    };

    return {
      success: false,
      district,
      indicator,
      indicatorLabel: meta.label,
      unit: meta.unit,
      predictionYear: targetYear,
      predictedValue: 0,
      predictedValueFormatted: 'N/A',
      latestActualYear: 0,
      latestActualValue: 0,
      latestActualFormatted: 'N/A',
      growthPercentage: 0,
      growthPercentageFormatted: '0%',
      modelUsed: 'Linear Regression',
      historicalData: [],
      futureProjections: [],
      chartTimeline: [],
      metrics: {
        mae: null,
        rmse: null,
        r2: null,
        hasEnoughData: false,
        dataPointCount: 0,
        message: 'Prediction could not be evaluated.'
      },
      aiInsight: '',
      disclaimer: '',
      error
    };
  }
}
