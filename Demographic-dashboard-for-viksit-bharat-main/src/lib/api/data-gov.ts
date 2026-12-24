/**
 * Open Government Data (data.gov.in) Platform Client
 * Viksit Bharat 2047 - Demographic Analysis Platform
 *
 * Provides typed access to data.gov.in API resources with:
 * - Server-side API key management (never leaked to frontend)
 * - State and District filtering (Gujarat-specific and multi-state)
 * - Pagination (limit/offset)
 * - Comprehensive error handling and schema normalization
 */

export interface DataGovQueryParams {
  resourceId: string;
  limit?: number;
  offset?: number;
  filters?: Record<string, string>;
  format?: 'json' | 'xml' | 'csv';
}

export interface DataGovRecord {
  [key: string]: string | number | null | undefined;
}

export interface DataGovApiResponse<T = DataGovRecord> {
  status: 'ok' | 'failed' | string;
  message?: string;
  total?: number;
  count?: number;
  limit?: string | number;
  offset?: string | number;
  records: T[];
  title?: string;
  desc?: string;
  created_date?: string;
  updated_date?: string;
}

/**
 * Common verified demographic & educational resource presets on data.gov.in
 */
export const DATA_GOV_PRESETS = {
  // Primary Census Abstract 2011 - Gujarat (Official District-level Census)
  GUJARAT_PCA_2011: '4c0b7dd3-159e-4e0e-b0bb-e88f3cfd7941',
  // District-wise Census Demographics (Primary Census Abstract)
  CENSUS_PCA_DISTRICTS: '4c0b7dd3-159e-4e0e-b0bb-e88f3cfd7941',
  // UDISE+ School Education & Gross Enrollment
  UDISE_DISTRICT_ENROLLMENT: '6176ee09-3d56-4a3b-8115-238ad579b132',
  // Health & Family Welfare District Statistics
  HEALTH_HMIS_INDICATORS: '6dd565a4-c782-446a-939e-d3090623d38c',
} as const;

/**
 * Fetches data from data.gov.in Open Government Data API
 */
export async function fetchDataGovResource<T = DataGovRecord>(
  params: DataGovQueryParams
): Promise<DataGovApiResponse<T>> {
  const apiKey = process.env.DATA_GOV_IN_API_KEY;

  if (!apiKey || apiKey.trim() === '' || apiKey.includes('your_')) {
    throw new Error(
      'Missing or invalid DATA_GOV_IN_API_KEY. Please add your verified data.gov.in API key to .env.local'
    );
  }

  const {
    resourceId,
    limit = 100,
    offset = 0,
    filters = {},
    format = 'json'
  } = params;

  if (!resourceId) {
    throw new Error('A resourceId is required to query data.gov.in');
  }

  const url = new URL(`https://api.data.gov.in/resource/${encodeURIComponent(resourceId)}`);
  url.searchParams.set('api-key', apiKey);
  url.searchParams.set('format', format);
  url.searchParams.set('limit', String(limit));
  url.searchParams.set('offset', String(offset));

  // Append data.gov.in filter query parameters: filters[key]=val
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(`filters[${key}]`, value);
    }
  });

  try {
    const res = await fetch(url.toString(), {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'ViksitBharat2047-DemographicDashboard/1.0'
      },
      next: { revalidate: 3600 } // Cache for 1 hour
    });

    if (!res.ok) {
      if (res.status === 401 || res.status === 403) {
        throw new Error('data.gov.in API key authorization failed. Check if your API key is active.');
      }
      if (res.status === 404) {
        throw new Error(`Resource ID "${resourceId}" not found on data.gov.in.`);
      }
      if (res.status === 429) {
        throw new Error('data.gov.in rate limit exceeded. Please wait a moment before trying again.');
      }
      throw new Error(`data.gov.in returned HTTP ${res.status}: ${res.statusText}`);
    }

    const data: DataGovApiResponse<T> = await res.json();

    if (data.status === 'failed') {
      throw new Error(data.message || 'data.gov.in query returned status: failed');
    }

    return {
      ...data,
      records: Array.isArray(data.records) ? data.records : []
    };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown data.gov.in network failure';
    throw new Error(`data.gov.in Fetch Error: ${message}`);
  }
}

/**
 * Convenience helper to fetch Gujarat District records from any demographic dataset
 */
export async function fetchGujaratDemographicRecords(
  resourceId: string,
  options?: {
    district?: string;
    limit?: number;
    offset?: number;
  }
) {
  const filters: Record<string, string> = {
    state: 'Gujarat',
  };

  if (options?.district) {
    filters.district = options.district;
  }

  return fetchDataGovResource({
    resourceId,
    limit: options?.limit || 100,
    offset: options?.offset || 0,
    filters
  });
}

/**
 * Dedicated helper for Primary Census Abstract 2011 - Gujarat (Resource: 4c0b7dd3-159e-4e0e-b0bb-e88f3cfd7941)
 * Extracts district totals, gender breakups, literacy and workforce data.
 */
export async function fetchGujaratCensus2011(options?: {
  district?: string;
  tru?: 'Total' | 'Rural' | 'Urban';
  limit?: number;
}) {
  const filters: Record<string, string> = {
    level: options?.district ? 'DISTRICT' : 'DISTRICT',
    tru: options?.tru || 'Total'
  };

  if (options?.district) {
    filters.name = options.district;
  }

  return fetchDataGovResource({
    resourceId: DATA_GOV_PRESETS.GUJARAT_PCA_2011,
    limit: options?.limit || 100,
    filters
  });
}

