import { NextRequest, NextResponse } from 'next/server';
import { PredictionService } from '@/lib/ml/prediction-service';
import { ComparisonRequest, DemographicIndicator } from '@/lib/ml/types';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { districts, indicator, years } = body;

    if (!Array.isArray(districts) || districts.length === 0 || !indicator) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing required parameters: districts array (1-3 districts) and indicator are required.'
        },
        { status: 400 }
      );
    }

    const request: ComparisonRequest = {
      districts: districts.map(d => String(d).trim()),
      indicator: indicator as DemographicIndicator,
      years: Array.isArray(years) ? years.map(Number) : undefined
    };

    const result = await PredictionService.compareDistricts(request);

    if (!result.success) {
      return NextResponse.json(result, { status: 422 });
    }

    return NextResponse.json(result, { status: 200 });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Internal Server Error';
    return NextResponse.json(
      {
        success: false,
        error: `Comparison service encountered an unexpected error: ${message}`
      },
      { status: 500 }
    );
  }
}
