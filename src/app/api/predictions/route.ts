import { NextRequest, NextResponse } from 'next/server';
import { PredictionService } from '@/lib/ml/prediction-service';
import { DemographicIndicator, PredictionRequest } from '@/lib/ml/types';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { district, indicator, targetYear } = body;

    if (!district || !indicator || !targetYear) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing required parameters: district, indicator, and targetYear are required.'
        },
        { status: 400 }
      );
    }

    const request: PredictionRequest = {
      district: String(district).trim(),
      indicator: indicator as DemographicIndicator,
      targetYear: Number(targetYear)
    };

    const result = await PredictionService.generatePrediction(request);

    if (!result.success) {
      return NextResponse.json(result, { status: 422 });
    }

    return NextResponse.json(result, { status: 200 });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Internal Server Error';
    return NextResponse.json(
      {
        success: false,
        error: `Prediction service encountered an unexpected error: ${message}`
      },
      { status: 500 }
    );
  }
}
