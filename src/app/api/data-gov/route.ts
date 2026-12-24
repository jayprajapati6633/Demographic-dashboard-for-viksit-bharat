import { NextRequest, NextResponse } from 'next/server';
import {
  fetchDataGovResource,
  fetchGujaratDemographicRecords,
  fetchGujaratCensus2011,
  DATA_GOV_PRESETS
} from '@/lib/api/data-gov';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);

    const preset = searchParams.get('preset') || (searchParams.get('resourceId') ? undefined : 'GUJARAT_PCA_2011');
    const customResourceId = searchParams.get('resourceId') || searchParams.get('resource_id');
    const district = searchParams.get('district') || undefined;
    const tru = (searchParams.get('tru') as 'Total' | 'Rural' | 'Urban') || 'Total';
    const limit = Number(searchParams.get('limit')) || 100;
    const offset = Number(searchParams.get('offset')) || 0;

    let resourceId = customResourceId;

    if (preset && preset in DATA_GOV_PRESETS) {
      resourceId = DATA_GOV_PRESETS[preset as keyof typeof DATA_GOV_PRESETS];
    }

    if (!resourceId) {
      return NextResponse.json(
        {
          success: false,
          error:
            'A valid resourceId or preset query parameter is required (e.g. ?preset=GUJARAT_PCA_2011 or ?resourceId=4c0b7dd3-159e-4e0e-b0bb-e88f3cfd7941).'
        },
        { status: 400 }
      );
    }

    // Extract any additional filters passed via query parameters (filters[name]=val)
    const filters: Record<string, string> = {};
    searchParams.forEach((val, key) => {
      const match = key.match(/^filters\[(.*)\]$/);
      if (match && match[1]) {
        filters[match[1]] = val;
      }
    });

    let data;
    if (Object.keys(filters).length > 0) {
      data = await fetchDataGovResource({
        resourceId,
        limit,
        offset,
        filters
      });
    } else if (resourceId === DATA_GOV_PRESETS.GUJARAT_PCA_2011) {
      // Use dedicated Gujarat Census 2011 parser
      data = await fetchGujaratCensus2011({
        district,
        tru,
        limit
      });
    } else {
      // Defaults to generic Gujarat demographic filter
      data = await fetchGujaratDemographicRecords(resourceId, {
        district,
        limit,
        offset
      });
    }

    return NextResponse.json({
      success: true,
      data
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Internal Server Error';
    const isApiKeyError = message.includes('DATA_GOV_IN_API_KEY') || message.includes('API key');

    return NextResponse.json(
      {
        success: false,
        error: message,
        hint: isApiKeyError
          ? 'Add your DATA_GOV_IN_API_KEY from https://www.data.gov.in to your .env.local file'
          : undefined
      },
      { status: isApiKeyError ? 401 : 500 }
    );
  }
}
