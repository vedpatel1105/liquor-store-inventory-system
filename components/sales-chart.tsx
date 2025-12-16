"use client"

import { useEffect, useState, useRef } from "react"
import { Area, AreaChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, RefreshCw, ZoomIn, Filter } from "lucide-react"
import { motion } from "framer-motion"
import { useToast } from "@/components/ui/use-toast"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export function SalesChart() {
  const [mounted, setMounted] = useState(false)
  const [animationActive, setAnimationActive] = useState(false)
  const [loading, setLoading] = useState(true)
  const chartRef = useRef(null)
  const { toast } = useToast()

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
      Sales: 4000,
      Revenue: 24000,
    },
    {
      name: "Feb",
      Sales: 3000,
      Revenue: 18000,
    },
    {
      name: "Mar",
      Sales: 5000,
      Revenue: 30000,
    },
    {
      name: "Apr",
      Sales: 4500,
      Revenue: 27000,
    },
    {
      name: "May",
      Sales: 6000,
      Revenue: 36000,
    },
    {
      name: "Jun",
      Sales: 5500,
      Revenue: 33000,
    },
    {
      name: "Jul",
      Sales: 6500,
      Revenue: 39000,
    },
    {
      name: "Aug",
      Sales: 7000,
      Revenue: 42000,
    },
    {
      name: "Sep",
      Sales: 6800,
      Revenue: 40800,
    },
    {
      name: "Oct",
      Sales: 7200,
      Revenue: 43200,
    },
    {
      name: "Nov",
      Sales: 8000,
      Revenue: 48000,
    },
    {
      name: "Dec",
      Sales: 9500,
      Revenue: 57000,
    },
  ]

  const refreshData = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      toast({
        title: "Chart Refreshed",
        description: "Sales chart has been updated with the latest data.",
      })
    }, 1000)
  }

  const downloadChart = () => {
    if (chartRef.current) {
      // In a real app, this would generate and download a chart image
      toast({
        title: "Chart Downloaded",
        description: "Sales chart has been downloaded as an image.",
      })
    }
  }

  if (!mounted) {
    return <div className="h-[350px] w-full bg-muted/20 animate-pulse rounded-md"></div>
  }

  return (
    <Card className="glass-card cut-corner-both hover-lift">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-wine-800 text-xl">Sales Trend</CardTitle>
            <CardDescription className="text-wine-700">Monthly sales and revenue performance</CardDescription>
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
            <Dialog>
              <DialogTrigger asChild>
                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 bg-ivory-50 border-wine-200 text-wine-800 hover:bg-wine-50"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </Button>
                </motion.div>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[800px] glass-card">
                <DialogHeader>
                  <DialogTitle className="text-wine-800">Detailed Sales Trend</DialogTitle>
                  <DialogDescription className="text-wine-700">
                    Monthly sales and revenue performance in detail
                  </DialogDescription>
                </DialogHeader>
                <div className="h-[500px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                      <defs>
                        <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#7B021D" stopOpacity={0.8} />
                          <stop offset="95%" stopColor="#7B021D" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#B02747" stopOpacity={0.8} />
                          <stop offset="95%" stopColor="#B02747" stopOpacity={0} />
                        </linearGradient>
                      </defs>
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
                      <Area type="monotone" dataKey="Sales" stroke="#7B021D" fillOpacity={1} fill="url(#colorSales)" />
                      <Area
                        type="monotone"
                        dataKey="Revenue"
                        stroke="#B02747"
                        fillOpacity={1}
                        fill="url(#colorRevenue)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </DialogContent>
            </Dialog>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 bg-ivory-50 border-wine-200 text-wine-800 hover:bg-wine-50"
              >
                <Filter className="h-4 w-4" />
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
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7B021D" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#7B021D" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#B02747" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#B02747" stopOpacity={0} />
                  </linearGradient>
                </defs>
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
                <Area
                  type="monotone"
                  dataKey="Sales"
                  stroke="#7B021D"
                  fillOpacity={1}
                  fill="url(#colorSales)"
                  animationDuration={animationActive ? 1500 : 0}
                  animationBegin={animationActive ? 0 : 0}
                />
                <Area
                  type="monotone"
                  dataKey="Revenue"
                  stroke="#B02747"
                  fillOpacity={1}
                  fill="url(#colorRevenue)"
                  animationDuration={animationActive ? 1500 : 0}
                  animationBegin={animationActive ? 500 : 0}
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </motion.div>
      </CardContent>
      <CardFooter>
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full">
          <Button className="w-full bg-wine-800 hover:bg-wine-700 text-ivory-100">View Detailed Sales Report</Button>
        </motion.div>
      </CardFooter>
    </Card>
  )
}
