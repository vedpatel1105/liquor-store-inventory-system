"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useInView } from "framer-motion"

interface AnimatedBarProps {
  value: number
  maxValue?: number
  color?: string
  height?: number
  duration?: number
  delay?: number
  label?: string
  showValue?: boolean
  className?: string
}

export function AnimatedBar({
  value,
  maxValue = 100,
  color = "#4169a8",
  height = 8,
  duration = 0.8,
  delay = 0,
  label,
  showValue = false,
  className,
}: AnimatedBarProps) {
  const barRef = useRef<HTMLDivElement>(null)
  const inView = useInView(barRef, { once: true, amount: 0.5 })
  const [isVisible, setIsVisible] = useState(false)

  const percentage = (value / maxValue) * 100

  useEffect(() => {
    if (inView) {
      const timer = setTimeout(() => {
        setIsVisible(true)
      }, delay * 1000)

      return () => clearTimeout(timer)
    }
  }, [inView, delay])

  return (
    <div ref={barRef} className={`w-full ${className}`}>
      {label && (
        <div className="flex justify-between mb-1 text-sm">
          <span>{label}</span>
          {showValue && <span>{value}</span>}
        </div>
      )}
      <div className="w-full rounded-full bg-gray-200 overflow-hidden" style={{ height: `${height}px` }}>
        <motion.div
          className="h-full rounded-full"
          style={{
            backgroundColor: color,
            width: isVisible ? `${percentage}%` : "0%",
          }}
          initial={{ width: "0%" }}
          animate={{ width: isVisible ? `${percentage}%` : "0%" }}
          transition={{ duration, ease: "easeOut" }}
        />
      </div>
    </div>
  )
}
