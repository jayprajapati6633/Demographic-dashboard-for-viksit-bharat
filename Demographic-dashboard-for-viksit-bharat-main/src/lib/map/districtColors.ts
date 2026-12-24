export type IndicatorType = 
  | 'population' 
  | 'literacy' 
  | 'employment' 
  | 'education' 
  | 'health' 
  | 'urbanization';

export interface IndicatorMeta {
  key: IndicatorType;
  label: string;
  shortLabel: string;
  unit: string;
  description: string;
}

export const INDICATORS: Record<IndicatorType, IndicatorMeta> = {
  population: {
    key: 'population',
    label: 'Total Population',
    shortLabel: 'Population',
    unit: 'Million',
    description: 'Projected population distribution across Gujarat districts'
  },
  literacy: {
    key: 'literacy',
    label: 'Literacy Rate',
    shortLabel: 'Literacy',
    unit: '%',
    description: 'Percentage of population that is literate'
  },
  employment: {
    key: 'employment',
    label: 'Employment Rate',
    shortLabel: 'Employment',
    unit: '%',
    description: 'Proportion of working-age population currently employed'
  },
  education: {
    key: 'education',
    label: 'Schools & Educational Facilities',
    shortLabel: 'Education',
    unit: 'Schools',
    description: 'Total operational primary & secondary schools'
  },
  health: {
    key: 'health',
    label: 'Life Expectancy',
    shortLabel: 'Health',
    unit: 'Years',
    description: 'Average life expectancy at birth in years'
  },
  urbanization: {
    key: 'urbanization',
    label: 'Urbanization Rate',
    shortLabel: 'Urbanization',
    unit: '%',
    description: 'Percentage of district population living in urban areas'
  }
};

// 5-step sequential blue palette conforming to project visual identity
export const COLOR_PALETTE = [
  '#dbeafe', // Level 1 - Light blue (lowest)
  '#93c5fd', // Level 2 - Soft blue
  '#3b82f6', // Level 3 - Primary blue
  '#1d4ed8', // Level 4 - Rich blue
  '#1e3a8a'  // Level 5 - Deep navy (highest)
];

export const NO_DATA_COLOR = '#e2e8f0';

export interface LegendStep {
  color: string;
  label: string;
  min: number;
  max: number;
}

export function computeQuantileBreaks(values: number[]): number[] {
  const valid = values.filter(v => typeof v === 'number' && !isNaN(v)).sort((a, b) => a - b);
  if (valid.length === 0) return [0, 0, 0, 0, 0];

  const min = valid[0];
  const max = valid[valid.length - 1];

  if (min === max) {
    return [min, min, min, min, max];
  }

  // Linear breaks across the range
  const step = (max - min) / 5;
  return [
    min,
    min + step,
    min + step * 2,
    min + step * 3,
    min + step * 4,
    max
  ];
}

export function getColorForValue(value: number | null | undefined, breaks: number[]): string {
  if (value === null || value === undefined || isNaN(value)) {
    return NO_DATA_COLOR;
  }

  if (breaks.length < 6) return COLOR_PALETTE[2];

  if (value <= breaks[1]) return COLOR_PALETTE[0];
  if (value <= breaks[2]) return COLOR_PALETTE[1];
  if (value <= breaks[3]) return COLOR_PALETTE[2];
  if (value <= breaks[4]) return COLOR_PALETTE[3];
  return COLOR_PALETTE[4];
}

export function formatValueForIndicator(value: number | null | undefined, indicator: IndicatorType): string {
  if (value === null || value === undefined || isNaN(value)) {
    return 'Data unavailable';
  }

  switch (indicator) {
    case 'population':
      if (value >= 1_000_000) {
        return `${(value / 1_000_000).toFixed(2)}M`;
      }
      return `${(value / 1_000).toFixed(0)}k`;
    case 'literacy':
      return `${value.toFixed(1)}%`;
    case 'employment':
      return `${value.toFixed(1)}%`;
    case 'education':
      return `${Math.round(value).toLocaleString()} schools`;
    case 'health':
      return `${value.toFixed(1)} yrs`;
    case 'urbanization':
      return `${value.toFixed(1)}%`;
    default:
      return value.toLocaleString();
  }
}

export function getLegendSteps(breaks: number[], indicator: IndicatorType): LegendStep[] {
  if (breaks.length < 6) return [];

  return [
    {
      color: COLOR_PALETTE[0],
      label: `< ${formatValueForIndicator(breaks[1], indicator)}`,
      min: breaks[0],
      max: breaks[1]
    },
    {
      color: COLOR_PALETTE[1],
      label: `${formatValueForIndicator(breaks[1], indicator)} - ${formatValueForIndicator(breaks[2], indicator)}`,
      min: breaks[1],
      max: breaks[2]
    },
    {
      color: COLOR_PALETTE[2],
      label: `${formatValueForIndicator(breaks[2], indicator)} - ${formatValueForIndicator(breaks[3], indicator)}`,
      min: breaks[2],
      max: breaks[3]
    },
    {
      color: COLOR_PALETTE[3],
      label: `${formatValueForIndicator(breaks[3], indicator)} - ${formatValueForIndicator(breaks[4], indicator)}`,
      min: breaks[3],
      max: breaks[4]
    },
    {
      color: COLOR_PALETTE[4],
      label: `≥ ${formatValueForIndicator(breaks[4], indicator)}`,
      min: breaks[4],
      max: breaks[5]
    }
  ];
}
