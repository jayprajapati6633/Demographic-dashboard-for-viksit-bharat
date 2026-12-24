-- Users and Profiles
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  full_name TEXT,
  role TEXT DEFAULT 'user',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Districts
CREATE TABLE districts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT UNIQUE NOT NULL,
  region TEXT,
  area_sq_km NUMERIC,
  established_year INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Population Data
CREATE TABLE population_data (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  district_id UUID REFERENCES districts(id),
  year INTEGER NOT NULL,
  total_population BIGINT,
  male_population BIGINT,
  female_population BIGINT,
  urban_population BIGINT,
  rural_population BIGINT,
  population_density NUMERIC,
  growth_rate NUMERIC,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(district_id, year)
);

-- Education & Literacy Data
CREATE TABLE education_data (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  district_id UUID REFERENCES districts(id),
  year INTEGER NOT NULL,
  overall_literacy_rate NUMERIC,
  male_literacy_rate NUMERIC,
  female_literacy_rate NUMERIC,
  urban_literacy_rate NUMERIC,
  rural_literacy_rate NUMERIC,
  primary_enrollment BIGINT,
  higher_education_enrollment BIGINT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(district_id, year)
);

-- Employment Data
CREATE TABLE employment_data (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  district_id UUID REFERENCES districts(id),
  year INTEGER NOT NULL,
  employment_rate NUMERIC,
  unemployment_rate NUMERIC,
  workforce_participation NUMERIC,
  male_workforce_participation NUMERIC,
  female_workforce_participation NUMERIC,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(district_id, year)
);

-- Health Data
CREATE TABLE health_data (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  district_id UUID REFERENCES districts(id),
  year INTEGER NOT NULL,
  life_expectancy NUMERIC,
  infant_mortality_rate NUMERIC,
  hospitals_count INTEGER,
  beds_per_1000 NUMERIC,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(district_id, year)
);

-- Row Level Security (RLS)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE districts ENABLE ROW LEVEL SECURITY;
ALTER TABLE population_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE education_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE employment_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE health_data ENABLE ROW LEVEL SECURITY;

-- Read Access Policies (Public read for authenticated users)
CREATE POLICY "Public read profiles" ON profiles FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Public read districts" ON districts FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Public read population" ON population_data FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Public read education" ON education_data FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Public read employment" ON employment_data FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Public read health" ON health_data FOR SELECT USING (auth.role() = 'authenticated');
