"use client"

import type React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { BarChart3, Boxes, Home, ShoppingCart } from "lucide-react"

export function MainNav({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
  const pathname = usePathname()

  const navItems = [
    {
      name: "Dashboard",
      href: "/",
      icon: <Home className="h-4 w-4 mr-2" />,
    },
    {
      name: "Inventory",
      href: "/inventory",
      icon: <Boxes className="h-4 w-4 mr-2" />,
    },
    {
      name: "Point of Sale",
      href: "/pos",
      icon: <ShoppingCart className="h-4 w-4 mr-2" />,
    },
    {
      name: "Reports",
      href: "/reports",
      icon: <BarChart3 className="h-4 w-4 mr-2" />,
    },
  ]

  return (
    <nav className={cn("flex items-center space-x-4 lg:space-x-6", className)} {...props}>
      <Link href="/" className="flex items-center space-x-2">
        <motion.div whileHover={{ rotate: 10 }} className="rounded-full bg-primary p-1">
          <ShoppingCart className="h-6 w-6 text-primary-foreground" />
        </motion.div>
        <span className="font-bold text-xl hidden md:inline-block">LiquorTrack</span>
      </Link>

      <div className="hidden md:flex items-center space-x-4 lg:space-x-6 ml-6">
        {navItems.map((item) => (
          <motion.div key={item.href} whileHover={{ y: -2 }} whileTap={{ y: 0 }}>
            <Link
              href={item.href}
              className={cn(
                "flex items-center text-sm font-medium transition-colors hover:text-primary",
                pathname === item.href ? "text-primary" : "text-muted-foreground",
              )}
            >
              {item.icon}
              {item.name}
              {pathname === item.href && (
                <motion.div
                  className="absolute bottom-0 left-0 h-1 w-full bg-primary"
                  layoutId="navbar-indicator"
                  transition={{ type: "spring", bounce: 0.25 }}
                />
              )}
            </Link>
          </motion.div>
        ))}
      </div>
    </nav>
  )
}
