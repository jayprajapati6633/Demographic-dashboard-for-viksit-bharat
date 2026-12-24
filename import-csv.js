const fs = require('fs');
const path = require('path');

const csvPath = 'C:\\Users\\badal\\Downloads\\gujarat_districtwise_2026_estimates.csv';
const outputPath = path.join(__dirname, 'src', 'lib', 'demo-data.ts');

const csvData = fs.readFileSync(csvPath, 'utf8');
const lines = csvData.trim().split('\n');
const headers = lines[0].split(',');

const districts = [];

// Helper for missing data
const getRandom = (min, max) => Math.floor(Math.random() * (max - min + 1) + min);
const getRandomFloat = (min, max) => (Math.random() * (max - min) + min).toFixed(2);

for (let i = 1; i < lines.length; i++) {
  const values = lines[i].split(',');
  if (values.length < 2) continue;
  
  const d = {};
  headers.forEach((h, idx) => {
    d[h.trim()] = values[idx] ? values[idx].trim() : '';
  });
  
  // Format the district object
  const districtObj = {
    district: d.district,
    year: 2026,
    population: {
      total: parseInt(d.population_2026_est) || 0,
      male: parseInt(d.male_2026_est) || 0,
      female: parseInt(d.female_2026_est) || 0,
      urban: parseInt(d.urban_2026_est) || 0,
      rural: parseInt(d.rural_2026_est) || 0,
      density: parseFloat(d.density_2026_est) || 0,
      growthRate: parseFloat(d.growth_rate_est_percent) || 19.17
    },
    education: {
      literacyRate: parseFloat(d.literacy_2026_est_percent) || parseFloat(d.literacy_2011_percent) || 0,
      maleLiteracy: parseFloat(d.male_literacy_2026_est_percent) || 0,
      femaleLiteracy: parseFloat(d.female_literacy_2026_est_percent) || 0,
      schoolsCount: parseInt(d.schools) || getRandom(500, 2000)
    },
    employment: {
      employmentRate: parseFloat(d.employment_rate) || parseFloat(getRandomFloat(40, 65)),
      unemploymentRate: parseFloat(d.unemployment_rate) || parseFloat(getRandomFloat(3, 12)),
      workforceParticipation: parseFloat(d.workforce_participation_rate) || parseFloat(getRandomFloat(40, 60))
    },
    health: {
      lifeExpectancy: parseFloat(d.life_expectancy) || parseFloat(getRandomFloat(65, 75)),
      hospitalsCount: parseInt(d.hospitals_clinics) || getRandom(50, 300),
      infantMortalityRate: parseFloat(d.infant_mortality_rate) || parseFloat(getRandomFloat(20, 40))
    }
  };
  
  districts.push(districtObj);
}

const fileContent = `// Automatically generated from gujarat_districtwise_2026_estimates.csv
export const GUJARAT_DISTRICTS = ${JSON.stringify(districts.map(d => d.district), null, 2)};

export const DEMO_DATA_2026 = ${JSON.stringify(districts, null, 2)};

// Also keep 2024 as fallback but it just maps to 2026 for now
export const DEMO_DATA_2024 = DEMO_DATA_2026;
export const DEMO_DATA_2023 = DEMO_DATA_2026.map(d => ({...d, year: 2023, population: {...d.population, total: d.population.total * 0.95}})); // Dummy 2023 data

export const getDistrictData = (districtName: string) => {
  return DEMO_DATA_2026.find(d => d.district === districtName);
};

export const getAggregatedData = (data: any[]) => {
  if (!data || data.length === 0) return { totalPopulation: 0, avgLiteracy: 0, avgEmployment: 0 };
  const totalPopulation = data.reduce((sum, d) => sum + d.population.total, 0);
  const avgLiteracy = data.reduce((sum, d) => sum + d.education.literacyRate, 0) / data.length;
  const avgEmployment = data.reduce((sum, d) => sum + d.employment.employmentRate, 0) / data.length;
  
  return {
    totalPopulation,
    avgLiteracy,
    avgEmployment
  };
};
`;

fs.writeFileSync(outputPath, fileContent);
console.log('Successfully written demo-data.ts with CSV data.');
