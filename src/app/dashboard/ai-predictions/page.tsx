"use client"

import React, { useState, useEffect, useCallback, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { motion, Variants } from "framer-motion"
import { Sparkles, BrainCircuit, RefreshCw, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DemographicIndicator, PredictionResponse } from "@/lib/ml/types"
import { PredictionControls } from "@/components/predictions/prediction-controls"
import { PredictionSummaryCards } from "@/components/predictions/prediction-summary-cards"
import { ActualVsPredictedChart } from "@/components/predictions/actual-vs-predicted-chart"
import { ModelValidationCard } from "@/components/predictions/model-validation-card"
import { AiInsightCard } from "@/components/predictions/ai-insight-card"
import { ViksitBharat2047Section } from "@/components/predictions/viksit-bharat-2047-section"
import { DistrictComparisonSection } from "@/components/predictions/district-comparison-section"
import { DataGovSyncModal } from "@/components/data-gov/DataGovSyncModal"

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const item: Variants = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
}

function AiPredictionsContent() {
  const searchParams = useSearchParams()
  const districtParam = searchParams.get("district")

  const [district, setDistrict] = useState<string>(districtParam || "Surat")
  const [indicator, setIndicator] = useState<DemographicIndicator>("population")
  const [targetYear, setTargetYear] = useState<number>(2031)

  useEffect(() => {
    if (districtParam && districtParam !== district) {
      setDistrict(districtParam)
    }
  }, [districtParam])

  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [prediction, setPrediction] = useState<PredictionResponse | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const handleGenerate = useCallback(async () => {
    setIsLoading(true)
    setErrorMessage(null)

    try {
      const response = await fetch("/api/predictions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          district,
          indicator,
          targetYear
        })
      })

      const data: PredictionResponse = await response.json()

      if (!response.ok || !data.success) {
        setErrorMessage(data.error || "Failed to generate prediction for the selected parameters.")
        if (!data.success) {
          setPrediction(null)
        }
      } else {
        setPrediction(data)
      }
    } catch {
      setErrorMessage("Network error occurred while communicating with the prediction engine.")
      setPrediction(null)
    } finally {
      setIsLoading(false)
    }
  }, [district, indicator, targetYear])

  // Automatically generate initial prediction on first mount
  useEffect(() => {
    handleGenerate()
  }, [handleGenerate])

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="flex flex-col gap-6 pb-12"
    >
      {/* Page Header */}
      <motion.div variants={item} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 w-fit">
            <BrainCircuit className="h-3.5 w-3.5" />
            <span>Machine Learning & Demographic Modeling</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-gradient">
            AI Demographic Predictions
          </h1>
          <p className="text-muted-foreground text-sm max-w-2xl">
            Explore future demographic trends of Gujarat using historical data and machine learning.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <DataGovSyncModal district={district} />
          <Button
            variant="outline"
            size="sm"
            onClick={handleGenerate}
            disabled={isLoading}
            className="rounded-xl text-xs gap-1.5 border-border/60 hover:bg-primary/10 hover:text-primary transition-all shadow-sm"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`} />
            <span>Recalculate Model</span>
          </Button>
        </div>
      </motion.div>

      {/* Prediction Controls Card */}
      <motion.div variants={item}>
        <PredictionControls
          district={district}
          setDistrict={setDistrict}
          indicator={indicator}
          setIndicator={setIndicator}
          targetYear={targetYear}
          setTargetYear={setTargetYear}
          onGenerate={handleGenerate}
          isLoading={isLoading}
          insufficientDataError={errorMessage}
        />
      </motion.div>

      {/* Main Prediction Results Area */}
      {prediction && (
        <>
          {/* Prediction Summary KPI Cards & Structured Result */}
          <motion.div variants={item}>
            <PredictionSummaryCards prediction={prediction} />
          </motion.div>

          {/* Actual vs Predicted Chart */}
          <motion.div variants={item}>
            <ActualVsPredictedChart prediction={prediction} />
          </motion.div>

          {/* AI Insight Card (Section 7) */}
          <motion.div variants={item}>
            <AiInsightCard
              insight={prediction.aiInsight}
              disclaimer={prediction.disclaimer}
              districtName={prediction.district}
              targetYear={prediction.predictionYear}
            />
          </motion.div>

          {/* Model Validation Card (MAE, RMSE, R²) (Section 4) */}
          <motion.div variants={item}>
            <ModelValidationCard
              metrics={prediction.metrics}
              modelName={prediction.modelUsed}
              districtName={prediction.district}
            />
          </motion.div>

          {/* Dedicated Gujarat 2047 Projection Section (Section 10) */}
          <motion.div variants={item}>
            <ViksitBharat2047Section prediction={prediction} />
          </motion.div>

          {/* District Comparison Section (Section 9) */}
          <motion.div variants={item}>
            <DistrictComparisonSection />
          </motion.div>
        </>
      )}

      {/* Empty / Error Fallback State */}
      {!prediction && !isLoading && errorMessage && (
        <motion.div variants={item} className="p-8 rounded-2xl glass-panel border border-destructive/20 text-center space-y-3">
          <div className="p-3 bg-destructive/10 text-destructive rounded-full w-fit mx-auto">
            <AlertCircle className="h-6 w-6" />
          </div>
          <h3 className="font-bold text-lg">Unable to Complete Model Run</h3>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            {errorMessage}
          </p>
          <Button
            onClick={() => {
              setIndicator("population")
              setDistrict("Surat")
            }}
            variant="outline"
            size="sm"
            className="rounded-xl mt-2"
          >
            Reset to Population (Surat)
          </Button>
        </motion.div>
      )}
    </motion.div>
  )
}

export default function AiPredictionsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-64 w-full items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        </div>
      }
    >
      <AiPredictionsContent />
    </Suspense>
  )
}

