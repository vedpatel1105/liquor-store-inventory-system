"use client"

import { Badge } from "@/components/ui/badge"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Barcode, Camera, Check, Plus, Upload, X, ZoomIn } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"

export default function ScanPage() {
  const [barcodeValue, setBarcodeValue] = useState("")
  const [isScanning, setIsScanning] = useState(false)
  const [scannedItems, setScannedItems] = useState([])
  const [scanProgress, setScanProgress] = useState(0)
  const [showProductDialog, setShowProductDialog] = useState(false)
  const [uploadedImage, setUploadedImage] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const videoRef = useRef(null)
  const { toast } = useToast()

  // Simulate barcode scanning with progress
  const startScanning = () => {
    setIsScanning(true)
    setScanProgress(0)

    // Simulate scanning progress
    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 10
      })
    }, 200)

    // Simulate finding a barcode after progress completes
    setTimeout(() => {
      const mockBarcodes = [
        { code: "5901234123457", product: "Johnnie Walker Black Label", category: "Whiskey" },
        { code: "4003994155486", product: "Grey Goose Vodka", category: "Vodka" },
        { code: "8410199074037", product: "Bombay Sapphire Gin", category: "Gin" },
        { code: "7501035010109", product: "Don Julio Tequila", category: "Tequila" },
        { code: "8716800996341", product: "Heineken Beer 6-Pack", category: "Beer" },
      ]
      const randomBarcode = mockBarcodes[Math.floor(Math.random() * mockBarcodes.length)]
      setBarcodeValue(randomBarcode.code)
      addScannedItem(randomBarcode.code, randomBarcode.product, randomBarcode.category)
      setIsScanning(false)
      clearInterval(interval)
      setScanProgress(100)

      toast({
        title: "Product Scanned",
        description: `${randomBarcode.product} (${randomBarcode.code}) has been added to inventory`,
      })
    }, 2000)
  }

  const stopScanning = () => {
    setIsScanning(false)
    setScanProgress(0)
  }

  const addScannedItem = (code, name, category = "Unknown") => {
    const newItem = {
      id: Date.now(),
      code,
      name,
      category,
      quantity: Number.parseInt(quantity),
      timestamp: new Date().toLocaleTimeString(),
    }
    setScannedItems((prev) => [newItem, ...prev])
  }

  const handleManualEntry = (e) => {
    e.preventDefault()
    if (barcodeValue.trim()) {
      addScannedItem(barcodeValue, "Manually Added Product")
      toast({
        title: "Product Added",
        description: `Product with barcode ${barcodeValue} has been added to inventory`,
      })
      setBarcodeValue("")
      setQuantity(1)
    }
  }

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setUploadedImage(event.target.result)
        // Simulate barcode detection from image
        setTimeout(() => {
          const mockBarcodes = [
            { code: "7312040017041", product: "Absolut Vodka", category: "Vodka" },
            { code: "5000267023656", product: "Baileys Irish Cream", category: "Liqueur" },
          ]
          const randomBarcode = mockBarcodes[Math.floor(Math.random() * mockBarcodes.length)]
          setBarcodeValue(randomBarcode.code)
          toast({
            title: "Barcode Detected",
            description: `Found barcode: ${randomBarcode.code} (${randomBarcode.product})`,
          })
        }, 1500)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleAddProduct = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const productName = formData.get("productName")
    const category = formData.get("category")

    addScannedItem(barcodeValue, productName, category)
    setShowProductDialog(false)
    toast({
      title: "Product Added",
      description: `${productName} has been added to inventory`,
    })
  }

  const handleDeleteScannedItem = (id) => {
    setScannedItems((prev) => prev.filter((item) => item.id !== id))
    toast({
      title: "Item Removed",
      description: "The scanned item has been removed",
    })
  }

  // Simulate camera effect
  useEffect(() => {
    if (isScanning) {
      const scanLine = document.querySelector(".scan-line")
      if (scanLine) {
        scanLine.style.animation = "scanAnimation 2s infinite"
      }
    }
  }, [isScanning])

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Barcode Scanning</h2>
        <Button onClick={() => window.history.back()}>Back to Inventory</Button>
      </div>

      <Tabs defaultValue="camera" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="camera">
            <Camera className="mr-2 h-4 w-4" />
            Camera Scan
          </TabsTrigger>
          <TabsTrigger value="manual">
            <Barcode className="mr-2 h-4 w-4" />
            Manual Entry
          </TabsTrigger>
          <TabsTrigger value="upload">
            <Upload className="mr-2 h-4 w-4" />
            Upload Barcode
          </TabsTrigger>
        </TabsList>

        <TabsContent value="camera" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Scan Barcode</CardTitle>
                <CardDescription>Point the camera at a product barcode to scan</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative aspect-video overflow-hidden rounded-lg border bg-muted">
                  {isScanning ? (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="h-32 w-32 animate-pulse rounded-full bg-primary/20"></div>
                      <div className="absolute h-1 w-full bg-primary scan-line"></div>
                      <div className="absolute inset-0 border-2 border-primary/50 rounded-lg"></div>
                      <div className="absolute top-2 left-2 bg-primary/10 backdrop-blur-sm rounded px-2 py-1 text-xs">
                        Scanning...
                      </div>
                    </div>
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <div className="text-center">
                        <Camera className="mx-auto h-10 w-10 text-muted-foreground" />
                        <p className="mt-2 text-sm text-muted-foreground">Camera preview will appear here</p>
                        <p className="text-xs text-muted-foreground">Click "Start Scanning" to begin</p>
                      </div>
                    </div>
                  )}
                  <video
                    ref={videoRef}
                    className="h-full w-full object-cover"
                    style={{ display: "none" }} // Hidden in demo
                  />
                </div>
                {isScanning && (
                  <div className="mt-4">
                    <Progress value={scanProgress} className="h-2" />
                    <p className="mt-1 text-xs text-center text-muted-foreground">
                      {scanProgress < 100 ? "Scanning for barcodes..." : "Barcode detected!"}
                    </p>
                  </div>
                )}
              </CardContent>
              <CardFooter className="flex justify-between">
                {isScanning ? (
                  <Button variant="destructive" onClick={stopScanning}>
                    Stop Scanning
                  </Button>
                ) : (
                  <Button onClick={startScanning}>Start Scanning</Button>
                )}
                <div className="flex items-center space-x-2">
                  <Label htmlFor="camera-quantity" className="text-sm">
                    Quantity:
                  </Label>
                  <Input
                    id="camera-quantity"
                    type="number"
                    className="w-20"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                  />
                </div>
              </CardFooter>
            </Card>

            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Scan Result</CardTitle>
                <CardDescription>Last scanned barcode information</CardDescription>
              </CardHeader>
              <CardContent>
                {barcodeValue ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-center p-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold">{barcodeValue}</div>
                        <div className="mt-2 flex justify-center">
                          {/* Simulated barcode image */}
                          <div className="h-16 w-64 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 flex items-end justify-center pb-1">
                            <div className="flex h-12 items-end space-x-[2px]">
                              {Array.from({ length: 30 }).map((_, i) => (
                                <div
                                  key={i}
                                  className="w-[2px] bg-black"
                                  style={{ height: `${Math.random() * 100}%` }}
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <Alert className="bg-green-50">
                      <Check className="h-4 w-4 text-green-600" />
                      <AlertTitle>Product Found</AlertTitle>
                      <AlertDescription>Product has been identified and added to inventory.</AlertDescription>
                    </Alert>

                    <div className="flex justify-between">
                      <Button
                        variant="outline"
                        onClick={() => {
                          setBarcodeValue("")
                          setQuantity(1)
                        }}
                      >
                        Clear
                      </Button>
                      <Dialog open={showProductDialog} onOpenChange={setShowProductDialog}>
                        <DialogTrigger asChild>
                          <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Add Custom Product
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Add Custom Product</DialogTitle>
                            <DialogDescription>Add details for this barcode.</DialogDescription>
                          </DialogHeader>
                          <form onSubmit={handleAddProduct} className="space-y-4 py-4">
                            <div className="space-y-2">
                              <Label>Barcode</Label>
                              <div className="rounded-md border p-3 bg-muted/20">{barcodeValue}</div>
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="productName">Product Name</Label>
                              <Input id="productName" name="productName" placeholder="Enter product name" required />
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
                            <div className="space-y-2">
                              <Label htmlFor="custom-quantity">Quantity</Label>
                              <Input
                                id="custom-quantity"
                                name="quantity"
                                type="number"
                                defaultValue={quantity}
                                min="1"
                              />
                            </div>
                            <DialogFooter>
                              <Button type="submit">Add Product</Button>
                            </DialogFooter>
                          </form>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                ) : (
                  <div className="flex h-[200px] items-center justify-center rounded-md border border-dashed">
                    <div className="text-center">
                      <Barcode className="mx-auto h-10 w-10 text-muted-foreground" />
                      <p className="mt-2 text-sm text-muted-foreground">No barcode scanned yet</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="manual" className="space-y-4">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Manual Barcode Entry</CardTitle>
              <CardDescription>Enter the barcode number manually</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleManualEntry} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="barcode">Barcode Number</Label>
                  <Input
                    id="barcode"
                    placeholder="Enter barcode number..."
                    value={barcodeValue}
                    onChange={(e) => setBarcodeValue(e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="manual-quantity">Quantity</Label>
                    <Input
                      id="manual-quantity"
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      min="1"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="product-type">Product Type</Label>
                    <Select defaultValue="Whiskey">
                      <SelectTrigger id="product-type">
                        <SelectValue placeholder="Select type" />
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
                <Button type="submit" className="w-full">
                  Add to Inventory
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="upload" className="space-y-4">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Upload Barcode Image</CardTitle>
              <CardDescription>Upload an image of a barcode to scan</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center justify-center space-y-4">
                <div className="relative flex h-[200px] w-full items-center justify-center rounded-md border border-dashed">
                  {uploadedImage ? (
                    <div className="relative h-full w-full">
                      <img
                        src={uploadedImage || "/placeholder.svg"}
                        alt="Uploaded barcode"
                        className="h-full w-full object-contain p-2"
                      />
                      <Button
                        variant="outline"
                        size="icon"
                        className="absolute right-2 top-2 h-8 w-8 rounded-full bg-white"
                        onClick={() => setUploadedImage(null)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        className="absolute left-2 top-2 h-8 w-8 rounded-full bg-white"
                      >
                        <ZoomIn className="h-4 w-4" />
                      </Button>
                      {barcodeValue && (
                        <div className="absolute bottom-2 left-2 right-2 bg-white/80 backdrop-blur-sm p-2 rounded text-center">
                          <p className="text-sm font-medium">Detected: {barcodeValue}</p>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="text-center">
                      <Upload className="mx-auto h-10 w-10 text-muted-foreground" />
                      <p className="mt-2 text-sm text-muted-foreground">Drag and drop or click to upload</p>
                      <input
                        type="file"
                        accept="image/*"
                        className="absolute inset-0 cursor-pointer opacity-0"
                        onChange={handleImageUpload}
                      />
                    </div>
                  )}
                </div>
                <div className="grid w-full grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="upload-quantity">Quantity</Label>
                    <Input
                      id="upload-quantity"
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      min="1"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="upload-product-type">Product Type</Label>
                    <Select defaultValue="Whiskey">
                      <SelectTrigger id="upload-product-type">
                        <SelectValue placeholder="Select type" />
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
                <Button
                  className="w-full"
                  disabled={!uploadedImage || !barcodeValue}
                  onClick={() => {
                    if (barcodeValue) {
                      addScannedItem(barcodeValue, "Uploaded Product")
                      toast({
                        title: "Product Added",
                        description: `Product with barcode ${barcodeValue} has been added to inventory`,
                      })
                      setBarcodeValue("")
                      setUploadedImage(null)
                      setQuantity(1)
                    }
                  }}
                >
                  Add to Inventory
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Card className="glass-card">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recently Scanned Items</CardTitle>
            <CardDescription>History of recently scanned products</CardDescription>
          </div>
          {scannedItems.length > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                toast({
                  title: "Inventory Updated",
                  description: `${scannedItems.length} items have been added to inventory.`,
                })
                setScannedItems([])
              }}
            >
              Update Inventory
            </Button>
          )}
        </CardHeader>
        <CardContent>
          {scannedItems.length > 0 ? (
            <div className="space-y-4">
              {scannedItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-lg border p-3 bg-white/40 backdrop-blur-sm"
                >
                  <div className="space-y-1">
                    <div className="flex items-center">
                      <p className="font-medium">{item.name}</p>
                      <Badge className="ml-2">{item.category}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {item.quantity} x {item.code} - {item.timestamp}
                    </p>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => handleDeleteScannedItem(item.id)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex h-[100px] items-center justify-center rounded-md border border-dashed">
              <div className="text-center">
                <Barcode className="mx-auto h-10 w-10 text-muted-foreground" />
                <p className="mt-2 text-sm text-muted-foreground">No items scanned yet</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
