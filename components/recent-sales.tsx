"use client"

import { useState, useEffect, useRef } from "react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ProductPerformance } from "@/components/product-performance"
import { motion } from "framer-motion"
import { useToast } from "@/components/ui/use-toast"
import { ArrowUpRight, ArrowDownRight, Download, Filter, RefreshCw } from "lucide-react"

export function RecentSales() {
  const [mounted, setMounted] = useState(false)
  const [animationIndex, setAnimationIndex] = useState(-1)
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()
  const chartRef = useRef(null)

  useEffect(() => {
    setMounted(true)
    const timer = setTimeout(() => {
      setLoading(false)
      let index = 0
      const interval = setInterval(() => {
        if (index < 5) {
          setAnimationIndex(index)
          index++
        } else {
          clearInterval(interval)
        }
      }, 200)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  const refreshData = () => {
    setLoading(true)
    setAnimationIndex(-1)
    setTimeout(() => {
      setLoading(false)
      let index = 0
      const interval = setInterval(() => {
        if (index < 5) {
          setAnimationIndex(index)
          index++
        } else {
          clearInterval(interval)
        }
      }, 200)
      toast({
        title: "Data Refreshed",
        description: "Top selling products have been updated.",
      })
    }, 1000)
  }

  const downloadData = () => {
    toast({
      title: "Data Downloaded",
      description: "Top selling products data has been downloaded.",
    })
  }

  const salesData = [
    {
      id: 1,
      name: "Johnnie Walker Black Label",
      category: "Whiskey",
      price: 35.99,
      trend: "up",
      percent: 12,
      avatar: "JW",
    },
    {
      id: 2,
      name: "Grey Goose Vodka",
      category: "Vodka",
      price: 29.99,
      trend: "up",
      percent: 8,
      avatar: "GG",
    },
    {
      id: 3,
      name: "Bombay Sapphire Gin",
      category: "Gin",
      price: 27.99,
      trend: "down",
      percent: 3,
      avatar: "BS",
    },
    {
      id: 4,
      name: "Don Julio Tequila",
      category: "Tequila",
      price: 49.99,
      trend: "up",
      percent: 15,
      avatar: "DJ",
    },
    {
      id: 5,
      name: "Heineken Beer 6-Pack",
      category: "Beer",
      price: 9.99,
      trend: "down",
      percent: 2,
      avatar: "HB",
    },
  ]

  if (!mounted) {
    return (
      <div className="space-y-8">
        {Array(5)
          .fill(0)
          .map((_, i) => (
            <div key={i} className="flex items-center">
              <div className="h-9 w-9 rounded-full bg-muted/50 animate-pulse" />
              <div className="ml-4 space-y-1">
                <div className="h-4 w-32 bg-muted/50 animate-pulse rounded" />
                <div className="h-3 w-20 bg-muted/50 animate-pulse rounded" />
              </div>
              <div className="ml-auto h-4 w-16 bg-muted/50 animate-pulse rounded" />
            </div>
          ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <Dialog>
          <DialogTrigger asChild>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="link" className="px-0 text-wine-800 hover:text-wine-700">
                View Detailed Analysis
              </Button>
            </motion.div>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[800px] glass-card">
            <DialogHeader>
              <DialogTitle className="text-wine-800">Product Performance Analysis</DialogTitle>
              <DialogDescription className="text-wine-700">
                Detailed analysis of your top selling products.
              </DialogDescription>
            </DialogHeader>
            <Tabs defaultValue="performance" className="mt-4">
              <TabsList className="grid w-full grid-cols-2 bg-ivory-200 text-wine-800">
                <TabsTrigger
                  value="performance"
                  className="data-[state=active]:bg-wine-800 data-[state=active]:text-ivory-100"
                >
                  Performance
                </TabsTrigger>
                <TabsTrigger
                  value="trends"
                  className="data-[state=active]:bg-wine-800 data-[state=active]:text-ivory-100"
                >
                  Trends
                </TabsTrigger>
              </TabsList>
              <TabsContent value="performance" className="mt-4">
                <ProductPerformance detailed={true} />
              </TabsContent>
              <TabsContent value="trends" className="mt-4">
                <ProductPerformance detailed={false} />
              </TabsContent>
            </Tabs>
          </DialogContent>
        </Dialog>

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
              onClick={downloadData}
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
              <Filter className="h-4 w-4" />
            </Button>
          </motion.div>
        </div>
      </div>

      {loading ? (
        <div className="space-y-8">
          {Array(5)
            .fill(0)
            .map((_, i) => (
              <div key={i} className="flex items-center">
                <div className="h-9 w-9 rounded-full bg-muted/50 animate-pulse" />
                <div className="ml-4 space-y-1">
                  <div className="h-4 w-32 bg-muted/50 animate-pulse rounded" />
                  <div className="h-3 w-20 bg-muted/50 animate-pulse rounded" />
                </div>
                <div className="ml-auto h-4 w-16 bg-muted/50 animate-pulse rounded" />
              </div>
            ))}
        </div>
      ) : (
        <div className="space-y-6">
          {salesData.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: animationIndex >= index ? 1 : 0, x: animationIndex >= index ? 0 : 20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-center justify-between p-3 rounded-lg border border-wine-100 bg-ivory-50 hover:bg-ivory-100 transition-all cursor-pointer hover-lift"
            >
              <div className="flex items-center">
                <Avatar className="h-10 w-10 border border-wine-200">
                  <AvatarFallback className="bg-wine-100 text-wine-800 font-semibold">{item.avatar}</AvatarFallback>
                </Avatar>
                <div className="ml-4 space-y-1">
                  <p className="text-sm font-medium leading-none text-wine-800">{item.name}</p>
                  <p className="text-sm text-wine-600">{item.category}</p>
                </div>
              </div>
              <div className="ml-auto font-medium flex items-center gap-2">
                {item.trend === "up" ? (
                  <div className="flex items-center text-green-600">
                    <ArrowUpRight className="h-4 w-4 mr-1" />
                    {item.percent}%
                  </div>
                ) : (
                  <div className="flex items-center text-red-500">
                    <ArrowDownRight className="h-4 w-4 mr-1" />
                    {item.percent}%
                  </div>
                )}
                <Badge
                  variant={item.trend === "up" ? "default" : "secondary"}
                  className={item.trend === "up" ? "bg-wine-800 text-ivory-100" : "bg-ivory-200 text-wine-800"}
                >
                  ${item.price}
                </Badge>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
