"use client"

import { useTheme } from "next-themes"
import {
  Bar,
  BarChart as RechartsBarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
  Cell
} from "recharts"

interface BarChartProps {
  data: any[]
  xKey: string
  yKey: string
  color?: string
}

export function BarChart({ data, xKey, yKey, color = "var(--primary)" }: BarChartProps) {
  const { theme } = useTheme()
  const isDark = theme === "dark"

  return (
    <ResponsiveContainer width="100%" height={350}>
      <RechartsBarChart data={data} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id={`color-${yKey}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.9} />
            <stop offset="95%" stopColor={color} stopOpacity={0.3} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.05)"} />
        <XAxis
          dataKey={xKey}
          stroke={isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.5)"}
          fontSize={12}
          tickLine={false}
          axisLine={false}
          dy={10}
        />
        <YAxis
          stroke={isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.5)"}
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `${value}`}
        />
        <Tooltip 
          cursor={{ fill: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)' }}
          contentStyle={{ 
            borderRadius: '12px', 
            border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'}`, 
            boxShadow: '0 10px 40px -10px rgba(0,0,0,0.2)',
            backgroundColor: isDark ? 'rgba(10,10,10,0.8)' : 'rgba(255,255,255,0.8)',
            backdropFilter: 'blur(12px)',
            color: isDark ? '#fff' : '#000',
            fontWeight: 500
          }}
          itemStyle={{ color: color, fontWeight: 'bold' }}
        />
        <Bar dataKey={yKey} radius={[6, 6, 0, 0]}>
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={`url(#color-${yKey})`} />
          ))}
        </Bar>
      </RechartsBarChart>
    </ResponsiveContainer>
  )
}
