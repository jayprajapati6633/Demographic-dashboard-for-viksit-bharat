-- AI Predictions Logging & Evaluation Schema
-- Compatible with InsForge / Supabase PostgreSQL backend
-- Stores generated model runs and academic evaluation snapshots

CREATE TABLE IF NOT EXISTS ai_prediction_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  district_name TEXT NOT NULL,
  indicator TEXT NOT NULL,
  prediction_year INTEGER NOT NULL,
  predicted_value NUMERIC NOT NULL,
  latest_actual_year INTEGER NOT NULL,
  latest_actual_value NUMERIC NOT NULL,
  growth_percentage NUMERIC,
  model_name TEXT DEFAULT 'Linear Regression',
  model_equation TEXT,
  mae NUMERIC,
  rmse NUMERIC,
  r2 NUMERIC,
  ai_insight TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE ai_prediction_logs ENABLE ROW LEVEL SECURITY;

-- Read policy for authenticated users and public demo access
CREATE POLICY "Public read ai_prediction_logs" 
  ON ai_prediction_logs FOR SELECT 
  USING (true);

-- Insert policy for prediction logging
CREATE POLICY "Insert ai_prediction_logs" 
  ON ai_prediction_logs FOR INSERT 
  WITH CHECK (true);
