"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { useToast } from "@/components/ui/use-toast"
import { Badge } from "@/components/ui/badge"
import {
  CreditCard,
  Banknote,
  Receipt,
  UserPlus,
  Tag,
  Search,
  Plus,
  Minus,
  Trash2,
  Wine,
  Beer,
  Coffee,
  Droplet,
  ShoppingCart,
  User,
  Percent,
} from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

// Sample product data
const products = [
  {
    id: 1,
    name: "Whiskey - Single Malt",
    price: 45.99,
    category: "whiskey",
    image: "/placeholder.svg?height=100&width=100",
    stock: 24,
  },
  {
    id: 2,
    name: "Vodka - Premium",
    price: 29.99,
    category: "vodka",
    image: "/placeholder.svg?height=100&width=100",
    stock: 18,
  },
  {
    id: 3,
    name: "Gin - London Dry",
    price: 32.99,
    category: "gin",
    image: "/placeholder.svg?height=100&width=100",
    stock: 12,
  },
  {
    id: 4,
    name: "Rum - Dark",
    price: 27.99,
    category: "rum",
    image: "/placeholder.svg?height=100&width=100",
    stock: 15,
  },
  {
    id: 5,
    name: "Tequila - Reposado",
    price: 39.99,
    category: "tequila",
    image: "/placeholder.svg?height=100&width=100",
    stock: 9,
  },
  {
    id: 6,
    name: "Whiskey - Bourbon",
    price: 35.99,
    category: "whiskey",
    image: "/placeholder.svg?height=100&width=100",
    stock: 28,
  },
  {
    id: 7,
    name: "Vodka - Flavored",
    price: 24.99,
    category: "vodka",
    image: "/placeholder.svg?height=100&width=100",
    stock: 22,
  },
  {
    id: 8,
    name: "Gin - Botanical",
    price: 36.99,
    category: "gin",
    image: "/placeholder.svg?height=100&width=100",
    stock: 8,
  },
  {
    id: 9,
    name: "Rum - Spiced",
    price: 25.99,
    category: "rum",
    image: "/placeholder.svg?height=100&width=100",
    stock: 20,
  },
  {
    id: 10,
    name: "Tequila - Blanco",
    price: 34.99,
    category: "tequila",
    image: "/placeholder.svg?height=100&width=100",
    stock: 11,
  },
]

// Product categories with icons
const categories = [
  { id: "all", name: "All", icon: <ShoppingCart className="h-4 w-4" /> },
  { id: "whiskey", name: "Whiskey", icon: <Droplet className="h-4 w-4" /> },
  { id: "vodka", name: "Vodka", icon: <Droplet className="h-4 w-4" /> },
  { id: "gin", name: "Gin", icon: <Coffee className="h-4 w-4" /> },
  { id: "rum", name: "Rum", icon: <Droplet className="h-4 w-4" /> },
  { id: "tequila", name: "Tequila", icon: <Wine className="h-4 w-4" /> },
  { id: "beer", name: "Beer", icon: <Beer className="h-4 w-4" /> },
]

type CartItem = {
  id: number
  name: string
  price: number
  quantity: number
}

// Payment methods
const paymentMethods = [
  { id: "cash", name: "Cash", icon: <Banknote className="h-4 w-4" /> },
  { id: "credit", name: "Credit Card", icon: <CreditCard className="h-4 w-4" /> },
  { id: "debit", name: "Debit Card", icon: <CreditCard className="h-4 w-4" /> },
  { id: "mobile", name: "Mobile Payment", icon: <CreditCard className="h-4 w-4" /> },
]

export default function POSPage() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [activeCategory, setActiveCategory] = useState("all")
  const [customer, setCustomer] = useState(null)
  const [discount, setDiscount] = useState(0)
  const [paymentMethod, setPaymentMethod] = useState("cash")
  const [amountPaid, setAmountPaid] = useState("")
  const [showPaymentDialog, setShowPaymentDialog] = useState(false)
  const [showCustomerDialog, setShowCustomerDialog] = useState(false)
  const [showDiscountDialog, setShowDiscountDialog] = useState(false)
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    // Simulate loading data
    const timer = setTimeout(() => {
      setLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  // Add product to cart
  const addToCart = (product: (typeof products)[0]) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id)

      if (existingItem) {
        return prevCart.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item))
      } else {
        toast({
          title: "Product Added",
          description: `${product.name} added to cart.`,
        })
        return [...prevCart, { ...product, quantity: 1 }]
      }
    })
  }

  // Remove item from cart
  const removeFromCart = (id: number) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id))
    toast({
      title: "Product Removed",
      description: "Item removed from cart.",
    })
  }

  // Update item quantity
  const updateQuantity = (id: number, quantity: number) => {
    if (quantity < 1) {
      removeFromCart(id)
      return
    }

    setCart((prevCart) => prevCart.map((item) => (item.id === id ? { ...item, quantity } : item)))
  }

  // Calculate total
  const calculateTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  // Filter products based on search and category
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = activeCategory === "all" || product.category === activeCategory
    return matchesSearch && matchesCategory
  })

  // Calculate subtotal
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  // Calculate discount amount
  const discountAmount = (subtotal * discount) / 100

  // Calculate total with discount
  const total = subtotal - discountAmount

  // Calculate change
  const change = amountPaid ? Number.parseFloat(amountPaid) - total : 0

  // Handle payment
  const handlePayment = () => {
    if (!amountPaid || Number.parseFloat(amountPaid) < total) {
      toast({
        title: "Payment Error",
        description: "Amount paid must be greater than or equal to the total.",
        variant: "destructive",
      })
      return
    }

    toast({
      title: "Sale Completed",
      description: `Sale of $${total.toFixed(2)} completed successfully.`,
    })

    // Print receipt
    printReceipt()

    // Clear cart and reset state
    clearCart()
    setShowPaymentDialog(false)
  }

  // Print receipt
  const printReceipt = () => {
    toast({
      title: "Receipt Printed",
      description: "Receipt has been sent to the printer.",
    })
  }

  // Add customer
  const handleAddCustomer = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const newCustomer = {
      name: formData.get("name"),
      phone: formData.get("phone"),
      email: formData.get("email"),
    }

    setCustomer(newCustomer)
    setShowCustomerDialog(false)

    toast({
      title: "Customer Added",
      description: `${newCustomer.name} added to sale.`,
    })
  }

  // Apply discount
  const handleApplyDiscount = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const newDiscount = Number.parseFloat(formData.get("discount"))

    setDiscount(newDiscount)
    setShowDiscountDialog(false)

    toast({
      title: "Discount Applied",
      description: `${newDiscount}% discount applied to sale.`,
    })
  }

  // Clear cart
  const clearCart = () => {
    setCart([])
    setCustomer(null)
    setDiscount(0)
    setAmountPaid("")

    toast({
      title: "Cart Cleared",
      description: "All items have been removed from cart.",
    })
  }

  return (
    <div className="h-full w-full overflow-auto">
      {loading && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="text-center">
            <div className="h-12 w-12 rounded-full border-4 border-primary border-t-transparent mx-auto mb-4 animate-spin" />
            <p className="text-primary font-medium">Loading Point of Sale...</p>
          </div>
        </div>
      )}

      {/* Header with actions */}
      <div className="w-full flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
        <h1 className="text-2xl font-bold">Point of Sale</h1>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowCustomerDialog(true)}
            className="flex items-center gap-2"
          >
            <User className="h-4 w-4" />
            {customer ? customer.name : "Add Customer"}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowDiscountDialog(true)}
            className="flex items-center gap-2"
          >
            <Percent className="h-4 w-4" />
            {discount > 0 ? `${discount}% Discount` : "Add Discount"}
          </Button>
        </div>
      </div>

      {/* Main content */}
      <div className="flex flex-col lg:flex-row gap-4 w-full h-[calc(100vh-150px)]">
        {/* Products Section */}
        <div className="flex-1 h-full overflow-hidden">
          <Card className="h-full overflow-hidden shadow-md border-primary/10">
            <CardHeader className="pb-3 bg-primary/5">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <CardTitle>Products</CardTitle>
                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search products..."
                    className="pl-9"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-4 h-[calc(100%-70px)] overflow-auto">
              <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-thin">
                {categories.map((category) => (
                  <Button
                    key={category.id}
                    variant={activeCategory === category.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setActiveCategory(category.id)}
                    className="flex items-center gap-2 whitespace-nowrap"
                  >
                    {category.icon}
                    <span>{category.name}</span>
                  </Button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-4 mt-4">
                {filteredProducts.map((product) => (
                  <Card key={product.id} className="overflow-hidden h-full border-primary/10 bg-card/50">
                    <CardContent className="p-3 flex flex-col h-full">
                      <div className="flex flex-col items-center">
                        <div className="relative mb-2">
                          <img
                            src={product.image || "/placeholder.svg"}
                            alt={product.name}
                            className="h-24 w-24 object-cover rounded-md"
                          />
                          <Badge
                            className={`absolute -top-2 -right-2 ${
                              product.stock < 5 ? "bg-destructive" : "bg-primary"
                            }`}
                          >
                            {product.stock}
                          </Badge>
                        </div>
                        <h3 className="font-medium text-center">{product.name}</h3>
                        <p className="text-lg font-bold text-primary mt-1 mb-2">${product.price.toFixed(2)}</p>
                        <Button onClick={() => addToCart(product)} className="w-full mt-auto" size="sm">
                          <Plus className="mr-2 h-4 w-4" />
                          Add to Cart
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {filteredProducts.length === 0 && (
                  <div className="col-span-full flex flex-col items-center justify-center py-12">
                    <ShoppingCart className="h-12 w-12 text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">No products found</p>
                    <Button
                      variant="outline"
                      className="mt-4"
                      onClick={() => {
                        setSearchTerm("")
                        setActiveCategory("all")
                      }}
                    >
                      Clear Filters
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Cart Section */}
        <div className="w-full lg:w-96 h-full">
          <Card className="h-full shadow-md border-primary/10 overflow-hidden">
            <CardHeader className="bg-primary/5">
              <CardTitle className="flex items-center">
                <ShoppingCart className="mr-2 h-5 w-5" />
                Cart
                {cart.length > 0 && <Badge className="ml-2 bg-primary">{cart.length}</Badge>}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 h-[calc(100%-70px)] flex flex-col">
              {cart.length === 0 ? (
                <div className="text-center text-muted-foreground py-12 flex-1 flex flex-col items-center justify-center">
                  <ShoppingCart className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <p>Your cart is empty</p>
                  <p className="text-sm">Add products to begin a sale</p>
                </div>
              ) : (
                <ScrollArea className="flex-1 pr-4 mb-4">
                  {cart.map((item) => (
                    <div key={item.id} className="mb-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium">{item.name}</p>
                          <p className="text-sm text-muted-foreground">${item.price.toFixed(2)} each</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFromCart(item.id)}
                          className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="flex items-center mt-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="h-8 w-8 p-0"
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="mx-3 min-w-[2rem] text-center">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="h-8 w-8 p-0"
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                        <span className="ml-auto font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                      <Separator className="my-3" />
                    </div>
                  ))}
                </ScrollArea>
              )}

              <div className="mt-auto space-y-4">
                <div className="flex justify-between font-medium text-lg">
                  <span>Subtotal</span>
                  <span>${calculateTotal().toFixed(2)}</span>
                </div>

                {discount > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Discount ({discount}%)</span>
                    <span className="text-destructive font-medium">-${discountAmount.toFixed(2)}</span>
                  </div>
                )}

                <Separator className="my-2" />

                <div className="flex justify-between">
                  <span className="font-bold">Total</span>
                  <span className="font-bold text-lg text-primary">${total.toFixed(2)}</span>
                </div>

                <Button
                  className="w-full"
                  size="lg"
                  onClick={() => setShowPaymentDialog(true)}
                  disabled={cart.length === 0}
                >
                  <CreditCard className="mr-2 h-5 w-5" />
                  Checkout
                </Button>

                <Button variant="outline" className="w-full" disabled={cart.length === 0} onClick={() => clearCart()}>
                  <Trash2 className="mr-2 h-4 w-4" />
                  Clear Cart
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Payment Dialog */}
      <Dialog open={showPaymentDialog} onOpenChange={setShowPaymentDialog}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Complete Payment</DialogTitle>
            <DialogDescription>Select payment method and enter amount</DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label>Payment Method</Label>
              <div className="flex flex-wrap gap-2">
                {paymentMethods.map((method) => (
                  <Button
                    key={method.id}
                    variant={paymentMethod === method.id ? "default" : "outline"}
                    onClick={() => setPaymentMethod(method.id)}
                  >
                    {method.icon}
                    <span className="ml-2">{method.name}</span>
                  </Button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="amount-paid">Amount Paid</Label>
              <Input
                id="amount-paid"
                type="number"
                step="0.01"
                placeholder="0.00"
                value={amountPaid}
                onChange={(e) => setAmountPaid(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label>Payment Summary</Label>
              <div className="rounded-md border p-4 bg-muted/10">
                <div className="flex justify-between mb-2">
                  <span className="text-muted-foreground">Total Due</span>
                  <span className="font-bold">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-muted-foreground">Amount Paid</span>
                  <span className="font-bold">${amountPaid ? Number.parseFloat(amountPaid).toFixed(2) : "0.00"}</span>
                </div>
                <Separator className="my-2" />
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Change</span>
                  <span className={`font-bold ${change >= 0 ? "text-green-600" : "text-red-500"}`}>
                    ${change >= 0 ? change.toFixed(2) : "0.00"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowPaymentDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handlePayment} disabled={!amountPaid || Number.parseFloat(amountPaid) < total}>
              <Receipt className="mr-2 h-4 w-4" />
              Complete Sale
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Customer Dialog */}
      <Dialog open={showCustomerDialog} onOpenChange={setShowCustomerDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add Customer</DialogTitle>
            <DialogDescription>Add customer details to this sale</DialogDescription>
          </DialogHeader>

          <form onSubmit={handleAddCustomer}>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="customer-name">Name</Label>
                <Input id="customer-name" name="name" placeholder="Customer name" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="customer-phone">Phone</Label>
                <Input id="customer-phone" name="phone" type="tel" placeholder="Customer phone number" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="customer-email">Email</Label>
                <Input id="customer-email" name="email" type="email" placeholder="Customer email address" />
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setShowCustomerDialog(false)}>
                Cancel
              </Button>
              <Button type="submit">
                <UserPlus className="mr-2 h-4 w-4" />
                Add Customer
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Discount Dialog */}
      <Dialog open={showDiscountDialog} onOpenChange={setShowDiscountDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Apply Discount</DialogTitle>
            <DialogDescription>Enter discount percentage for this sale</DialogDescription>
          </DialogHeader>

          <form onSubmit={handleApplyDiscount}>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="discount">Discount (%)</Label>
                <Input id="discount" name="discount" type="number" placeholder="Discount percentage" required />
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setShowDiscountDialog(false)}>
                Cancel
              </Button>
              <Button type="submit">
                <Tag className="mr-2 h-4 w-4" />
                Apply Discount
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
