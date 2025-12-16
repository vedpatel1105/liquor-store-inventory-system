"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { SearchIcon } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export function Search() {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <div className="relative">
      <motion.div
        initial={false}
        animate={{
          width: isExpanded ? 240 : 40,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="relative flex items-center"
      >
        {isExpanded ? (
          <Input type="search" placeholder="Search..." className="pr-8" autoFocus onBlur={() => setIsExpanded(false)} />
        ) : (
          <Button variant="ghost" size="icon" onClick={() => setIsExpanded(true)} className="h-10 w-10 p-0">
            <SearchIcon className="h-4 w-4" />
            <span className="sr-only">Search</span>
          </Button>
        )}
        {isExpanded && <SearchIcon className="absolute right-3 h-4 w-4 text-muted-foreground" />}
      </motion.div>
    </div>
  )
}
