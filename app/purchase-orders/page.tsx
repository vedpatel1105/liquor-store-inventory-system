"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { MainNav } from "@/components/main-nav"
import { Search } from "@/components/search"
import { UserNav } from "@/components/user-nav"
import { PlusCircle, FileDown, Filter, MoreHorizontal, Eye, FileText, CheckCircle2 } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function PurchaseOrdersPage() {
  const [searchTerm, setSearchTerm] = useState("")

  // Mock purchase orders data
  const purchaseOrders = [
    {
      id: "PO-2023-001",
      supplier: "Premium Spirits Inc.",
      date: "2023-05-10",
      deliveryDate: "2023-05-17",
      total: 2450.75,
      status: "Delivered",
      items: 12,
    },
    {
      id: "PO-2023-002",
      supplier: "Luxury Beverages Ltd.",
      date: "2023-05-12",
      deliveryDate: "2023-05-19",
      total: 1875.5,
      status: "In Transit",
      items: 8,
    },
    {
      id: "PO-2023-003",
      supplier: "Global Beers Ltd.",
      date: "2023-05-15",
      deliveryDate: "2023-05-22",
      total: 945.25,
      status: "Processing",
      items: 6,
    },
    {
      id: "PO-2023-004",
      supplier: "Fine Wines Distributors",
      date: "2023-05-18",
      deliveryDate: "2023-05-25",
      total: 3250.0,
      status: "Draft",
      items: 15,
    },
    {
      id: "PO-2023-005",
      supplier: "Mexican Imports Co.",
      date: "2023-05-05",
      deliveryDate: "2023-05-12",
      total: 1650.75,
      status: "Delivered",
      items: 9,
    },
    {
      id: "PO-2023-006",
      supplier: "American Spirits Co.",
      date: "2023-05-08",
      deliveryDate: "2023-05-15",
      total: 2150.25,
      status: "Delivered",
      items: 11,
    },
    {
      id: "PO-2023-007",
      supplier: "European Imports LLC",
      date: "2023-05-20",
      deliveryDate: "2023-05-27",
      total: 1950.5,
      status: "Processing",
      items: 7,
    },
  ]

  // Filter purchase orders based on search term
  const filteredPOs = purchaseOrders.filter((po) => {
    return (
      po.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      po.supplier.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })

  // Get status badge variant
  const getStatusVariant = (status) => {
    switch (status) {
      case "Delivered":
        return "default"
      case "In Transit":
        return "outline"
      case "Processing":
        return "secondary"
      case "Draft":
        return "destructive"
      default:
        return "outline"
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
     
      <div className="flex-1 space-y-4 p-8 pt-6">
        <div className="flex items-center justify-between space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">Purchase Orders</h2>
          <div className="flex items-center space-x-2">
            <Button variant="outline">
              <FileDown className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Create Order
            </Button>
          </div>
        </div>

        <Tabs defaultValue="all" className="space-y-4">
          <TabsList>
            <TabsTrigger value="all">All Orders</TabsTrigger>
            <TabsTrigger value="draft">Draft</TabsTrigger>
            <TabsTrigger value="processing">Processing</TabsTrigger>
            <TabsTrigger value="in-transit">In Transit</TabsTrigger>
            <TabsTrigger value="delivered">Delivered</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            <div className="flex items-center space-x-2">
              <Input
                placeholder="Search orders..."
                className="max-w-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle>Total Orders</CardTitle>
                  <CardDescription>All purchase orders</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{purchaseOrders.length}</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle>Pending Delivery</CardTitle>
                  <CardDescription>Orders awaiting delivery</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">
                    {purchaseOrders.filter((po) => po.status === "Processing" || po.status === "In Transit").length}
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle>Total Value</CardTitle>
                  <CardDescription>Value of all orders</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">
                    $
                    {purchaseOrders
                      .reduce((sum, po) => sum + po.total, 0)
                      .toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Supplier</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Delivery Date</TableHead>
                    <TableHead>Items</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredPOs.map((po) => (
                    <TableRow key={po.id}>
                      <TableCell className="font-medium">{po.id}</TableCell>
                      <TableCell>{po.supplier}</TableCell>
                      <TableCell>{po.date}</TableCell>
                      <TableCell>{po.deliveryDate}</TableCell>
                      <TableCell>{po.items}</TableCell>
                      <TableCell>${po.total.toFixed(2)}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusVariant(po.status)}>{po.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                              <span className="sr-only">Actions</span>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem>
                              <Eye className="mr-2 h-4 w-4" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <FileText className="mr-2 h-4 w-4" />
                              Print Order
                            </DropdownMenuItem>
                            {po.status !== "Delivered" && (
                              <DropdownMenuItem>
                                <CheckCircle2 className="mr-2 h-4 w-4" />
                                Mark as Received
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-red-600">Cancel Order</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          <TabsContent value="draft" className="space-y-4">
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Supplier</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Items</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {purchaseOrders
                    .filter((po) => po.status === "Draft")
                    .map((po) => (
                      <TableRow key={po.id}>
                        <TableCell className="font-medium">{po.id}</TableCell>
                        <TableCell>{po.supplier}</TableCell>
                        <TableCell>{po.date}</TableCell>
                        <TableCell>{po.items}</TableCell>
                        <TableCell>${po.total.toFixed(2)}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="outline" size="sm" className="mr-2">
                            Edit
                          </Button>
                          <Button size="sm">Submit</Button>
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          <TabsContent value="processing" className="space-y-4">
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Supplier</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Expected Delivery</TableHead>
                    <TableHead>Items</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {purchaseOrders
                    .filter((po) => po.status === "Processing")
                    .map((po) => (
                      <TableRow key={po.id}>
                        <TableCell className="font-medium">{po.id}</TableCell>
                        <TableCell>{po.supplier}</TableCell>
                        <TableCell>{po.date}</TableCell>
                        <TableCell>{po.deliveryDate}</TableCell>
                        <TableCell>{po.items}</TableCell>
                        <TableCell>${po.total.toFixed(2)}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="outline" size="sm">
                            Track Order
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          <TabsContent value="in-transit" className="space-y-4">
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Supplier</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Expected Delivery</TableHead>
                    <TableHead>Items</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {purchaseOrders
                    .filter((po) => po.status === "In Transit")
                    .map((po) => (
                      <TableRow key={po.id}>
                        <TableCell className="font-medium">{po.id}</TableCell>
                        <TableCell>{po.supplier}</TableCell>
                        <TableCell>{po.date}</TableCell>
                        <TableCell>{po.deliveryDate}</TableCell>
                        <TableCell>{po.items}</TableCell>
                        <TableCell>${po.total.toFixed(2)}</TableCell>
                        <TableCell className="text-right">
                          <Button size="sm">Receive Order</Button>
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          <TabsContent value="delivered" className="space-y-4">
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Supplier</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Delivery Date</TableHead>
                    <TableHead>Items</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {purchaseOrders
                    .filter((po) => po.status === "Delivered")
                    .map((po) => (
                      <TableRow key={po.id}>
                        <TableCell className="font-medium">{po.id}</TableCell>
                        <TableCell>{po.supplier}</TableCell>
                        <TableCell>{po.date}</TableCell>
                        <TableCell>{po.deliveryDate}</TableCell>
                        <TableCell>{po.items}</TableCell>
                        <TableCell>${po.total.toFixed(2)}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="outline" size="sm">
                            View Details
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
