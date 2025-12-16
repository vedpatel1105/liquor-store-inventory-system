"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Overview } from "@/components/overview"
import { RecentSales } from "@/components/recent-sales"
import { CalendarDateRangePicker } from "@/components/date-range-picker"
import {
  BarChart3,
  Boxes,
  CircleDollarSign,
  Package,
  ShoppingCart,
  TrendingDown,
  TrendingUp,
  Users,
  ArrowRight,
  RefreshCw,
  Download,
  Filter,
  AlertTriangle,
  Calendar,
  Clock,
  Truck,
  Percent,
  CreditCard,
} from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CategoryDistribution } from "@/components/category-distribution"
import { SalesChart } from "@/components/sales-chart"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/components/ui/use-toast"
import { Skeleton } from "@/components/ui/skeleton"

export default function DashboardPage() {
  const [selectedDateRange, setSelectedDateRange] = useState("May 1, 2023 - May 31, 2023")
  const [loading, setLoading] = useState(true)
  const [progress, setProgress] = useState(0)
  const { toast } = useToast()

  useEffect(() => {
    // Simulate loading data
    const timer = setTimeout(() => {
      setLoading(false)
    }, 1500)

    // Simulate progress increase
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 5
      })
    }, 100)

    return () => {
      clearTimeout(timer)
      clearInterval(interval)
    }
  }, [])

  const handleCreateOrder = (e) => {
    e.preventDefault()
    toast({
      title: "Purchase Order Created",
      description: "Your purchase order has been created successfully.",
    })
  }

  const handleAddProduct = (e) => {
    e.preventDefault()
    toast({
      title: "Product Added",
      description: "New product has been added to inventory.",
    })
  }

  const handleManageSuppliers = (e) => {
    e.preventDefault()
    toast({
      title: "Supplier Added",
      description: "New supplier has been added successfully.",
    })
  }

  const handleGenerateReport = (e) => {
    e.preventDefault()
    toast({
      title: "Report Generated",
      description: "Your sales report has been generated and is ready to download.",
    })
  }

  // Animation variants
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
        stiffness: 300,
        damping: 24,
      },
    },
  }

  const fadeIn = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.5 } },
  }

  return (
    <div className="space-y-6 p-4 md:p-6">
      {loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-2xl font-bold text-primary mb-4"
          >
            Loading Dashboard
          </motion.div>
          <div className="w-64 h-2 bg-muted rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-primary"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <div className="mt-2 text-muted-foreground">{progress}%</div>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <div className="flex flex-col sm:flex-row items-center gap-2">
          <CalendarDateRangePicker value={selectedDateRange} onChange={setSelectedDateRange} />
          <Dialog>
            <DialogTrigger asChild>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button>
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Create Order
                </Button>
              </motion.div>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[525px]">
              <DialogHeader>
                <DialogTitle>Create Purchase Order</DialogTitle>
                <DialogDescription>Create a new purchase order for your inventory.</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleCreateOrder}>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="supplier" className="text-right">
                      Supplier
                    </Label>
                    <Select defaultValue="premium">
                      <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select supplier" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="premium">Premium Spirits Inc.</SelectItem>
                        <SelectItem value="luxury">Luxury Beverages Ltd.</SelectItem>
                        <SelectItem value="global">Global Beers Ltd.</SelectItem>
                        <SelectItem value="fine">Fine Wines Distributors</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="delivery-date" className="text-right">
                      Delivery Date
                    </Label>
                    <Input
                      id="delivery-date"
                      type="date"
                      className="col-span-3"
                      defaultValue={new Date().toISOString().split("T")[0]}
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="notes" className="text-right">
                      Notes
                    </Label>
                    <Textarea id="notes" placeholder="Order notes..." className="col-span-3" />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit">Create Order</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
      >
        {loading ? (
          Array(4)
            .fill(0)
            .map((_, i) => (
              <Card key={i}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <Skeleton className="h-5 w-24" />
                  <Skeleton className="h-4 w-4 rounded-full" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-8 w-28 mb-1" />
                  <Skeleton className="h-4 w-36" />
                </CardContent>
              </Card>
            ))
        ) : (
          <>
            <motion.div variants={itemVariants} whileHover={{ y: -5 }} transition={{ duration: 0.2 }}>
              <Card className="overflow-hidden border-primary/10 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 bg-primary/5">
                  <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                  <CircleDollarSign className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent className="pt-4">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="text-2xl font-bold"
                  >
                    $45,231.89
                  </motion.div>
                  <div className="flex items-center pt-1">
                    <TrendingUp className="mr-1 h-4 w-4 text-green-500" />
                    <p className="text-xs text-green-500">+20.1% from last month</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants} whileHover={{ y: -5 }} transition={{ duration: 0.2 }}>
              <Card className="overflow-hidden border-primary/10 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 bg-primary/5">
                  <CardTitle className="text-sm font-medium">Inventory Value</CardTitle>
                  <Boxes className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent className="pt-4">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                    className="text-2xl font-bold"
                  >
                    $128,430
                  </motion.div>
                  <div className="flex items-center pt-1">
                    <TrendingUp className="mr-1 h-4 w-4 text-green-500" />
                    <p className="text-xs text-green-500">+4.3% from last month</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants} whileHover={{ y: -5 }} transition={{ duration: 0.2 }}>
              <Card className="overflow-hidden border-primary/10 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 bg-primary/5">
                  <CardTitle className="text-sm font-medium">Low Stock Items</CardTitle>
                  <TrendingDown className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent className="pt-4">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    className="text-2xl font-bold"
                  >
                    12
                  </motion.div>
                  <div className="flex items-center pt-1">
                    <TrendingUp className="mr-1 h-4 w-4 text-amber-500" />
                    <p className="text-xs text-amber-500">+2 since yesterday</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants} whileHover={{ y: -5 }} transition={{ duration: 0.2 }}>
              <Card className="overflow-hidden border-primary/10 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 bg-primary/5">
                  <CardTitle className="text-sm font-medium">Pending Orders</CardTitle>
                  <ShoppingCart className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent className="pt-4">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                    className="text-2xl font-bold"
                  >
                    8
                  </motion.div>
                  <div className="flex items-center pt-1">
                    <TrendingDown className="mr-1 h-4 w-4 text-green-500" />
                    <p className="text-xs text-green-500">-2 since yesterday</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </>
        )}
      </motion.div>

      {/* Additional KPIs */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid gap-4 md:grid-cols-3 lg:grid-cols-6"
      >
        {Array.from({ length: 6 }).map((_, index) => (
          <motion.div key={index} variants={itemVariants} whileHover={{ y: -5 }} transition={{ duration: 0.2 }}>
            <Card className="overflow-hidden border-primary/10 shadow-md hover:shadow-lg transition-all duration-300">
              <CardHeader className="p-3 bg-primary/5">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xs font-medium">
                    {index === 0 && "Profit Margin"}
                    {index === 1 && "Avg. Order"}
                    {index === 2 && "Customers"}
                    {index === 3 && "Turnover Rate"}
                    {index === 4 && "Expiring Soon"}
                    {index === 5 && "Deliveries"}
                  </CardTitle>
                  {index === 0 && <Percent className="h-3 w-3 text-primary" />}
                  {index === 1 && <CreditCard className="h-3 w-3 text-primary" />}
                  {index === 2 && <Users className="h-3 w-3 text-primary" />}
                  {index === 3 && <RefreshCw className="h-3 w-3 text-primary" />}
                  {index === 4 && <Calendar className="h-3 w-3 text-primary" />}
                  {index === 5 && <Truck className="h-3 w-3 text-primary" />}
                </div>
              </CardHeader>
              <CardContent className="p-3 pt-2">
                <div className="text-xl font-bold">
                  {index === 0 && "24.5%"}
                  {index === 1 && "$78.35"}
                  {index === 2 && "1,245"}
                  {index === 3 && "4.2x"}
                  {index === 4 && "8 items"}
                  {index === 5 && "3 pending"}
                </div>
                <div className="flex items-center">
                  {index < 4 ? (
                    <>
                      <TrendingUp className="mr-1 h-3 w-3 text-green-500" />
                      <p className="text-xs text-green-500">
                        {index === 0 && "+1.2%"}
                        {index === 1 && "+3.8%"}
                        {index === 2 && "+5.2%"}
                        {index === 3 && "+0.3x"}
                      </p>
                    </>
                  ) : index === 4 ? (
                    <>
                      <Clock className="mr-1 h-3 w-3 text-amber-500" />
                      <p className="text-xs text-amber-500">30 days</p>
                    </>
                  ) : (
                    <>
                      <Calendar className="mr-1 h-3 w-3 text-muted-foreground" />
                      <p className="text-xs text-muted-foreground">This week</p>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="actions">Quick Actions</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            {loading ? (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <div className="col-span-4">
                  <Skeleton className="h-[400px] w-full rounded-lg" />
                </div>
                <div className="col-span-3">
                  <Skeleton className="h-[400px] w-full rounded-lg" />
                </div>
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  className="col-span-4"
                >
                  <Card className="overflow-hidden border-primary/10 shadow-lg">
                    <CardHeader className="bg-primary/5">
                      <CardTitle>Sales Overview</CardTitle>
                      <CardDescription>Monthly sales performance</CardDescription>
                    </CardHeader>
                    <CardContent className="pt-6">
                      <Overview />
                    </CardContent>
                  </Card>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="col-span-3"
                >
                  <Card className="h-full overflow-hidden border-primary/10 shadow-lg">
                    <CardHeader className="bg-primary/5">
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle>Top Selling Products</CardTitle>
                          <CardDescription>Best performing products this month</CardDescription>
                        </div>
                        <div className="flex gap-2">
                          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                            <Button variant="outline" size="icon" className="h-8 w-8">
                              <RefreshCw className="h-4 w-4" />
                            </Button>
                          </motion.div>
                          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                            <Button variant="outline" size="icon" className="h-8 w-8">
                              <Download className="h-4 w-4" />
                            </Button>
                          </motion.div>
                          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                            <Button variant="outline" size="icon" className="h-8 w-8">
                              <Filter className="h-4 w-4" />
                            </Button>
                          </motion.div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-6">
                      <RecentSales />
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            )}

            {/* Alerts and Upcoming Deliveries */}
            <div className="grid gap-4 md:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Card className="overflow-hidden border-primary/10 shadow-lg">
                  <CardHeader className="bg-primary/5">
                    <CardTitle>Inventory Alerts</CardTitle>
                    <CardDescription>Items requiring attention</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4 p-4">
                    <motion.div
                      whileHover={{ scale: 1.02, backgroundColor: "rgba(var(--primary), 0.05)" }}
                      className="flex items-center gap-4 rounded-md border p-4 transition-all duration-200"
                    >
                      <div className="rounded-full bg-amber-100 p-2">
                        <AlertTriangle className="h-5 w-5 text-amber-500" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <p className="text-sm font-medium leading-none">Low Stock Alert</p>
                        <p className="text-sm text-muted-foreground">
                          5 whiskey products are below minimum stock level
                        </p>
                      </div>
                      <Button size="sm" variant="outline">
                        View
                      </Button>
                    </motion.div>

                    <motion.div
                      whileHover={{ scale: 1.02, backgroundColor: "rgba(var(--primary), 0.05)" }}
                      className="flex items-center gap-4 rounded-md border p-4 transition-all duration-200"
                    >
                      <div className="rounded-full bg-red-100 p-2">
                        <Calendar className="h-5 w-5 text-red-500" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <p className="text-sm font-medium leading-none">Expiring Soon</p>
                        <p className="text-sm text-muted-foreground">3 beer products will expire within 30 days</p>
                      </div>
                      <Button size="sm" variant="outline">
                        View
                      </Button>
                    </motion.div>

                    <motion.div
                      whileHover={{ scale: 1.02, backgroundColor: "rgba(var(--primary), 0.05)" }}
                      className="flex items-center gap-4 rounded-md border p-4 transition-all duration-200"
                    >
                      <div className="rounded-full bg-primary/10 p-2">
                        <Clock className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <p className="text-sm font-medium leading-none">High Demand</p>
                        <p className="text-sm text-muted-foreground">4 products are selling faster than expected</p>
                      </div>
                      <Button size="sm" variant="outline">
                        View
                      </Button>
                    </motion.div>
                  </CardContent>
                  <CardFooter className="bg-muted/10 p-4">
                    <Button variant="outline" className="w-full">
                      View All Alerts
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <Card className="overflow-hidden border-primary/10 shadow-lg">
                  <CardHeader className="bg-primary/5">
                    <CardTitle>Upcoming Deliveries</CardTitle>
                    <CardDescription>Expected shipments this week</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4 p-4">
                    <motion.div
                      whileHover={{ scale: 1.02, backgroundColor: "rgba(var(--primary), 0.05)" }}
                      className="flex items-center gap-4 rounded-md border p-4 transition-all duration-200"
                    >
                      <div className="rounded-full bg-green-100 p-2">
                        <Truck className="h-5 w-5 text-green-500" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <p className="text-sm font-medium leading-none">Premium Spirits Inc.</p>
                        <p className="text-sm text-muted-foreground">12 items • Expected: Tomorrow</p>
                      </div>
                      <Button size="sm" variant="outline">
                        Details
                      </Button>
                    </motion.div>

                    <motion.div
                      whileHover={{ scale: 1.02, backgroundColor: "rgba(var(--primary), 0.05)" }}
                      className="flex items-center gap-4 rounded-md border p-4 transition-all duration-200"
                    >
                      <div className="rounded-full bg-blue-100 p-2">
                        <Truck className="h-5 w-5 text-blue-500" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <p className="text-sm font-medium leading-none">Global Beers Ltd.</p>
                        <p className="text-sm text-muted-foreground">24 items • Expected: Wednesday</p>
                      </div>
                      <Button size="sm" variant="outline">
                        Details
                      </Button>
                    </motion.div>

                    <motion.div
                      whileHover={{ scale: 1.02, backgroundColor: "rgba(var(--primary), 0.05)" }}
                      className="flex items-center gap-4 rounded-md border p-4 transition-all duration-200"
                    >
                      <div className="rounded-full bg-purple-100 p-2">
                        <Truck className="h-5 w-5 text-purple-500" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <p className="text-sm font-medium leading-none">Fine Wines Distributors</p>
                        <p className="text-sm text-muted-foreground">8 items • Expected: Friday</p>
                      </div>
                      <Button size="sm" variant="outline">
                        Details
                      </Button>
                    </motion.div>
                  </CardContent>
                  <CardFooter className="bg-muted/10 p-4">
                    <Button variant="outline" className="w-full">
                      View All Deliveries
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-4">
            {loading ? (
              <div className="grid gap-4 md:grid-cols-2">
                <Skeleton className="h-[400px] w-full rounded-lg" />
                <Skeleton className="h-[400px] w-full rounded-lg" />
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  whileHover={{ scale: 1.02 }}
                  className="transition-all duration-300"
                >
                  <Card className="overflow-hidden border-primary/10 shadow-lg">
                    <CardHeader className="bg-primary/5">
                      <CardTitle>Sales Trend</CardTitle>
                      <CardDescription>Monthly sales performance</CardDescription>
                    </CardHeader>
                    <CardContent className="pt-6">
                      <SalesChart />
                    </CardContent>
                  </Card>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  whileHover={{ scale: 1.02 }}
                  className="transition-all duration-300"
                >
                  <Card className="overflow-hidden border-primary/10 shadow-lg">
                    <CardHeader className="bg-primary/5">
                      <CardTitle>Category Distribution</CardTitle>
                      <CardDescription>Sales by product category</CardDescription>
                    </CardHeader>
                    <CardContent className="pt-6">
                      <CategoryDistribution />
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            )}

            {/* Additional Analytics */}
            <div className="grid gap-4 md:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                whileHover={{ scale: 1.02 }}
                className="transition-all duration-300"
              >
                <Card className="overflow-hidden border-primary/10 shadow-lg">
                  <CardHeader className="bg-primary/5">
                    <CardTitle>Sales Forecasting</CardTitle>
                    <CardDescription>Projected sales for next 30 days</CardDescription>
                  </CardHeader>
                  <CardContent className="h-[300px] flex items-center justify-center">
                    <div className="text-center">
                      <motion.div
                        animate={{
                          scale: [1, 1.05, 1],
                          rotate: [0, 2, 0, -2, 0],
                        }}
                        transition={{
                          duration: 5,
                          repeat: Number.POSITIVE_INFINITY,
                          repeatType: "reverse",
                        }}
                      >
                        <BarChart3 className="h-16 w-16 text-primary/40 mx-auto mb-4" />
                      </motion.div>
                      <p className="text-muted-foreground">Sales Forecasting Chart</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                whileHover={{ scale: 1.02 }}
                className="transition-all duration-300"
              >
                <Card className="overflow-hidden border-primary/10 shadow-lg">
                  <CardHeader className="bg-primary/5">
                    <CardTitle>Customer Demographics</CardTitle>
                    <CardDescription>Customer age and preference analysis</CardDescription>
                  </CardHeader>
                  <CardContent className="h-[300px] flex items-center justify-center">
                    <div className="text-center">
                      <motion.div
                        animate={{
                          scale: [1, 1.05, 1],
                          rotate: [0, -2, 0, 2, 0],
                        }}
                        transition={{
                          duration: 5,
                          repeat: Number.POSITIVE_INFINITY,
                          repeatType: "reverse",
                        }}
                      >
                        <Users className="h-16 w-16 text-primary/40 mx-auto mb-4" />
                      </motion.div>
                      <p className="text-muted-foreground">Customer Demographics Chart</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </TabsContent>

          <TabsContent value="actions" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                whileHover={{ scale: 1.02 }}
                className="transition-all duration-300"
              >
                <Card className="overflow-hidden border-primary/10 shadow-lg">
                  <CardHeader className="bg-primary/5">
                    <CardTitle>Quick Actions</CardTitle>
                    <CardDescription>Common tasks and operations</CardDescription>
                  </CardHeader>
                  <CardContent className="grid gap-3 p-4">
                    <Dialog>
                      <DialogTrigger asChild>
                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                          <Button className="w-full justify-start" variant="outline">
                            <Package className="mr-2 h-4 w-4" />
                            Add New Product
                          </Button>
                        </motion.div>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Add New Product</DialogTitle>
                          <DialogDescription>Add a new product to your inventory.</DialogDescription>
                        </DialogHeader>
                        <form onSubmit={handleAddProduct}>
                          <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                              <Label htmlFor="product-name" className="text-right">
                                Name
                              </Label>
                              <Input id="product-name" placeholder="Product name" className="col-span-3" />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                              <Label htmlFor="category" className="text-right">
                                Category
                              </Label>
                              <Select>
                                <SelectTrigger className="col-span-3">
                                  <SelectValue placeholder="Select category" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="whiskey">Whiskey</SelectItem>
                                  <SelectItem value="vodka">Vodka</SelectItem>
                                  <SelectItem value="gin">Gin</SelectItem>
                                  <SelectItem value="tequila">Tequila</SelectItem>
                                  <SelectItem value="beer">Beer</SelectItem>
                                  <SelectItem value="wine">Wine</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                              <Label htmlFor="price" className="text-right">
                                Price
                              </Label>
                              <Input id="price" type="number" placeholder="0.00" className="col-span-3" />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                              <Label htmlFor="stock" className="text-right">
                                Initial Stock
                              </Label>
                              <Input id="stock" type="number" placeholder="0" className="col-span-3" />
                            </div>
                          </div>
                          <DialogFooter>
                            <Button type="submit">Add Product</Button>
                          </DialogFooter>
                        </form>
                      </DialogContent>
                    </Dialog>

                    <Dialog>
                      <DialogTrigger asChild>
                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                          <Button className="w-full justify-start" variant="outline">
                            <Users className="mr-2 h-4 w-4" />
                            Manage Suppliers
                          </Button>
                        </motion.div>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Manage Suppliers</DialogTitle>
                          <DialogDescription>View and manage your suppliers.</DialogDescription>
                        </DialogHeader>
                        <form onSubmit={handleManageSuppliers}>
                          <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                              <Label htmlFor="supplier-name" className="text-right">
                                Name
                              </Label>
                              <Input id="supplier-name" placeholder="Supplier name" className="col-span-3" />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                              <Label htmlFor="contact" className="text-right">
                                Contact
                              </Label>
                              <Input id="contact" placeholder="Contact person" className="col-span-3" />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                              <Label htmlFor="email" className="text-right">
                                Email
                              </Label>
                              <Input id="email" type="email" placeholder="Email address" className="col-span-3" />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                              <Label htmlFor="phone" className="text-right">
                                Phone
                              </Label>
                              <Input id="phone" placeholder="Phone number" className="col-span-3" />
                            </div>
                          </div>
                          <DialogFooter>
                            <Button type="submit">Save Supplier</Button>
                          </DialogFooter>
                        </form>
                      </DialogContent>
                    </Dialog>

                    <Dialog>
                      <DialogTrigger asChild>
                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                          <Button className="w-full justify-start" variant="outline">
                            <ShoppingCart className="mr-2 h-4 w-4" />
                            Create Purchase Order
                          </Button>
                        </motion.div>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[525px]">
                        <DialogHeader>
                          <DialogTitle>Create Purchase Order</DialogTitle>
                          <DialogDescription>Create a new purchase order for your inventory.</DialogDescription>
                        </DialogHeader>
                        <form onSubmit={handleCreateOrder}>
                          <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                              <Label htmlFor="supplier" className="text-right">
                                Supplier
                              </Label>
                              <Select defaultValue="premium">
                                <SelectTrigger className="col-span-3">
                                  <SelectValue placeholder="Select supplier" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="premium">Premium Spirits Inc.</SelectItem>
                                  <SelectItem value="luxury">Luxury Beverages Ltd.</SelectItem>
                                  <SelectItem value="global">Global Beers Ltd.</SelectItem>
                                  <SelectItem value="fine">Fine Wines Distributors</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                              <Label htmlFor="delivery-date" className="text-right">
                                Delivery Date
                              </Label>
                              <Input
                                id="delivery-date"
                                type="date"
                                className="col-span-3"
                                defaultValue={new Date().toISOString().split("T")[0]}
                              />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                              <Label htmlFor="notes" className="text-right">
                                Notes
                              </Label>
                              <Textarea id="notes" placeholder="Order notes..." className="col-span-3" />
                            </div>
                          </div>
                          <DialogFooter>
                            <Button type="submit">Create Order</Button>
                          </DialogFooter>
                        </form>
                      </DialogContent>
                    </Dialog>

                    <Dialog>
                      <DialogTrigger asChild>
                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                          <Button className="w-full justify-start" variant="outline">
                            <BarChart3 className="mr-2 h-4 w-4" />
                            View Sales Reports
                          </Button>
                        </motion.div>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[525px]">
                        <DialogHeader>
                          <DialogTitle>Sales Reports</DialogTitle>
                          <DialogDescription>Generate and view sales reports.</DialogDescription>
                        </DialogHeader>
                        <form onSubmit={handleGenerateReport}>
                          <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                              <Label htmlFor="report-type" className="text-right">
                                Report Type
                              </Label>
                              <Select defaultValue="sales">
                                <SelectTrigger className="col-span-3">
                                  <SelectValue placeholder="Select report type" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="sales">Sales Summary</SelectItem>
                                  <SelectItem value="product">Product Performance</SelectItem>
                                  <SelectItem value="category">Category Analysis</SelectItem>
                                  <SelectItem value="inventory">Inventory Turnover</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                              <Label htmlFor="date-range" className="text-right">
                                Date Range
                              </Label>
                              <Select defaultValue="month">
                                <SelectTrigger className="col-span-3">
                                  <SelectValue placeholder="Select date range" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="today">Today</SelectItem>
                                  <SelectItem value="week">This Week</SelectItem>
                                  <SelectItem value="month">This Month</SelectItem>
                                  <SelectItem value="quarter">This Quarter</SelectItem>
                                  <SelectItem value="year">This Year</SelectItem>
                                  <SelectItem value="custom">Custom Range</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                          <DialogFooter>
                            <Button type="submit">Generate Report</Button>
                          </DialogFooter>
                        </form>
                      </DialogContent>
                    </Dialog>

                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button className="w-full justify-start" variant="outline" asChild>
                        <Link href="/pos">
                          <CreditCard className="mr-2 h-4 w-4" />
                          Open Point of Sale
                        </Link>
                      </Button>
                    </motion.div>
                  </CardContent>
                  <CardFooter className="bg-muted/10 p-4">
                    <Button variant="outline" className="w-full justify-between">
                      View All Actions
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                whileHover={{ scale: 1.02 }}
                className="transition-all duration-300"
              >
                <Card className="overflow-hidden border-primary/10 shadow-lg">
                  <CardHeader className="bg-primary/5">
                    <CardTitle>Alerts</CardTitle>
                    <CardDescription>Important notifications requiring attention</CardDescription>
                  </CardHeader>
                  <CardContent className="p-4">
                    <div className="space-y-4">
                      <motion.div
                        whileHover={{ scale: 1.02, backgroundColor: "rgba(var(--primary), 0.05)" }}
                        className="flex items-center gap-4 rounded-md border p-4 transition-all duration-200"
                      >
                        <TrendingDown className="h-5 w-5 text-red-500" />
                        <div className="flex-1 space-y-1">
                          <p className="text-sm font-medium leading-none">Low Stock Alert</p>
                          <p className="text-sm text-muted-foreground">
                            5 whiskey products are below minimum stock level
                          </p>
                        </div>
                        <Button size="sm" variant="outline">
                          View
                        </Button>
                      </motion.div>

                      <motion.div
                        whileHover={{ scale: 1.02, backgroundColor: "rgba(var(--primary), 0.05)" }}
                        className="flex items-center gap-4 rounded-md border p-4 transition-all duration-200"
                      >
                        <Package className="h-5 w-5 text-amber-500" />
                        <div className="flex-1 space-y-1">
                          <p className="text-sm font-medium leading-none">Expiring Soon</p>
                          <p className="text-sm text-muted-foreground">3 beer products will expire within 30 days</p>
                        </div>
                        <Button size="sm" variant="outline">
                          View
                        </Button>
                      </motion.div>

                      <motion.div
                        whileHover={{ scale: 1.02, backgroundColor: "rgba(var(--primary), 0.05)" }}
                        className="flex items-center gap-4 rounded-md border p-4 transition-all duration-200"
                      >
                        <TrendingUp className="h-5 w-5 text-green-500" />
                        <div className="flex-1 space-y-1">
                          <p className="text-sm font-medium leading-none">Delivery Arriving</p>
                          <p className="text-sm text-muted-foreground">Wine shipment scheduled for delivery tomorrow</p>
                        </div>
                        <Button size="sm" variant="outline">
                          View
                        </Button>
                      </motion.div>
                    </div>
                  </CardContent>
                  <CardFooter className="bg-muted/10 p-4">
                    <Button variant="outline" className="w-full justify-between">
                      View All Alerts
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            </div>
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  )
}
