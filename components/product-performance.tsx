"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ArrowUpRight, ArrowDownRight, Download, RefreshCw } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"

interface ProductPerformanceProps {
  detailed?: boolean
}

export function ProductPerformance({ detailed = false }: ProductPerformanceProps) {
  const [mounted, setMounted] = useState(false)
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    setMounted(true)
    const timer = setTimeout(() => {
      setLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  const refreshData = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      toast({
        title: "Data Refreshed",
        description: "Product performance data has been updated.",
      })
    }, 1000)
  }

  const downloadData = () => {
    toast({
      title: "Data Downloaded",
      description: "Product performance data has been downloaded.",
    })
  }

  const productData = [
    {
      id: 1,
      name: "Johnnie Walker Black Label",
      category: "Whiskey",
      sales: 1245,
      revenue: 44798.55,
      profit: 13439.57,
      trend: "up",
      percent: 12,
    },
    {
      id: 2,
      name: "Grey Goose Vodka",
      category: "Vodka",
      sales: 987,
      revenue: 29599.13,
      profit: 8879.74,
      trend: "up",
      percent: 8,
    },
    {
      id: 3,
      name: "Bombay Sapphire Gin",
      category: "Gin",
      sales: 876,
      revenue: 24524.24,
      profit: 7357.27,
      trend: "down",
      percent: 3,
    },
    {
      id: 4,
      name: "Don Julio Tequila",
      category: "Tequila",
      sales: 765,
      revenue: 38242.35,
      profit: 11472.71,
      trend: "up",
      percent: 15,
    },
    {
      id: 5,
      name: "Heineken Beer 6-Pack",
      category: "Beer",
      sales: 1543,
      revenue: 15414.57,
      profit: 4624.37,
      trend: "down",
      percent: 2,
    },
  ]

  if (!mounted) {
    return <div className="h-[400px] w-full bg-muted/20 animate-pulse rounded-md"></div>
  }

  return (
    <div className="space-y-4">
      {detailed && (
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-lg font-semibold text-wine-800">Product Performance</h3>
            <p className="text-sm text-wine-700">Detailed analysis of your top selling products</p>
          </div>
          <div className="flex gap-2">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="outline"
                size="sm"
                onClick={refreshData}
                className="bg-ivory-50 border-wine-200 text-wine-800 hover:bg-wine-50"
              >
                <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
                Refresh
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="outline"
                size="sm"
                onClick={downloadData}
                className="bg-ivory-50 border-wine-200 text-wine-800 hover:bg-wine-50"
              >
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </motion.div>
          </div>
        </div>
      )}

      {loading ? (
        <div className="space-y-4">
          {Array(5)
            .fill(0)
            .map((_, i) => (
              <Card key={i} className="w-full glass-card">
                <CardHeader className="p-4">
                  <div className="h-5 w-40 bg-muted/50 animate-pulse rounded" />
                </CardHeader>
                <CardContent className="p-4 pt-0">
                  <div className="flex justify-between">
                    <div className="space-y-2">
                      <div className="h-4 w-20 bg-muted/50 animate-pulse rounded" />
                      <div className="h-4 w-24 bg-muted/50 animate-pulse rounded" />
                    </div>
                    <div className="space-y-2">
                      <div className="h-4 w-16 bg-muted/50 animate-pulse rounded" />
                      <div className="h-4 w-20 bg-muted/50 animate-pulse rounded" />
                    </div>
                    <div className="space-y-2">
                      <div className="h-4 w-16 bg-muted/50 animate-pulse rounded" />
                      <div className="h-4 w-20 bg-muted/50 animate-pulse rounded" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
        </div>
      ) : (
        <div className="space-y-4">
          {productData.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Card className="w-full glass-card hover-lift cut-corner">
                <CardHeader className="p-4">
                  <CardTitle className="text-lg text-wine-800">{product.name}</CardTitle>
                  <CardDescription className="text-wine-700">{product.category}</CardDescription>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-wine-700">Sales</p>
                      <p className="text-lg font-semibold text-wine-800">{product.sales.toLocaleString()}</p>
                      <div className="flex items-center mt-1">
                        {product.trend === "up" ? (
                          <div className="flex items-center text-green-600 text-sm">
                            <ArrowUpRight className="h-3 w-3 mr-1" />
                            {product.percent}%
                          </div>
                        ) : (
                          <div className="flex items-center text-red-500 text-sm">
                            <ArrowDownRight className="h-3 w-3 mr-1" />
                            {product.percent}%
                          </div>
                        )}
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-wine-700">Revenue</p>
                      <p className="text-lg font-semibold text-wine-800">
                        $
                        {product.revenue.toLocaleString(undefined, {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-wine-700">Profit</p>
                      <p className="text-lg font-semibold text-wine-800">
                        $
                        {product.profit.toLocaleString(undefined, {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
