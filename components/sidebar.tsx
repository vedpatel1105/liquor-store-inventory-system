"use client"

import type React from "react"
import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  BarChart,
  Boxes,
  CreditCard,
  FileText,
  Home,
  Menu,
  Settings,
  ShoppingCart,
  Truck,
  X,
  User,
  LogOut,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

type NavItem = {
  id: string
  title: string
  icon: React.ReactNode
  href: string
  notification?: number | null
}

export function Sidebar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [activeItem, setActiveItem] = useState("")

  const navItems: NavItem[] = [
    {
      id: "dashboard",
      title: "Dashboard",
      icon: <Home className="h-5 w-5" />,
      href: "/",
      notification: null,
    },
    {
      id: "inventory",
      title: "Inventory",
      icon: <Boxes className="h-5 w-5" />,
      href: "/inventory",
      notification: 5,
    },
    {
      id: "pos",
      title: "Point of Sale",
      icon: <CreditCard className="h-5 w-5" />,
      href: "/pos",
      notification: null,
    },
    {
      id: "scan",
      title: "Scan Items",
      icon: <ShoppingCart className="h-5 w-5" />,
      href: "/inventory/scan",
      notification: null,
    },
    {
      id: "suppliers",
      title: "Suppliers",
      icon: <Truck className="h-5 w-5" />,
      href: "/suppliers",
      notification: null,
    },
    {
      id: "purchase-orders",
      title: "Purchase Orders",
      icon: <FileText className="h-5 w-5" />,
      href: "/purchase-orders",
      notification: 3,
    },
    {
      id: "reports",
      title: "Reports",
      icon: <BarChart className="h-5 w-5" />,
      href: "/reports",
      notification: null,
    },
    {
      id: "settings",
      title: "Settings",
      icon: <Settings className="h-5 w-5" />,
      href: "/settings",
      notification: null,
    },
  ]

  useEffect(() => {
    if (pathname === "/") {
      setActiveItem("dashboard")
    } else if (pathname === "/inventory") {
      setActiveItem("inventory")
    } else if (pathname === "/inventory/scan") {
      setActiveItem("scan")
    } else if (pathname === "/suppliers") {
      setActiveItem("suppliers")
    } else if (pathname === "/purchase-orders") {
      setActiveItem("purchase-orders")
    } else if (pathname === "/reports") {
      setActiveItem("reports")
    } else if (pathname === "/settings") {
      setActiveItem("settings")
    } else if (pathname === "/pos") {
      setActiveItem("pos")
    }
  }, [pathname])

  return (
    <>
      {/* Mobile menu button */}
      <div className="fixed top-4 left-4 z-50 md:hidden">
        <Button
          variant="outline"
          size="icon"
          onClick={() => setIsOpen(!isOpen)}
          className="bg-primary text-primary-foreground hover:bg-primary/90 border-none shadow-md"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {/* Desktop Sidebar */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-64 bg-background border-r border-border shadow-md",
          "hidden md:block",
        )}
      >
        <div className="flex flex-col h-full">
          <div className="p-6 border-b">
            <h2 className="text-xl font-bold">Liquor Inventory</h2>
            <p className="text-sm text-muted-foreground">Management System</p>
          </div>
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {navItems.map((item) => (
              <div key={item.id} className="relative">
                <Link href={item.href} onClick={() => setActiveItem(item.id)}>
                  <div
                    className={cn(
                      "flex items-center px-3 py-3 rounded-md text-sm font-medium transition-all duration-200",
                      activeItem === item.id
                        ? "bg-primary text-primary-foreground shadow-md"
                        : "hover:bg-muted text-foreground",
                    )}
                  >
                    <span className="mr-3">{item.icon}</span>
                    <span>{item.title}</span>
                    {item.notification !== null && (
                      <Badge className="ml-auto" variant={activeItem === item.id ? "outline" : "default"}>
                        {item.notification}
                      </Badge>
                    )}
                  </div>
                </Link>
                {activeItem === item.id && <div className="absolute left-0 top-0 w-1 h-full bg-primary rounded-full" />}
              </div>
            ))}
          </nav>
          <div className="p-4 border-t">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="w-full flex items-center justify-start p-2">
                  <Avatar className="h-8 w-8 mr-2">
                    <AvatarImage src="/placeholder.svg" alt="Avatar" />
                    <AvatarFallback>A</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col items-start">
                    <p className="text-sm font-medium">Admin User</p>
                    <p className="text-xs text-muted-foreground">admin@liquortrack.com</p>
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar */}
      {isOpen && (
        <>
          <div className="fixed inset-0 z-30 bg-black/50 md:hidden" onClick={() => setIsOpen(false)} />
          <div className="fixed inset-y-0 left-0 z-40 w-[280px] bg-background border-r border-border shadow-xl md:hidden">
            <div className="flex flex-col h-full">
              <div className="p-4 border-b flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold">Liquor Inventory</h2>
                  <p className="text-sm text-muted-foreground">Management System</p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsOpen(false)}
                  className="text-foreground hover:bg-muted"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
              <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                {navItems.map((item) => (
                  <div key={item.id} className="relative">
                    <Link
                      href={item.href}
                      onClick={() => {
                        setActiveItem(item.id)
                        setIsOpen(false)
                      }}
                    >
                      <div
                        className={cn(
                          "flex items-center px-3 py-3 rounded-md text-sm font-medium transition-all duration-200",
                          activeItem === item.id
                            ? "bg-primary text-primary-foreground shadow-md"
                            : "hover:bg-muted text-foreground",
                        )}
                      >
                        <span className="mr-3">{item.icon}</span>
                        <span>{item.title}</span>
                        {item.notification !== null && (
                          <Badge className="ml-auto" variant={activeItem === item.id ? "outline" : "default"}>
                            {item.notification}
                          </Badge>
                        )}
                      </div>
                    </Link>
                    {activeItem === item.id && (
                      <div className="absolute left-0 top-0 w-1 h-full bg-primary rounded-full" />
                    )}
                  </div>
                ))}
              </nav>
              <div className="p-4 border-t">
                <div className="flex items-center">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/placeholder.svg" alt="Avatar" />
                    <AvatarFallback>A</AvatarFallback>
                  </Avatar>
                  <div className="ml-3">
                    <p className="text-sm font-medium">Admin User</p>
                    <p className="text-xs text-muted-foreground">admin@liquortrack.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  )
}
