'use client'

import { useMemo, type ElementType, type ReactNode } from 'react'
import { motion, useReducedMotion, type Variants } from 'motion/react'

type RevealProps = {
  children: ReactNode
  as?: ElementType
  className?: string
  /** Stagger delay in milliseconds */
  delay?: number
}

/**
 * Fades and lifts its children into view once when they enter the viewport,
 * powered by Framer Motion. Automatically flattens the animation when the
 * user prefers reduced motion.
 */
export function Reveal({ children, as = 'div', className, delay = 0 }: RevealProps) {
  const reduceMotion = useReducedMotion()
  // Build the motion component once per tag so it is not recreated on re-render.
  const MotionTag = useMemo(() => motion.create(as as ElementType), [as])

  const variants: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.7,
        delay: reduceMotion ? 0 : delay / 1000,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }

  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2, margin: '0px 0px -60px 0px' }}
    >
      {children}
    </MotionTag>
  )
}
