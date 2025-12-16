"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useInView, useSpring, useTransform } from "framer-motion"

interface AnimatedCounterProps {
  from: number
  to: number
  duration?: number
  delay?: number
  formatter?: (value: number) => string
  className?: string
}

export function AnimatedCounter({
  from,
  to,
  duration = 1,
  delay = 0,
  formatter = (value) => value.toFixed(0),
  className,
}: AnimatedCounterProps) {
  const nodeRef = useRef<HTMLSpanElement>(null)
  const inView = useInView(nodeRef, { once: true, amount: 0.5 })
  const [hasAnimated, setHasAnimated] = useState(false)

  const springValue = useSpring(from, {
    stiffness: 50,
    damping: 20,
    duration,
  })

  const displayValue = useTransform(springValue, (latest) => formatter(latest))

  useEffect(() => {
    if (inView && !hasAnimated) {
      setTimeout(() => {
        springValue.set(to)
        setHasAnimated(true)
      }, delay * 1000)
    }
  }, [inView, to, springValue, delay, hasAnimated])

  return (
    <motion.span ref={nodeRef} className={className}>
      {displayValue}
    </motion.span>
  )
}
