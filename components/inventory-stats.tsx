"use client"

import { useEffect, useState } from "react"
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "@/components/ui/chart"

export function InventoryStats() {
  const [mounted, setMounted] = useState(false)
  const [animationActive, setAnimationActive] = useState(false)

  useEffect(() => {
    setMounted(true)
    const timer = setTimeout(() => setAnimationActive(true), 100)
    return () => clearTimeout(timer)
  }, [])

  const data = [
    {
      name: "Jan",
      "Inventory Value": 120000,
      "Stock Level": 85,
    },
    {
      name: "Feb",
      "Inventory Value": 132000,
      "Stock Level": 90,
    },
    {
      name: "Mar",
      "Inventory Value": 125000,
      "Stock Level": 82,
    },
    {
      name: "Apr",
      "Inventory Value": 118000,
      "Stock Level": 75,
    },
    {
      name: "May",
      "Inventory Value": 128000,
      "Stock Level": 80,
    },
  ]

  if (!mounted) {
    return <div className="h-[350px] w-full bg-muted/20 animate-pulse rounded-md"></div>
  }

  return (
    <div className="chart-container glass-effect">
      <ResponsiveContainer width="100%" height={350}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorLevel" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#82ca9d" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#82ca9d" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
          <XAxis dataKey="name" />
          <YAxis yAxisId="left" />
          <YAxis yAxisId="right" orientation="right" />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(255, 255, 255, 0.8)",
              borderRadius: "8px",
              border: "1px solid rgba(255, 255, 255, 0.18)",
              boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.37)",
            }}
          />
          <Legend />
          <Area
            yAxisId="left"
            type="monotone"
            dataKey="Inventory Value"
            stroke="#8884d8"
            fillOpacity={1}
            fill="url(#colorValue)"
            animationDuration={animationActive ? 1500 : 0}
            animationBegin={animationActive ? 0 : 0}
          />
          <Area
            yAxisId="right"
            type="monotone"
            dataKey="Stock Level"
            stroke="#82ca9d"
            fillOpacity={1}
            fill="url(#colorLevel)"
            animationDuration={animationActive ? 1500 : 0}
            animationBegin={animationActive ? 500 : 0}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
