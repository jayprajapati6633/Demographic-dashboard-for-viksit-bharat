"use client"

import React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bot, Info, ShieldAlert } from "lucide-react"

interface AiInsightCardProps {
  insight: string
  disclaimer: string
  districtName: string
  targetYear: number
}

export function AiInsightCard({
  insight,
  disclaimer,
  districtName,
  targetYear
}: AiInsightCardProps) {
  return (
    <Card className="glass-panel shadow-sm border border-primary/20 bg-gradient-to-br from-primary/5 via-background to-muted/20">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-primary/10 text-primary">
              <Bot className="h-4 w-4" />
            </div>
            <div>
              <CardTitle className="text-base font-bold flex items-center gap-2">
                <span>AI Demographic Insight</span>
                <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-primary/15 text-primary">
                  Synthesized Analysis
                </span>
              </CardTitle>
            </div>
          </div>
          <span className="text-xs text-muted-foreground hidden sm:block">
            Target Horizon: <strong>{targetYear}</strong>
          </span>
        </div>
      </CardHeader>

      <CardContent className="space-y-3.5 pt-2">
        <p className="text-sm leading-relaxed text-foreground/90 font-normal">
          {insight}
        </p>

        <div className="flex items-start gap-2.5 p-3 rounded-xl bg-muted/40 border border-border/40 text-xs text-muted-foreground">
          <ShieldAlert className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <span className="font-semibold text-foreground">Academic Disclaimer:</span>
            <p className="leading-normal">{disclaimer}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
