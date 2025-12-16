"use client"

import { useEffect, useState, useRef } from "react"
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, RefreshCw, ZoomIn } from "lucide-react"
import { motion } from "framer-motion"

export function Overview() {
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
    {
      name: "Jan",
      Whiskey: 4000,
      Vodka: 2400,
      Beer: 2400,
      Wine: 1800,
      Tequila: 1200,
      Gin: 800,
    },
    {
      name: "Feb",
      Whiskey: 3000,
      Vodka: 1398,
      Beer: 2210,
      Wine: 1500,
      Tequila: 900,
      Gin: 700,
    },
    {
      name: "Mar",
      Whiskey: 2000,
      Vodka: 9800,
      Beer: 2290,
      Wine: 1700,
      Tequila: 1100,
      Gin: 900,
    },
    {
      name: "Apr",
      Whiskey: 2780,
      Vodka: 3908,
      Beer: 2000,
      Wine: 1600,
      Tequila: 1000,
      Gin: 800,
    },
    {
      name: "May",
      Whiskey: 1890,
      Vodka: 4800,
      Beer: 2181,
      Wine: 1900,
      Tequila: 1300,
      Gin: 1000,
    },
    {
      name: "Jun",
      Whiskey: 2390,
      Vodka: 3800,
      Beer: 2500,
      Wine: 2100,
      Tequila: 1400,
      Gin: 1100,
    },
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
    return <div className="h-[350px] w-full bg-muted/20 animate-pulse rounded-md"></div>
  }

  return (
    <Card className="glass-card cut-corner-reverse hover-lift">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-wine-800 text-xl">Sales Overview</CardTitle>
            <CardDescription className="text-wine-700">Monthly sales by product category</CardDescription>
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
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="chart-container"
          ref={chartRef}
        >
          {loading ? (
            <div className="h-full w-full flex items-center justify-center">
              <div className="shimmer-effect h-full w-full rounded-md"></div>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(123, 2, 29, 0.1)" />
                <XAxis dataKey="name" />
                <YAxis />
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
                <Bar
                  dataKey="Whiskey"
                  fill="#7B021D"
                  animationDuration={animationActive ? 1500 : 0}
                  animationBegin={animationActive ? 0 : 0}
                  className="hover-bright"
                />
                <Bar
                  dataKey="Vodka"
                  fill="#B02747"
                  animationDuration={animationActive ? 1500 : 0}
                  animationBegin={animationActive ? 300 : 0}
                  className="hover-bright"
                />
                <Bar
                  dataKey="Beer"
                  fill="#D83159"
                  animationDuration={animationActive ? 1500 : 0}
                  animationBegin={animationActive ? 600 : 0}
                  className="hover-bright"
                />
                <Bar
                  dataKey="Wine"
                  fill="#E05777"
                  animationDuration={animationActive ? 1500 : 0}
                  animationBegin={animationActive ? 900 : 0}
                  className="hover-bright"
                />
                <Bar
                  dataKey="Tequila"
                  fill="#E87D95"
                  animationDuration={animationActive ? 1500 : 0}
                  animationBegin={animationActive ? 1200 : 0}
                  className="hover-bright"
                />
                <Bar
                  dataKey="Gin"
                  fill="#F0A3B3"
                  animationDuration={animationActive ? 1500 : 0}
                  animationBegin={animationActive ? 1500 : 0}
                  className="hover-bright"
                />
              </BarChart>
            </ResponsiveContainer>
          )}
        </motion.div>
      </CardContent>
    </Card>
  )
}
