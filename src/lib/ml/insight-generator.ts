/**
 * AI Demographic Insight Generator
 * Viksit Bharat 2047 - Gujarat Demographic Dashboard
 *
 * Rules:
 * 1. Plain language, academically sound explanations.
 * 2. Grounded strictly in calculated ML output and verified historical data.
 * 3. Never invents statistics or promises guaranteed outcomes.
 * 4. Checks for LLM API keys if configured; otherwise utilizes deterministic synthesis.
 */

import { DemographicIndicator, HistoricalDataPoint } from './types';
import { INDICATOR_METADATA } from '../historical-data';

interface InsightParams {
  district: string;
  indicator: DemographicIndicator;
  targetYear: number;
  predictedValue: number;
  latestActualYear: number;
  latestActualValue: number;
  growthPercentage: number;
  modelUsed: string;
  historicalPoints: HistoricalDataPoint[];
}

export async function generateAiInsight(params: InsightParams): Promise<string> {
  const {
    district,
    indicator,
    targetYear,
    predictedValue,
    latestActualYear,
    latestActualValue,
    growthPercentage,
    modelUsed
  } = params;

  const meta = INDICATOR_METADATA[indicator];
  const formattedPredicted = meta.formatValue(predictedValue);
  const formattedActual = meta.formatValue(latestActualValue);
  const direction = growthPercentage > 0 ? 'growth' : (growthPercentage < 0 ? 'decline' : 'stability');
  const absChange = Math.abs(growthPercentage).toFixed(1);

  // If an external LLM API is configured, attempt explanation
  const geminiKey = process.env.GEMINI_API_KEY;
  const openAiKey = process.env.OPENAI_API_KEY;

  if (geminiKey || openAiKey) {
    try {
      const llmExplanation = await callLlmExplanation(params, geminiKey, openAiKey);
      if (llmExplanation) {
        return llmExplanation;
      }
    } catch {
      // Fallback silently to rule-based academic engine
    }
  }

  // High-precision academic synthesis
  return buildAcademicInsight(
    district,
    meta.label,
    targetYear,
    formattedPredicted,
    latestActualYear,
    formattedActual,
    direction,
    absChange,
    growthPercentage,
    modelUsed,
    indicator
  );
}

function buildAcademicInsight(
  district: string,
  indicatorLabel: string,
  targetYear: number,
  formattedPredicted: string,
  latestActualYear: number,
  formattedActual: string,
  direction: 'growth' | 'decline' | 'stability',
  absChange: string,
  growthPercentage: number,
  modelUsed: string,
  indicator: DemographicIndicator
): string {
  const yearsSpan = targetYear - latestActualYear;

  let trendSummary = '';
  if (direction === 'growth') {
    trendSummary = `Based on the available historical ${indicatorLabel.toLowerCase()} data, the ${modelUsed} model estimates continued upward expansion for ${district}. The projected value for ${targetYear} is ${formattedPredicted}, representing an estimated increase of ${absChange}% over the latest recorded benchmark of ${formattedActual} (${latestActualYear}).`;
  } else if (direction === 'decline') {
    trendSummary = `Based on historical patterns, the ${modelUsed} model projects a moderate downward adjustment in ${indicatorLabel.toLowerCase()} for ${district}, reaching ${formattedPredicted} by ${targetYear} (a change of -${absChange}% from ${formattedActual} in ${latestActualYear}).`;
  } else {
    trendSummary = `The ${modelUsed} model indicates a steady demographic plateau for ${district}, projecting ${formattedPredicted} by ${targetYear}, closely matching the ${latestActualYear} baseline of ${formattedActual}.`;
  }

  let contextualNote = '';
  if (indicator === 'population') {
    if (targetYear === 2047) {
      contextualNote = ` In the context of Viksit Bharat 2047, this trajectory implies sustained demographic momentum over the ${yearsSpan}-year horizon, highlighting the continued importance of strategic urban infrastructure, healthcare, and educational planning.`;
    } else {
      contextualNote = ` Over this ${yearsSpan}-year window, the estimated trajectory reflects baseline demographic momentum observed across Gujarat's census cycles.`;
    }
  } else if (indicator === 'literacy') {
    contextualNote = ` With literacy rates projected to reach ${formattedPredicted}, the district shows progressive convergence toward comprehensive literacy benchmarks envisioned under state educational missions.`;
  } else if (indicator === 'urbanization') {
    contextualNote = ` The predicted urbanization level of ${formattedPredicted} highlights ongoing structural transitions from rural to municipal centers, driven by industrial and regional economic corridors.`;
  }

  const academicDisclaimer = ` Note: This projection is calculated mathematically via linear regression assuming continuity of historical parameters and does not represent an official government forecast.`;

  return `${trendSummary}${contextualNote}${academicDisclaimer}`;
}

async function callLlmExplanation(
  params: InsightParams,
  geminiKey?: string,
  openAiKey?: string
): Promise<string | null> {
  const prompt = `You are an academic demographic analyst. Explain the following machine learning output in simple, objective language for a college presentation.
District: ${params.district}
Indicator: ${params.indicator}
Historical Baseline (${params.latestActualYear}): ${params.latestActualValue}
Predicted (${params.targetYear}): ${params.predictedValue}
Estimated Growth: ${params.growthPercentage.toFixed(1)}%
Model: ${params.modelUsed}
Rules:
1. Do not invent any new numbers or statistics.
2. State clearly that this is an estimate based on available historical data and not guaranteed.
3. Keep the response to 3-4 concise sentences.`;

  if (geminiKey) {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { maxOutputTokens: 250, temperature: 0.2 }
      })
    });
    if (res.ok) {
      const data = await res.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) return text.trim();
    }
  }

  if (openAiKey) {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${openAiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 250,
        temperature: 0.2
      })
    });
    if (res.ok) {
      const data = await res.json();
      const text = data?.choices?.[0]?.message?.content;
      if (text) return text.trim();
    }
  }

  return null;
}
