"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { PlusCircle, FileDown, FileUp, Filter, Edit, Trash, MoreHorizontal, ShoppingCart } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { InventoryStats } from "@/components/inventory-stats"
import { CategoryDistribution } from "@/components/category-distribution"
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
import { Textarea } from "@/components/ui/textarea"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useToast } from "@/components/ui/use-toast"

export default function InventoryPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [showAddProductDialog, setShowAddProductDialog] = useState(false)
  const [showEditProductDialog, setShowEditProductDialog] = useState(false)
  const [currentProduct, setCurrentProduct] = useState(null)
  const [showImportDialog, setShowImportDialog] = useState(false)
  const [showExportDialog, setShowExportDialog] = useState(false)
  const [showPromotionDialog, setShowPromotionDialog] = useState(false)
  const [showOrderDialog, setShowOrderDialog] = useState(false)
  const { toast } = useToast()

  // Mock inventory data
  const [inventoryItems, setInventoryItems] = useState([
    {
      id: "INV001",
      name: "Johnnie Walker Black Label",
      category: "Whiskey",
      supplier: "Premium Spirits Inc.",
      stock: 24,
      minStock: 10,
      batchNo: "JW2023-05",
      expiryDate: "2025-05-15",
      price: 35.99,
      status: "In Stock",
    },
    {
      id: "INV002",
      name: "Grey Goose Vodka",
      category: "Vodka",
      supplier: "Luxury Beverages Ltd.",
      stock: 18,
      minStock: 8,
      batchNo: "GG2023-06",
      expiryDate: "2026-06-20",
      price: 29.99,
      status: "In Stock",
    },
    {
      id: "INV003",
      name: "Bombay Sapphire Gin",
      category: "Gin",
      supplier: "Premium Spirits Inc.",
      stock: 12,
      minStock: 6,
      batchNo: "BS2023-04",
      expiryDate: "2025-04-10",
      price: 27.99,
      status: "In Stock",
    },
    {
      id: "INV004",
      name: "Don Julio Tequila",
      category: "Tequila",
      supplier: "Mexican Imports Co.",
      stock: 9,
      minStock: 10,
      batchNo: "DJ2023-03",
      expiryDate: "2026-03-05",
      price: 49.99,
      status: "Low Stock",
    },
    {
      id: "INV005",
      name: "Heineken Beer 6-Pack",
      category: "Beer",
      supplier: "Global Beers Ltd.",
      stock: 36,
      minStock: 24,
      batchNo: "HB2023-07",
      expiryDate: "2023-10-15",
      price: 9.99,
      status: "Expiring Soon",
    },
    {
      id: "INV006",
      name: "Veuve Clicquot Champagne",
      category: "Wine",
      supplier: "Fine Wines Distributors",
      stock: 15,
      minStock: 8,
      batchNo: "VC2023-02",
      expiryDate: "2025-02-28",
      price: 59.99,
      status: "In Stock",
    },
    {
      id: "INV007",
      name: "Jack Daniel's Tennessee Whiskey",
      category: "Whiskey",
      supplier: "American Spirits Co.",
      stock: 28,
      minStock: 15,
      batchNo: "JD2023-06",
      expiryDate: "2026-06-10",
      price: 25.99,
      status: "In Stock",
    },
    {
      id: "INV008",
      name: "Corona Extra 12-Pack",
      category: "Beer",
      supplier: "Global Beers Ltd.",
      stock: 42,
      minStock: 36,
      batchNo: "CE2023-07",
      expiryDate: "2023-11-20",
      price: 14.99,
      status: "In Stock",
    },
    {
      id: "INV009",
      name: "Patron Silver Tequila",
      category: "Tequila",
      supplier: "Mexican Imports Co.",
      stock: 7,
      minStock: 10,
      batchNo: "PS2023-04",
      expiryDate: "2026-04-15",
      price: 44.99,
      status: "Low Stock",
    },
    {
      id: "INV010",
      name: "Moet & Chandon Champagne",
      category: "Wine",
      supplier: "Fine Wines Distributors",
      stock: 11,
      minStock: 8,
      batchNo: "MC2023-03",
      expiryDate: "2025-03-10",
      price: 49.99,
      status: "In Stock",
    },
  ])

  // Filter inventory items based on search term and category
  const filteredItems = inventoryItems.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = categoryFilter === "all" || item.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  const handleAddProduct = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const newProduct = {
      id: `INV${Math.floor(Math.random() * 1000)
        .toString()
        .padStart(3, "0")}`,
      name: formData.get("name"),
      category: formData.get("category"),
      supplier: formData.get("supplier"),
      stock: Number.parseInt(formData.get("stock")),
      minStock: Number.parseInt(formData.get("minStock")),
      batchNo: formData.get("batchNo"),
      expiryDate: formData.get("expiryDate"),
      price: Number.parseFloat(formData.get("price")),
      status:
        Number.parseInt(formData.get("stock")) < Number.parseInt(formData.get("minStock")) ? "Low Stock" : "In Stock",
    }

    setInventoryItems([...inventoryItems, newProduct])
    setShowAddProductDialog(false)
    toast({
      title: "Product Added",
      description: `${newProduct.name} has been added to inventory.`,
    })
  }

  const handleEditProduct = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const updatedProduct = {
      ...currentProduct,
      name: formData.get("name"),
      category: formData.get("category"),
      supplier: formData.get("supplier"),
      stock: Number.parseInt(formData.get("stock")),
      minStock: Number.parseInt(formData.get("minStock")),
      batchNo: formData.get("batchNo"),
      expiryDate: formData.get("expiryDate"),
      price: Number.parseFloat(formData.get("price")),
      status:
        Number.parseInt(formData.get("stock")) < Number.parseInt(formData.get("minStock")) ? "Low Stock" : "In Stock",
    }

    setInventoryItems(inventoryItems.map((item) => (item.id === currentProduct.id ? updatedProduct : item)))
    setShowEditProductDialog(false)
    toast({
      title: "Product Updated",
      description: `${updatedProduct.name} has been updated.`,
    })
  }

  const handleDeleteProduct = (id) => {
    setInventoryItems(inventoryItems.filter((item) => item.id !== id))
    toast({
      title: "Product Deleted",
      description: "The product has been removed from inventory.",
    })
  }

  const handleImport = (e) => {
    e.preventDefault()
    setShowImportDialog(false)
    toast({
      title: "Import Successful",
      description: "Inventory data has been imported successfully.",
    })
  }

  const handleExport = (e) => {
    e.preventDefault()
    setShowExportDialog(false)
    toast({
      title: "Export Successful",
      description: "Inventory data has been exported successfully.",
    })
  }

  const handleMarkForPromotion = (e) => {
    e.preventDefault()
    setShowPromotionDialog(false)
    toast({
      title: "Product Marked for Promotion",
      description: `${currentProduct.name} has been marked for promotion.`,
    })
  }

  const handleCreateOrder = (e) => {
    e.preventDefault()
    setShowOrderDialog(false)
    toast({
      title: "Order Created",
      description: `Order for ${currentProduct.name} has been created.`,
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Inventory Management</h2>
        <div className="flex flex-wrap items-center gap-2">
          <Dialog open={showExportDialog} onOpenChange={setShowExportDialog}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <FileDown className="mr-2 h-4 w-4" />
                Export
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Export Inventory</DialogTitle>
                <DialogDescription>Export your inventory data to a file.</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleExport} className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Export Format</Label>
                  <Select defaultValue="csv">
                    <SelectTrigger>
                      <SelectValue placeholder="Select format" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="csv">CSV</SelectItem>
                      <SelectItem value="excel">Excel</SelectItem>
                      <SelectItem value="pdf">PDF</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Data to Export</Label>
                  <Select defaultValue="all">
                    <SelectTrigger>
                      <SelectValue placeholder="Select data" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Products</SelectItem>
                      <SelectItem value="low">Low Stock Items</SelectItem>
                      <SelectItem value="expiring">Expiring Items</SelectItem>
                      <SelectItem value="filtered">Current Filtered View</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <DialogFooter>
                  <Button type="submit">Export Data</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>

          <Dialog open={showImportDialog} onOpenChange={setShowImportDialog}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <FileUp className="mr-2 h-4 w-4" />
                Import
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Import Inventory</DialogTitle>
                <DialogDescription>Import inventory data from a file.</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleImport} className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>File Format</Label>
                  <Select defaultValue="csv">
                    <SelectTrigger>
                      <SelectValue placeholder="Select format" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="csv">CSV</SelectItem>
                      <SelectItem value="excel">Excel</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Upload File</Label>
                  <div className="flex h-32 items-center justify-center rounded-md border border-dashed">
                    <div className="text-center">
                      <FileUp className="mx-auto h-10 w-10 text-muted-foreground" />
                      <p className="mt-2 text-sm text-muted-foreground">Drag and drop or click to upload</p>
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit">Import Data</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>

          <Dialog open={showAddProductDialog} onOpenChange={setShowAddProductDialog}>
            <DialogTrigger asChild>
              <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Product
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
              <DialogHeader>
                <DialogTitle>Add New Product</DialogTitle>
                <DialogDescription>Add a new product to your inventory.</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleAddProduct} className="space-y-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Product Name</Label>
                    <Input id="name" name="name" placeholder="Enter product name" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select name="category" defaultValue="Whiskey">
                      <SelectTrigger id="category">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Whiskey">Whiskey</SelectItem>
                        <SelectItem value="Vodka">Vodka</SelectItem>
                        <SelectItem value="Gin">Gin</SelectItem>
                        <SelectItem value="Tequila">Tequila</SelectItem>
                        <SelectItem value="Beer">Beer</SelectItem>
                        <SelectItem value="Wine">Wine</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="supplier">Supplier</Label>
                    <Select name="supplier" defaultValue="Premium Spirits Inc.">
                      <SelectTrigger id="supplier">
                        <SelectValue placeholder="Select supplier" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Premium Spirits Inc.">Premium Spirits Inc.</SelectItem>
                        <SelectItem value="Luxury Beverages Ltd.">Luxury Beverages Ltd.</SelectItem>
                        <SelectItem value="Global Beers Ltd.">Global Beers Ltd.</SelectItem>
                        <SelectItem value="Fine Wines Distributors">Fine Wines Distributors</SelectItem>
                        <SelectItem value="Mexican Imports Co.">Mexican Imports Co.</SelectItem>
                        <SelectItem value="American Spirits Co.">American Spirits Co.</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="price">Price</Label>
                    <Input id="price" name="price" type="number" step="0.01" placeholder="0.00" required />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="stock">Current Stock</Label>
                    <Input id="stock" name="stock" type="number" placeholder="0" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="minStock">Minimum Stock</Label>
                    <Input id="minStock" name="minStock" type="number" placeholder="0" required />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="batchNo">Batch Number</Label>
                    <Input id="batchNo" name="batchNo" placeholder="Enter batch number" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="expiryDate">Expiry Date</Label>
                    <Input id="expiryDate" name="expiryDate" type="date" required />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit">Add Product</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">All Products</TabsTrigger>
          <TabsTrigger value="low-stock">Low Stock</TabsTrigger>
          <TabsTrigger value="expiring">Expiring Soon</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="space-y-4">
          <div className="flex items-center space-x-2">
            <Input
              placeholder="Search products..."
              className="max-w-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Whiskey">Whiskey</SelectItem>
                <SelectItem value="Vodka">Vodka</SelectItem>
                <SelectItem value="Gin">Gin</SelectItem>
                <SelectItem value="Tequila">Tequila</SelectItem>
                <SelectItem value="Beer">Beer</SelectItem>
                <SelectItem value="Wine">Wine</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Product Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Batch No.</TableHead>
                  <TableHead>Expiry Date</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredItems.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.id}</TableCell>
                    <TableCell>{item.name}</TableCell>
                    <TableCell>{item.category}</TableCell>
                    <TableCell>{item.stock}</TableCell>
                    <TableCell>{item.batchNo}</TableCell>
                    <TableCell>{item.expiryDate}</TableCell>
                    <TableCell>${item.price.toFixed(2)}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          item.status === "In Stock"
                            ? "default"
                            : item.status === "Low Stock"
                              ? "destructive"
                              : "outline"
                        }
                      >
                        {item.status}
                      </Badge>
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
                          <DropdownMenuItem
                            onClick={() => {
                              setCurrentProduct(item)
                              setShowEditProductDialog(true)
                            }}
                          >
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => {
                              setCurrentProduct(item)
                              setShowOrderDialog(true)
                            }}
                          >
                            <ShoppingCart className="mr-2 h-4 w-4" />
                            Order
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-red-600" onClick={() => handleDeleteProduct(item.id)}>
                            <Trash className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>
        <TabsContent value="low-stock" className="space-y-4">
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Product Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Current Stock</TableHead>
                  <TableHead>Min Stock</TableHead>
                  <TableHead>Supplier</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {inventoryItems
                  .filter((item) => item.stock < item.minStock)
                  .map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.id}</TableCell>
                      <TableCell>{item.name}</TableCell>
                      <TableCell>{item.category}</TableCell>
                      <TableCell className="text-red-500 font-medium">{item.stock}</TableCell>
                      <TableCell>{item.minStock}</TableCell>
                      <TableCell>{item.supplier}</TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setCurrentProduct(item)
                            setShowOrderDialog(true)
                          }}
                        >
                          Order
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>
        <TabsContent value="expiring" className="space-y-4">
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Product Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Batch No.</TableHead>
                  <TableHead>Expiry Date</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {inventoryItems
                  .filter(
                    (item) => new Date(item.expiryDate) < new Date(new Date().setMonth(new Date().getMonth() + 3)),
                  )
                  .map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.id}</TableCell>
                      <TableCell>{item.name}</TableCell>
                      <TableCell>{item.category}</TableCell>
                      <TableCell>{item.batchNo}</TableCell>
                      <TableCell className="text-amber-500 font-medium">{item.expiryDate}</TableCell>
                      <TableCell>{item.stock}</TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setCurrentProduct(item)
                            setShowPromotionDialog(true)
                          }}
                        >
                          Mark for Promotion
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>
        <TabsContent value="analytics" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Inventory Statistics</CardTitle>
                <CardDescription>Current inventory value and distribution</CardDescription>
              </CardHeader>
              <CardContent className="pl-2">
                <InventoryStats />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Category Distribution</CardTitle>
                <CardDescription>Products by category</CardDescription>
              </CardHeader>
              <CardContent>
                <CategoryDistribution />
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Edit Product Dialog */}
      <Dialog open={showEditProductDialog} onOpenChange={setShowEditProductDialog}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Edit Product</DialogTitle>
            <DialogDescription>Update product information in your inventory.</DialogDescription>
          </DialogHeader>
          {currentProduct && (
            <form onSubmit={handleEditProduct} className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-name">Product Name</Label>
                  <Input
                    id="edit-name"
                    name="name"
                    defaultValue={currentProduct.name}
                    placeholder="Enter product name"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-category">Category</Label>
                  <Select name="category" defaultValue={currentProduct.category}>
                    <SelectTrigger id="edit-category">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Whiskey">Whiskey</SelectItem>
                      <SelectItem value="Vodka">Vodka</SelectItem>
                      <SelectItem value="Gin">Gin</SelectItem>
                      <SelectItem value="Tequila">Tequila</SelectItem>
                      <SelectItem value="Beer">Beer</SelectItem>
                      <SelectItem value="Wine">Wine</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-supplier">Supplier</Label>
                  <Select name="supplier" defaultValue={currentProduct.supplier}>
                    <SelectTrigger id="edit-supplier">
                      <SelectValue placeholder="Select supplier" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Premium Spirits Inc.">Premium Spirits Inc.</SelectItem>
                      <SelectItem value="Luxury Beverages Ltd.">Luxury Beverages Ltd.</SelectItem>
                      <SelectItem value="Global Beers Ltd.">Global Beers Ltd.</SelectItem>
                      <SelectItem value="Fine Wines Distributors">Fine Wines Distributors</SelectItem>
                      <SelectItem value="Mexican Imports Co.">Mexican Imports Co.</SelectItem>
                      <SelectItem value="American Spirits Co.">American Spirits Co.</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-price">Price</Label>
                  <Input
                    id="edit-price"
                    name="price"
                    type="number"
                    step="0.01"
                    defaultValue={currentProduct.price}
                    placeholder="0.00"
                    required
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-stock">Current Stock</Label>
                  <Input
                    id="edit-stock"
                    name="stock"
                    type="number"
                    defaultValue={currentProduct.stock}
                    placeholder="0"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-minStock">Minimum Stock</Label>
                  <Input
                    id="edit-minStock"
                    name="minStock"
                    type="number"
                    defaultValue={currentProduct.minStock}
                    placeholder="0"
                    required
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-batchNo">Batch Number</Label>
                  <Input
                    id="edit-batchNo"
                    name="batchNo"
                    defaultValue={currentProduct.batchNo}
                    placeholder="Enter batch number"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-expiryDate">Expiry Date</Label>
                  <Input
                    id="edit-expiryDate"
                    name="expiryDate"
                    type="date"
                    defaultValue={currentProduct.expiryDate}
                    required
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit">Update Product</Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>

      {/* Promotion Dialog */}
      <Dialog open={showPromotionDialog} onOpenChange={setShowPromotionDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Mark for Promotion</DialogTitle>
            <DialogDescription>Mark this product for promotion due to approaching expiry date.</DialogDescription>
          </DialogHeader>
          {currentProduct && (
            <form onSubmit={handleMarkForPromotion} className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Product</Label>
                <div className="rounded-md border p-3 bg-muted/20">
                  <p className="font-medium">{currentProduct.name}</p>
                  <p className="text-sm text-muted-foreground">Expires on {currentProduct.expiryDate}</p>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="discount">Discount Percentage</Label>
                <Input id="discount" type="number" defaultValue="15" min="1" max="90" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="promotion-notes">Promotion Notes</Label>
                <Textarea
                  id="promotion-notes"
                  placeholder="Enter promotion details..."
                  defaultValue={`Promotion due to expiry date (${currentProduct.expiryDate})`}
                />
              </div>
              <DialogFooter>
                <Button type="submit">Mark for Promotion</Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>

      {/* Order Dialog */}
      <Dialog open={showOrderDialog} onOpenChange={setShowOrderDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create Order</DialogTitle>
            <DialogDescription>Create a purchase order for this product.</DialogDescription>
          </DialogHeader>
          {currentProduct && (
            <form onSubmit={handleCreateOrder} className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Product</Label>
                <div className="rounded-md border p-3 bg-muted/20">
                  <p className="font-medium">{currentProduct.name}</p>
                  <p className="text-sm text-muted-foreground">Current stock: {currentProduct.stock}</p>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="supplier">Supplier</Label>
                <Select defaultValue={currentProduct.supplier}>
                  <SelectTrigger id="supplier">
                    <SelectValue placeholder="Select supplier" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={currentProduct.supplier}>{currentProduct.supplier}</SelectItem>
                    <SelectItem value="Premium Spirits Inc.">Premium Spirits Inc.</SelectItem>
                    <SelectItem value="Luxury Beverages Ltd.">Luxury Beverages Ltd.</SelectItem>
                    <SelectItem value="Global Beers Ltd.">Global Beers Ltd.</SelectItem>
                    <SelectItem value="Fine Wines Distributors">Fine Wines Distributors</SelectItem>
                    <SelectItem value="Mexican Imports Co.">Mexican Imports Co.</SelectItem>
                    <SelectItem value="American Spirits Co.">American Spirits Co.</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="quantity">Order Quantity</Label>
                <Input
                  id="quantity"
                  type="number"
                  defaultValue={
                    currentProduct.minStock - currentProduct.stock > 0
                      ? currentProduct.minStock - currentProduct.stock
                      : 10
                  }
                  min="1"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="delivery-date">Expected Delivery Date</Label>
                <Input
                  id="delivery-date"
                  type="date"
                  defaultValue={new Date(new Date().setDate(new Date().getDate() + 7)).toISOString().split("T")[0]}
                />
              </div>
              <DialogFooter>
                <Button type="submit">Create Order</Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
