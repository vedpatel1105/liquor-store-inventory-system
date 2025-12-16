"use client"

import { useEffect, useState } from "react"
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "@/components/ui/chart"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function CategorySales() {
  const [mounted, setMounted] = useState(false)
  const [animationActive, setAnimationActive] = useState(false)

  useEffect(() => {
    setMounted(true)
    const timer = setTimeout(() => setAnimationActive(true), 100)
    return () => clearTimeout(timer)
  }, [])

  const data = [
    { name: "Whiskey", value: 35, revenue: 15750 },
    { name: "Vodka", value: 20, revenue: 9000 },
    { name: "Beer", value: 15, revenue: 6750 },
    { name: "Wine", value: 15, revenue: 6750 },
    { name: "Tequila", value: 10, revenue: 4500 },
    { name: "Gin", value: 5, revenue: 2250 },
  ]

  const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff8042", "#0088fe", "#00C49F"]

  if (!mounted) {
    return (
      <div className="grid gap-4 md:grid-cols-2">
        <div className="h-[300px] w-full bg-muted/20 animate-pulse rounded-md"></div>
        <div className="h-[300px] w-full bg-muted/20 animate-pulse rounded-md"></div>
      </div>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>Sales by Category</CardTitle>
          <CardDescription>Percentage of sales by product category</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="chart-container glass-effect">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  animationDuration={animationActive ? 1500 : 0}
                  animationBegin={animationActive ? 0 : 0}
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(255, 255, 255, 0.8)",
                    borderRadius: "8px",
                    border: "1px solid rgba(255, 255, 255, 0.18)",
                    boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.37)",
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle>Revenue by Category</CardTitle>
          <CardDescription>Revenue distribution by product category</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {data.map((category, index) => (
              <div
                className="flex items-center"
                key={category.name}
                style={{
                  animationDelay: `${index * 100}ms`,
                  animation: animationActive ? "fadeIn 0.5s ease forwards" : "none",
                  opacity: animationActive ? 1 : 0,
                }}
              >
                <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                <div className="space-y-1 flex-1">
                  <p className="text-sm font-medium leading-none">{category.name}</p>
                  <div className="overflow-hidden rounded-full h-2 bg-secondary">
                    <div
                      className="h-full transition-all duration-1000"
                      style={{
                        width: animationActive ? `${category.value}%` : "0%",
                        backgroundColor: COLORS[index % COLORS.length],
                      }}
                    />
                  </div>
                </div>
                <div className="ml-auto text-right">
                  <div className="text-sm font-medium">${category.revenue.toLocaleString()}</div>
                  <div className="text-xs text-muted-foreground">{category.value}%</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
