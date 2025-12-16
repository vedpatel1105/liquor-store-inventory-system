"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { PlusCircle, FileDown, Filter, MoreHorizontal, Phone, Mail, Building, Edit, Trash } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { motion } from "framer-motion"
import { useToast } from "@/components/ui/use-toast"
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function SuppliersPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [loading, setLoading] = useState(true)
  const [showAddSupplierDialog, setShowAddSupplierDialog] = useState(false)
  const [showEditSupplierDialog, setShowEditSupplierDialog] = useState(false)
  const [showViewSupplierDialog, setShowViewSupplierDialog] = useState(false)
  const [currentSupplier, setCurrentSupplier] = useState(null)
  const { toast } = useToast()

  useEffect(() => {
    // Simulate loading data
    const timer = setTimeout(() => {
      setLoading(false)
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  // Mock suppliers data
  const suppliers = [
    {
      id: "SUP001",
      name: "Premium Spirits Inc.",
      contact: "John Smith",
      email: "john@premiumspirits.com",
      phone: "(555) 123-4567",
      address: "123 Distillery Lane, Bourbon County, KY 40361",
      categories: ["Whiskey", "Vodka", "Gin"],
      status: "Active",
      lastOrder: "2023-04-15",
    },
    {
      id: "SUP002",
      name: "Luxury Beverages Ltd.",
      contact: "Sarah Johnson",
      email: "sarah@luxurybeverages.com",
      phone: "(555) 234-5678",
      address: "456 Premium Blvd, Napa Valley, CA 94558",
      categories: ["Vodka", "Rum"],
      status: "Active",
      lastOrder: "2023-05-02",
    },
    {
      id: "SUP003",
      name: "Global Beers Ltd.",
      contact: "Michael Brown",
      email: "michael@globalbeers.com",
      phone: "(555) 345-6789",
      address: "789 Brewery Road, Milwaukee, WI 53202",
      categories: ["Beer"],
      status: "Active",
      lastOrder: "2023-05-10",
    },
    {
      id: "SUP004",
      name: "Fine Wines Distributors",
      contact: "Emily Davis",
      email: "emily@finewines.com",
      phone: "(555) 456-7890",
      address: "101 Vineyard Drive, Sonoma, CA 95476",
      categories: ["Wine"],
      status: "Active",
      lastOrder: "2023-04-28",
    },
    {
      id: "SUP005",
      name: "Mexican Imports Co.",
      contact: "Carlos Rodriguez",
      email: "carlos@mexicanimports.com",
      phone: "(555) 567-8901",
      address: "202 Agave Street, Jalisco, Mexico",
      categories: ["Tequila"],
      status: "Active",
      lastOrder: "2023-05-05",
    },
    {
      id: "SUP006",
      name: "American Spirits Co.",
      contact: "Lisa Wilson",
      email: "lisa@americanspirits.com",
      phone: "(555) 678-9012",
      address: "303 Whiskey Road, Lynchburg, TN 37352",
      categories: ["Whiskey", "Bourbon"],
      status: "Inactive",
      lastOrder: "2023-03-20",
    },
    {
      id: "SUP007",
      name: "European Imports LLC",
      contact: "Pierre Dubois",
      email: "pierre@europeanllc.com",
      phone: "(555) 789-0123",
      address: "404 Continental Ave, New York, NY 10013",
      categories: ["Cognac", "Liqueur"],
      status: "Active",
      lastOrder: "2023-05-08",
    },
  ]

  // Filter suppliers based on search term
  const filteredSuppliers = suppliers.filter((supplier) => {
    return (
      supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      supplier.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      supplier.contact.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })

  const handleAddSupplier = (e) => {
    e.preventDefault()
    setShowAddSupplierDialog(false)
    toast({
      title: "Supplier Added",
      description: "New supplier has been added successfully.",
    })
  }

  const handleEditSupplier = (e) => {
    e.preventDefault()
    setShowEditSupplierDialog(false)
    toast({
      title: "Supplier Updated",
      description: `${currentSupplier.name} has been updated successfully.`,
    })
  }

  const handleDeleteSupplier = (supplier) => {
    toast({
      title: "Supplier Deleted",
      description: `${supplier.name} has been deleted successfully.`,
    })
  }

  const handleExport = () => {
    toast({
      title: "Suppliers Exported",
      description: "Supplier data has been exported successfully.",
    })
  }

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
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <h2 className="text-3xl font-bold tracking-tight text-navy-900">Supplier Management</h2>
        <div className="flex items-center space-x-2">
          <Button variant="outline" className="bg-white" onClick={handleExport}>
            <FileDown className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Dialog open={showAddSupplierDialog} onOpenChange={setShowAddSupplierDialog}>
            <DialogTrigger asChild>
              <Button className="bg-navy-700 hover:bg-navy-800 text-white">
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Supplier
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
              <DialogHeader>
                <DialogTitle>Add New Supplier</DialogTitle>
                <DialogDescription>Add a new supplier to your inventory system.</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleAddSupplier}>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Supplier Name</Label>
                      <Input id="name" placeholder="Enter supplier name" className="bg-white" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="id">Supplier ID</Label>
                      <Input id="id" placeholder="Enter supplier ID" className="bg-white" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="contact">Contact Person</Label>
                      <Input id="contact" placeholder="Enter contact name" className="bg-white" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="Enter email address" className="bg-white" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input id="phone" placeholder="Enter phone number" className="bg-white" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="status">Status</Label>
                      <Select defaultValue="active">
                        <SelectTrigger id="status" className="bg-white">
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="active">Active</SelectItem>
                          <SelectItem value="inactive">Inactive</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="address">Address</Label>
                    <Textarea id="address" placeholder="Enter supplier address" className="bg-white" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="categories">Categories</Label>
                    <Select>
                      <SelectTrigger id="categories" className="bg-white">
                        <SelectValue placeholder="Select categories" />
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
                </div>
                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setShowAddSupplierDialog(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-navy-700 hover:bg-navy-800 text-white">
                    Add Supplier
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </motion.div>

      <div className="flex items-center space-x-2">
        <Input
          placeholder="Search suppliers..."
          className="max-w-sm bg-white"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <Button variant="outline" size="icon" className="bg-white">
          <Filter className="h-4 w-4" />
        </Button>
      </div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
      >
        {filteredSuppliers.slice(0, 3).map((supplier, index) => (
          <motion.div key={supplier.id} variants={itemVariants}>
            <Card className="overflow-hidden glass-card">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Avatar className="h-9 w-9 border border-navy-200">
                      <AvatarFallback className="bg-navy-100 text-navy-700">{supplier.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-base text-navy-900">{supplier.name}</CardTitle>
                      <CardDescription>{supplier.id}</CardDescription>
                    </div>
                  </div>
                  <Badge
                    variant={supplier.status === "Active" ? "default" : "secondary"}
                    className={supplier.status === "Active" ? "bg-navy-700" : ""}
                  >
                    {supplier.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-2">
                  <div className="flex items-center text-sm">
                    <Mail className="mr-2 h-4 w-4 text-navy-600" />
                    {supplier.email}
                  </div>
                  <div className="flex items-center text-sm">
                    <Phone className="mr-2 h-4 w-4 text-navy-600" />
                    {supplier.phone}
                  </div>
                  <div className="flex items-center text-sm">
                    <Building className="mr-2 h-4 w-4 text-navy-600" />
                    {supplier.address.substring(0, 30)}...
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {supplier.categories.map((category) => (
                      <Badge key={category} variant="outline" className="text-xs bg-white">
                        {category}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="mt-4 flex justify-end gap-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        className="bg-white"
                        onClick={() => setCurrentSupplier(supplier)}
                      >
                        View Details
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[600px]">
                      <DialogHeader>
                        <DialogTitle>Supplier Details</DialogTitle>
                        <DialogDescription>Detailed information about this supplier.</DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="flex items-center gap-4">
                          <Avatar className="h-16 w-16 border-2 border-navy-200">
                            <AvatarFallback className="bg-navy-100 text-navy-700 text-xl">
                              {supplier.name.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <h3 className="text-lg font-bold text-navy-900">{supplier.name}</h3>
                            <p className="text-sm text-navy-600">{supplier.id}</p>
                          </div>
                          <Badge variant={supplier.status === "Active" ? "default" : "secondary"} className="ml-auto">
                            {supplier.status}
                          </Badge>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <p className="text-sm font-medium text-navy-900">Contact Person</p>
                            <p className="text-sm text-navy-600">{supplier.contact}</p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-sm font-medium text-navy-900">Email</p>
                            <p className="text-sm text-navy-600">{supplier.email}</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <p className="text-sm font-medium text-navy-900">Phone</p>
                            <p className="text-sm text-navy-600">{supplier.phone}</p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-sm font-medium text-navy-900">Last Order</p>
                            <p className="text-sm text-navy-600">{supplier.lastOrder}</p>
                          </div>
                        </div>

                        <div className="space-y-1">
                          <p className="text-sm font-medium text-navy-900">Address</p>
                          <p className="text-sm text-navy-600">{supplier.address}</p>
                        </div>

                        <div className="space-y-1">
                          <p className="text-sm font-medium text-navy-900">Categories</p>
                          <div className="flex flex-wrap gap-1">
                            {supplier.categories.map((category) => (
                              <Badge key={category} variant="outline">
                                {category}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline">Edit Supplier</Button>
                        <Button className="bg-navy-700 hover:bg-navy-800 text-white">Create Order</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="text-navy-900">All Suppliers</CardTitle>
          <CardDescription>Manage your supplier relationships</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Supplier Name</TableHead>
                <TableHead>Contact Person</TableHead>
                <TableHead>Categories</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Order</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSuppliers.map((supplier, index) => (
                <motion.tr
                  key={supplier.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * index, duration: 0.3 }}
                >
                  <TableCell className="font-medium">{supplier.id}</TableCell>
                  <TableCell>{supplier.name}</TableCell>
                  <TableCell>{supplier.contact}</TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {supplier.categories.map((category) => (
                        <Badge key={category} variant="outline" className="text-xs">
                          {category}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={supplier.status === "Active" ? "default" : "secondary"}
                      className={supplier.status === "Active" ? "bg-navy-700" : ""}
                    >
                      {supplier.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{supplier.lastOrder}</TableCell>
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
                            setCurrentSupplier(supplier)
                            setShowViewSupplierDialog(true)
                          }}
                        >
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => {
                            setCurrentSupplier(supplier)
                            setShowEditSupplierDialog(true)
                          }}
                        >
                          <Edit className="mr-2 h-4 w-4" />
                          Edit Supplier
                        </DropdownMenuItem>
                        <DropdownMenuItem>Create Order</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-red-600" onClick={() => handleDeleteSupplier(supplier)}>
                          <Trash className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </motion.tr>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Edit Supplier Dialog */}
      <Dialog open={showEditSupplierDialog} onOpenChange={setShowEditSupplierDialog}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Edit Supplier</DialogTitle>
            <DialogDescription>Update supplier information.</DialogDescription>
          </DialogHeader>
          {currentSupplier && (
            <form onSubmit={handleEditSupplier}>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="edit-name">Supplier Name</Label>
                    <Input
                      id="edit-name"
                      defaultValue={currentSupplier.name}
                      placeholder="Enter supplier name"
                      className="bg-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-id">Supplier ID</Label>
                    <Input
                      id="edit-id"
                      defaultValue={currentSupplier.id}
                      placeholder="Enter supplier ID"
                      className="bg-white"
                      disabled
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="edit-contact">Contact Person</Label>
                    <Input
                      id="edit-contact"
                      defaultValue={currentSupplier.contact}
                      placeholder="Enter contact name"
                      className="bg-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-email">Email</Label>
                    <Input
                      id="edit-email"
                      type="email"
                      defaultValue={currentSupplier.email}
                      placeholder="Enter email address"
                      className="bg-white"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="edit-phone">Phone</Label>
                    <Input
                      id="edit-phone"
                      defaultValue={currentSupplier.phone}
                      placeholder="Enter phone number"
                      className="bg-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-status">Status</Label>
                    <Select defaultValue={currentSupplier.status.toLowerCase()}>
                      <SelectTrigger id="edit-status" className="bg-white">
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="inactive">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-address">Address</Label>
                  <Textarea
                    id="edit-address"
                    defaultValue={currentSupplier.address}
                    placeholder="Enter supplier address"
                    className="bg-white"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setShowEditSupplierDialog(false)}>
                  Cancel
                </Button>
                <Button type="submit" className="bg-navy-700 hover:bg-navy-800 text-white">
                  Save Changes
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>

      {/* View Supplier Dialog */}
      <Dialog open={showViewSupplierDialog} onOpenChange={setShowViewSupplierDialog}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Supplier Details</DialogTitle>
            <DialogDescription>Detailed information about this supplier.</DialogDescription>
          </DialogHeader>
          {currentSupplier && (
            <div className="grid gap-4 py-4">
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16 border-2 border-navy-200">
                  <AvatarFallback className="bg-navy-100 text-navy-700 text-xl">
                    {currentSupplier.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-lg font-bold text-navy-900">{currentSupplier.name}</h3>
                  <p className="text-sm text-navy-600">{currentSupplier.id}</p>
                </div>
                <Badge variant={currentSupplier.status === "Active" ? "default" : "secondary"} className="ml-auto">
                  {currentSupplier.status}
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-navy-900">Contact Person</p>
                  <p className="text-sm text-navy-600">{currentSupplier.contact}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-navy-900">Email</p>
                  <p className="text-sm text-navy-600">{currentSupplier.email}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-navy-900">Phone</p>
                  <p className="text-sm text-navy-600">{currentSupplier.phone}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-navy-900">Last Order</p>
                  <p className="text-sm text-navy-600">{currentSupplier.lastOrder}</p>
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-sm font-medium text-navy-900">Address</p>
                <p className="text-sm text-navy-600">{currentSupplier.address}</p>
              </div>

              <div className="space-y-1">
                <p className="text-sm font-medium text-navy-900">Categories</p>
                <div className="flex flex-wrap gap-1">
                  {currentSupplier.categories.map((category) => (
                    <Badge key={category} variant="outline">
                      {category}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setShowViewSupplierDialog(false)
                setShowEditSupplierDialog(true)
              }}
            >
              Edit Supplier
            </Button>
            <Button className="bg-navy-700 hover:bg-navy-800 text-white">Create Order</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
