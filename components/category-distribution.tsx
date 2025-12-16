"use client"

import { useEffect, useState, useRef } from "react"
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, RefreshCw, ZoomIn } from "lucide-react"
import { motion } from "framer-motion"

export function CategoryDistribution() {
  const [mounted, setMounted] = useState(false)
  const [animationActive, setAnimationActive] = useState(false)
  const [loading, setLoading] = useState(true)
  const chartRef = useRef(null)

  useEffect(() => {
    setMounted(true)
    const timer = setTimeout(() => {
      setLoading(false)
      setAnimationActive(true)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  const data = [
    { name: "Whiskey", value: 35 },
    { name: "Vodka", value: 20 },
    { name: "Beer", value: 15 },
    { name: "Wine", value: 15 },
    { name: "Tequila", value: 10 },
    { name: "Gin", value: 5 },
  ]

  const COLORS = [
    "#7B021D", // Main Crimson Wine
    "#B02747",
    "#D83159",
    "#E05777",
    "#E87D95",
    "#F0A3B3",
  ]

  const refreshData = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
    }, 1000)
  }

  const downloadChart = () => {
    if (chartRef.current) {
      // In a real app, this would generate and download a chart image
      alert("Chart download functionality would be implemented here")
    }
  }

  if (!mounted) {
    return <div className="h-[300px] w-full bg-muted/20 animate-pulse rounded-md"></div>
  }

  return (
    <Card className="glass-card cut-corner hover-lift">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-wine-800 text-xl">Category Distribution</CardTitle>
            <CardDescription className="text-wine-700">Sales by product category</CardDescription>
          </div>
          <div className="flex gap-2">
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Button
                variant="outline"
                size="icon"
                onClick={refreshData}
                className="h-8 w-8 bg-ivory-50 border-wine-200 text-wine-800 hover:bg-wine-50"
              >
                <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Button
                variant="outline"
                size="icon"
                onClick={downloadChart}
                className="h-8 w-8 bg-ivory-50 border-wine-200 text-wine-800 hover:bg-wine-50"
              >
                <Download className="h-4 w-4" />
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 bg-ivory-50 border-wine-200 text-wine-800 hover:bg-wine-50"
              >
                <ZoomIn className="h-4 w-4" />
              </Button>
            </motion.div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="chart-container"
          ref={chartRef}
        >
          {loading ? (
            <div className="h-full w-full flex items-center justify-center">
              <div className="shimmer-effect h-full w-full rounded-md"></div>
            </div>
          ) : (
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
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} className="hover-scale" />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(245, 245, 218, 0.9)",
                    borderRadius: "8px",
                    border: "1px solid rgba(123, 2, 29, 0.2)",
                    boxShadow: "0 4px 12px rgba(123, 2, 29, 0.1)",
                    color: "#7B021D",
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </motion.div>
      </CardContent>
    </Card>
  )
}
