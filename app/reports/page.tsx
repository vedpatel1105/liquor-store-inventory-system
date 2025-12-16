"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RefreshCw, Filter, Download, Printer, BarChart3, TrendingUp, TrendingDown } from "lucide-react"
import { CalendarDateRangePicker } from "@/components/date-range-picker"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/components/ui/use-toast"
import { motion } from "framer-motion"
import { AnimatedCounter } from "@/components/animated-counter"
import { AnimatedBar } from "@/components/animated-bar"
import { AnimatedChart } from "@/components/animated-chart"

export default function ReportsPage() {
  const [selectedDateRange, setSelectedDateRange] = useState("May 1, 2023 - May 31, 2023")
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    // Simulate loading data
    const timer = setTimeout(() => {
      setLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  const handleRefresh = () => {
    setRefreshing(true)
    // Simulate refreshing data
    setTimeout(() => {
      setRefreshing(false)
      toast({
        title: "Reports Refreshed",
        description: "Your reports have been updated with the latest data.",
      })
    }, 1500)
  }

  const handleExport = (format) => {
    toast({
      title: `Exporting as ${format}`,
      description: "Your report is being prepared for download.",
    })
    // Simulate export delay
    setTimeout(() => {
      toast({
        title: "Export Complete",
        description: `Your ${format} report is ready to download.`,
      })
    }, 1500)
  }

  const handlePrint = () => {
    toast({
      title: "Preparing Print",
      description: "Your report is being prepared for printing.",
    })
    // Simulate print delay
    setTimeout(() => {
      toast({
        title: "Print Ready",
        description: "Your report is ready to print.",
      })
    }, 1000)
  }

  // Sample data for charts
  const salesData = [
    { name: "Jan", value: 4000 },
    { name: "Feb", value: 3000 },
    { name: "Mar", value: 5000 },
    { name: "Apr", value: 4500 },
    { name: "May", value: 6000 },
    { name: "Jun", value: 5500 },
  ]

  const categoryData = [
    { name: "Whiskey", value: 35 },
    { name: "Vodka", value: 20 },
    { name: "Beer", value: 15 },
    { name: "Wine", value: 15 },
    { name: "Tequila", value: 10 },
    { name: "Gin", value: 5 },
  ]

  const productData = [
    { name: "Johnnie Walker", sales: 120, revenue: 4318.8, profit: 1295.64 },
    { name: "Grey Goose", sales: 95, revenue: 2849.05, profit: 854.72 },
    { name: "Don Julio", sales: 85, revenue: 4249.15, profit: 1274.75 },
    { name: "Bombay Sapphire", sales: 75, revenue: 2099.25, profit: 629.78 },
    { name: "Veuve Clicquot", sales: 65, revenue: 3899.35, profit: 1169.81 },
    { name: "Heineken", sales: 150, revenue: 1498.5, profit: 449.55 },
    { name: "Jack Daniel's", sales: 110, revenue: 2858.9, profit: 857.67 },
    { name: "Patron Silver", sales: 80, revenue: 3599.2, profit: 1079.76 },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  }

  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex-1 space-y-4 p-8 pt-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <h2 className="text-3xl font-bold tracking-tight text-navy-900">Sales Reports</h2>
          <div className="flex flex-wrap items-center gap-2">
            <CalendarDateRangePicker value={selectedDateRange} onChange={setSelectedDateRange} />
            <Button variant="outline" onClick={handleRefresh} disabled={refreshing}>
              {refreshing ? (
                <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <RefreshCw className="mr-2 h-4 w-4" />
              )}
              Refresh
            </Button>
            <Select defaultValue="export">
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Export" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="export" disabled>
                  Export As...
                </SelectItem>
                <SelectItem value="pdf" onSelect={() => handleExport("PDF")}>
                  PDF
                </SelectItem>
                <SelectItem value="excel" onSelect={() => handleExport("Excel")}>
                  Excel
                </SelectItem>
                <SelectItem value="csv" onSelect={() => handleExport("CSV")}>
                  CSV
                </SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" onClick={handlePrint}>
              <Printer className="mr-2 h-4 w-4" />
              Print
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
        >
          <motion.div variants={itemVariants}>
            <Card className="glass-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-navy-800">Total Revenue</CardTitle>
                <BarChart3 className="h-4 w-4 text-navy-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-navy-900">
                  $<AnimatedCounter from={0} to={45231.89} formatter={(value) => value.toFixed(2)} />
                </div>
                <div className="flex items-center pt-1">
                  <TrendingUp className="mr-1 h-4 w-4 text-green-500" />
                  <p className="text-xs text-green-500">+20.1% from last month</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="glass-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-navy-800">Sales Volume</CardTitle>
                <BarChart3 className="h-4 w-4 text-navy-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-navy-900">
                  <AnimatedCounter from={0} to={1245} />
                </div>
                <div className="flex items-center pt-1">
                  <TrendingUp className="mr-1 h-4 w-4 text-green-500" />
                  <p className="text-xs text-green-500">+12.5% from last month</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="glass-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-navy-800">Average Order Value</CardTitle>
                <BarChart3 className="h-4 w-4 text-navy-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-navy-900">
                  $<AnimatedCounter from={0} to={36.33} formatter={(value) => value.toFixed(2)} />
                </div>
                <div className="flex items-center pt-1">
                  <TrendingUp className="mr-1 h-4 w-4 text-green-500" />
                  <p className="text-xs text-green-500">+2.3% from last month</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="glass-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-navy-800">Profit Margin</CardTitle>
                <BarChart3 className="h-4 w-4 text-navy-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-navy-900">
                  <AnimatedCounter from={0} to={24.5} formatter={(value) => value.toFixed(1)} />%
                </div>
                <div className="flex items-center pt-1">
                  <TrendingUp className="mr-1 h-4 w-4 text-green-500" />
                  <p className="text-xs text-green-500">+1.2% from last month</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4 bg-white">
            <TabsTrigger value="overview" className="data-[state=active]:bg-navy-700 data-[state=active]:text-black">
              Overview
            </TabsTrigger>
            <TabsTrigger value="products" className="data-[state=active]:bg-navy-700 data-[state=active]:text-black">
              Products
            </TabsTrigger>
            <TabsTrigger value="categories" className="data-[state=active]:bg-navy-700 data-[state=active]:text-black">
              Categories
            </TabsTrigger>
            <TabsTrigger value="inventory" className="data-[state=active]:bg-navy-700 data-[state=active]:text-black">
              Inventory
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
              <div className="col-span-4">
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle className="text-navy-900">Sales Overview</CardTitle>
                    <CardDescription>Monthly sales performance</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <AnimatedChart type="area" data={salesData} dataKey="value" height={350} />
                  </CardContent>
                </Card>
              </div>
              <div className="col-span-3">
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle className="text-navy-900">Category Distribution</CardTitle>
                    <CardDescription>Sales by product category</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <AnimatedChart type="pie" data={categoryData} height={350} delay={0.3} />
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-navy-900">Top Performing Products</CardTitle>
                  <CardDescription>Best selling products by revenue</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {productData.slice(0, 5).map((product, index) => (
                    <motion.div
                      key={product.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * index, duration: 0.5 }}
                      className="flex items-center justify-between rounded-md border p-3 bg-white/80"
                    >
                      <div className="space-y-0.5">
                        <p className="text-sm font-medium">{product.name}</p>
                        <AnimatedBar
                          value={product.sales}
                          maxValue={150}
                          color="#4169a8"
                          height={6}
                          delay={0.2 + index * 0.1}
                        />
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">${product.revenue.toLocaleString()}</p>
                        <p className="text-xs text-navy-600">{product.sales} units</p>
                      </div>
                    </motion.div>
                  ))}
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full">
                    View All Products
                  </Button>
                </CardFooter>
              </Card>

              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-navy-900">Sales Trends</CardTitle>
                  <CardDescription>Weekly sales performance</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div className="space-y-1">
                        <p className="text-xs text-navy-600">This Week</p>
                        <p className="text-lg font-bold text-navy-900">
                          <AnimatedCounter from={0} to={1245} delay={0.2} />
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-navy-600">Last Week</p>
                        <p className="text-lg font-bold text-navy-900">
                          <AnimatedCounter from={0} to={1105} delay={0.3} />
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-navy-600">Change</p>
                        <p className="text-lg font-bold text-green-500">
                          +<AnimatedCounter from={0} to={12.7} formatter={(value) => value.toFixed(1)} delay={0.4} />%
                        </p>
                      </div>
                    </div>

                    <AnimatedChart type="bar" data={salesData} dataKey="value" height={250} delay={0.5} />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="products" className="space-y-4">
            <Card className="glass-card">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-navy-900">Product Performance</CardTitle>
                  <CardDescription>Sales and revenue by product</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Input placeholder="Search products..." className="w-[200px]" />
                  <Button variant="outline" size="icon">
                    <Filter className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Product</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead className="text-right">Units Sold</TableHead>
                      <TableHead className="text-right">Revenue</TableHead>
                      <TableHead className="text-right">Profit</TableHead>
                      <TableHead className="text-right">Margin</TableHead>
                      <TableHead>Trend</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {productData.map((product, index) => (
                      <motion.tr
                        key={product.name}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.05 * index, duration: 0.3 }}
                      >
                        <TableCell className="font-medium">{product.name}</TableCell>
                        <TableCell>
                          <Badge variant="outline">
                            {index % 6 === 0
                              ? "Whiskey"
                              : index % 6 === 1
                                ? "Vodka"
                                : index % 6 === 2
                                  ? "Tequila"
                                  : index % 6 === 3
                                    ? "Gin"
                                    : index % 6 === 4
                                      ? "Wine"
                                      : "Beer"}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">{product.sales}</TableCell>
                        <TableCell className="text-right">${product.revenue.toFixed(2)}</TableCell>
                        <TableCell className="text-right">${product.profit.toFixed(2)}</TableCell>
                        <TableCell className="text-right">
                          {((product.profit / product.revenue) * 100).toFixed(1)}%
                        </TableCell>
                        <TableCell>
                          {index % 3 === 0 ? (
                            <TrendingUp className="h-4 w-4 text-green-500" />
                          ) : index % 3 === 1 ? (
                            <TrendingDown className="h-4 w-4 text-red-500" />
                          ) : (
                            <span className="text-navy-600">→</span>
                          )}
                        </TableCell>
                      </motion.tr>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
              <CardFooter className="flex justify-between">
                <div className="text-sm text-navy-600">Showing 8 of 24 products</div>
                <div className="flex gap-1">
                  <Button variant="outline" size="sm">
                    Previous
                  </Button>
                  <Button variant="outline" size="sm" className="bg-navy-700 text-white">
                    1
                  </Button>
                  <Button variant="outline" size="sm">
                    2
                  </Button>
                  <Button variant="outline" size="sm">
                    3
                  </Button>
                  <Button variant="outline" size="sm">
                    Next
                  </Button>
                </div>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="categories" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-navy-900">Category Sales</CardTitle>
                  <CardDescription>Sales distribution by category</CardDescription>
                </CardHeader>
                <CardContent>
                  <AnimatedChart type="pie" data={categoryData} height={300} />
                </CardContent>
              </Card>

              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-navy-900">Category Growth</CardTitle>
                  <CardDescription>Year-over-year growth by category</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="h-3 w-3 rounded-full bg-navy-700 mr-2"></div>
                          <span className="text-sm font-medium">Whiskey</span>
                        </div>
                        <span className="text-sm font-medium text-green-500">+15.2%</span>
                      </div>
                      <AnimatedBar value={15.2} maxValue={30} color="#4169a8" height={8} delay={0.1} />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="h-3 w-3 rounded-full bg-navy-500 mr-2"></div>
                          <span className="text-sm font-medium">Vodka</span>
                        </div>
                        <span className="text-sm font-medium text-green-500">+8.7%</span>
                      </div>
                      <AnimatedBar value={8.7} maxValue={30} color="#6285bc" height={8} delay={0.2} />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="h-3 w-3 rounded-full bg-navy-300 mr-2"></div>
                          <span className="text-sm font-medium">Beer</span>
                        </div>
                        <span className="text-sm font-medium text-red-500">-2.3%</span>
                      </div>
                      <AnimatedBar value={2.3} maxValue={30} color="#8faad3" height={8} delay={0.3} />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="h-3 w-3 rounded-full bg-navy-200 mr-2"></div>
                          <span className="text-sm font-medium">Wine</span>
                        </div>
                        <span className="text-sm font-medium text-green-500">+12.1%</span>
                      </div>
                      <AnimatedBar value={12.1} maxValue={30} color="#bccce5" height={8} delay={0.4} />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="h-3 w-3 rounded-full bg-navy-100 mr-2"></div>
                          <span className="text-sm font-medium">Tequila</span>
                        </div>
                        <span className="text-sm font-medium text-green-500">+23.5%</span>
                      </div>
                      <AnimatedBar value={23.5} maxValue={30} color="#dce3f1" height={8} delay={0.5} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-navy-900">Category Performance</CardTitle>
                <CardDescription>Detailed breakdown by category</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Category</TableHead>
                      <TableHead className="text-right">Sales</TableHead>
                      <TableHead className="text-right">Revenue</TableHead>
                      <TableHead className="text-right">Profit</TableHead>
                      <TableHead className="text-right">Margin</TableHead>
                      <TableHead className="text-right">YoY Growth</TableHead>
                      <TableHead>Trend</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      { name: "Whiskey", sales: 450, revenue: 15750, profit: 4725, growth: 15.2 },
                      { name: "Vodka", sales: 320, revenue: 9600, profit: 2880, growth: 8.7 },
                      { name: "Beer", sales: 780, revenue: 7800, profit: 1950, growth: -2.3 },
                      { name: "Wine", sales: 210, revenue: 12600, profit: 3780, growth: 12.1 },
                      { name: "Tequila", sales: 180, revenue: 9000, profit: 2700, growth: 23.5 },
                      { name: "Gin", sales: 120, revenue: 3600, profit: 1080, growth: 5.8 },
                    ].map((category, index) => (
                      <motion.tr
                        key={category.name}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.05 * index, duration: 0.3 }}
                      >
                        <TableCell className="font-medium">{category.name}</TableCell>
                        <TableCell className="text-right">{category.sales}</TableCell>
                        <TableCell className="text-right">${category.revenue.toLocaleString()}</TableCell>
                        <TableCell className="text-right">${category.profit.toLocaleString()}</TableCell>
                        <TableCell className="text-right">
                          {((category.profit / category.revenue) * 100).toFixed(1)}%
                        </TableCell>
                        <TableCell className="text-right">
                          <span className={category.growth >= 0 ? "text-green-500" : "text-red-500"}>
                            {category.growth >= 0 ? "+" : ""}
                            {category.growth}%
                          </span>
                        </TableCell>
                        <TableCell>
                          {category.growth >= 0 ? (
                            <TrendingUp className="h-4 w-4 text-green-500" />
                          ) : (
                            <TrendingDown className="h-4 w-4 text-red-500" />
                          )}
                        </TableCell>
                      </motion.tr>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="inventory" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card className="glass-card">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Total Inventory Value</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    $<AnimatedCounter from={0} to={128430} formatter={(value) => value.toLocaleString()} />
                  </div>
                  <p className="text-xs text-navy-600">As of {new Date().toLocaleDateString()}</p>
                </CardContent>
              </Card>
              <Card className="glass-card">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Stock Items</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    <AnimatedCounter from={0} to={342} />
                  </div>
                  <p className="text-xs text-navy-600">Across 6 categories</p>
                </CardContent>
              </Card>
              <Card className="glass-card">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Low Stock Items</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-amber-500">
                    <AnimatedCounter from={0} to={12} />
                  </div>
                  <p className="text-xs text-navy-600">Below minimum stock level</p>
                </CardContent>
              </Card>
              <Card className="glass-card">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Expiring Soon</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-red-500">
                    <AnimatedCounter from={0} to={8} />
                  </div>
                  <p className="text-xs text-navy-600">Within next 30 days</p>
                </CardContent>
              </Card>
            </div>

            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-navy-900">Inventory Turnover</CardTitle>
                <CardDescription>Stock movement by category</CardDescription>
              </CardHeader>
              <CardContent>
                <AnimatedChart
                  type="bar"
                  data={[
                    { name: "Whiskey", value: 4.2 },
                    { name: "Vodka", value: 3.8 },
                    { name: "Beer", value: 6.5 },
                    { name: "Wine", value: 2.9 },
                    { name: "Tequila", value: 3.5 },
                    { name: "Gin", value: 2.7 },
                  ]}
                  dataKey="value"
                  height={300}
                />
              </CardContent>
              <CardFooter>
                <p className="text-sm text-navy-600">
                  Inventory turnover ratio measures how many times inventory is sold and replaced in a period. Higher
                  values indicate more efficient inventory management.
                </p>
              </CardFooter>
            </Card>

            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-navy-900">Low Stock Items</CardTitle>
                <CardDescription>Items below minimum stock level</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Product</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead className="text-right">Current Stock</TableHead>
                      <TableHead className="text-right">Min Stock</TableHead>
                      <TableHead className="text-right">Reorder Qty</TableHead>
                      <TableHead>Supplier</TableHead>
                      <TableHead></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      {
                        name: "Johnnie Walker Black Label",
                        category: "Whiskey",
                        stock: 5,
                        min: 10,
                        reorder: 15,
                        supplier: "Premium Spirits Inc.",
                      },
                      {
                        name: "Grey Goose Vodka",
                        category: "Vodka",
                        stock: 3,
                        min: 8,
                        reorder: 10,
                        supplier: "Luxury Beverages Ltd.",
                      },
                      {
                        name: "Don Julio Tequila",
                        category: "Tequila",
                        stock: 4,
                        min: 10,
                        reorder: 12,
                        supplier: "Mexican Imports Co.",
                      },
                      {
                        name: "Bombay Sapphire Gin",
                        category: "Gin",
                        stock: 2,
                        min: 6,
                        reorder: 8,
                        supplier: "Premium Spirits Inc.",
                      },
                    ].map((item, index) => (
                      <motion.tr
                        key={item.name}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.05 * index, duration: 0.3 }}
                      >
                        <TableCell className="font-medium">{item.name}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{item.category}</Badge>
                        </TableCell>
                        <TableCell className="text-right text-red-500 font-medium">{item.stock}</TableCell>
                        <TableCell className="text-right">{item.min}</TableCell>
                        <TableCell className="text-right">{item.reorder}</TableCell>
                        <TableCell>{item.supplier}</TableCell>
                        <TableCell>
                          <Button size="sm">Order</Button>
                        </TableCell>
                      </motion.tr>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">
                  View All Low Stock Items
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
