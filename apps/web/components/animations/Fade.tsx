"use client"

import { useRevealInView } from "@/components/layout/intro/introState"
import { motion } from "motion/react"
import { PropsWithChildren, useRef } from "react"

type FadeProps = PropsWithChildren<{
    className?: string
    duration?: number
    delay?: number
    threshold?: number
    once?: boolean
}>
const Fade = ({ children, className = "", duration = 1, delay = 0, threshold = 0.2, once = true }: FadeProps) => {
    const ref = useRef(null)
    // Waits for the first-load intro to lift, so on-screen content fades in as it is revealed.
    const isInView = useRevealInView(ref, { once, amount: threshold })
    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
            transition={{ duration, delay, ease: [0.4, 0, 0.2, 1] }}
            className={className}
        >
            {children}
        </motion.div>
    )
}

export default Fade