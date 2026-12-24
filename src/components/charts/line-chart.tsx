"use client"

import { useTheme } from "next-themes"
import {
  Line,
  LineChart as RechartsLineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend
} from "recharts"

interface LineChartProps {
  data: any[]
  xKey: string
  lines: { key: string; color: string; name: string }[]
}

export function LineChart({ data, xKey, lines }: LineChartProps) {
  const { theme } = useTheme()
  const isDark = theme === "dark"

  return (
    <ResponsiveContainer width="100%" height={350}>
      <RechartsLineChart data={data} margin={{ top: 20, right: 20, left: -20, bottom: 0 }}>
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
          contentStyle={{ 
            borderRadius: '12px', 
            border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'}`, 
            boxShadow: '0 10px 40px -10px rgba(0,0,0,0.2)',
            backgroundColor: isDark ? 'rgba(10,10,10,0.8)' : 'rgba(255,255,255,0.8)',
            backdropFilter: 'blur(12px)',
            color: isDark ? '#fff' : '#000',
            fontWeight: 500
          }}
        />
        <Legend wrapperStyle={{ paddingTop: '20px' }} />
        {lines.map((line, i) => (
          <Line
            key={i}
            type="monotone"
            dataKey={line.key}
            stroke={line.color}
            strokeWidth={3}
            name={line.name}
            activeDot={{ r: 6, strokeWidth: 0, fill: line.color }}
            dot={{ r: 4, strokeWidth: 2, fill: isDark ? '#1a1a1a' : '#fff' }}
          />
        ))}
      </RechartsLineChart>
    </ResponsiveContainer>
  )
}
