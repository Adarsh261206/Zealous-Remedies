'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/**
 * PageLoader Component
 *
 * @description Full-screen loading animation with Zealous Remedies wordmark.
 * Shows on first page load only, not on navigation.
 * Letters of "Zealous" fade in one by one, then "Remedies" fades in,
 * followed by a teal line growing beneath.
 */
export default function PageLoader() {
  const [isLoading, setIsLoading] = useState(true)
  const [hasLoaded, setHasLoaded] = useState(false)

  useEffect(() => {
    // Check if page has already loaded once
    const hasLoadedBefore = sessionStorage.getItem('hasLoaded')

    if (hasLoadedBefore) {
      setIsLoading(false)
      return
    }

    // Wait for page to be ready
    const timer = setTimeout(() => {
      setIsLoading(false)
      sessionStorage.setItem('hasLoaded', 'true')
      setHasLoaded(true)
    }, 2500) // Total animation time

    return () => clearTimeout(timer)
  }, [])

  // Don't show loader if already loaded in this session
  if (hasLoaded && !isLoading) {
    return null
  }

  const zealousLetters = 'ZEALOUS'.split('')

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-brand-cream"
        >
          <div className="text-center">
            {/* Zealous - letter by letter */}
            <div className="mb-2 flex items-center justify-center gap-1">
              {zealousLetters.map((letter, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{
                    duration: 0.3,
                    delay: index * 0.08,
                    ease: 'easeOut',
                  }}
                  className="font-display text-5xl font-bold text-brand-deep md:text-6xl"
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            {/* Remedies - all at once */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: 0.4,
                delay: zealousLetters.length * 0.08 + 0.2,
                ease: 'easeOut',
              }}
              className="mb-6 font-display text-3xl font-normal text-brand-slate md:text-4xl"
            >
              REMEDIES
            </motion.div>

            {/* Teal line growing beneath */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{
                duration: 0.6,
                delay: zealousLetters.length * 0.08 + 0.6,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mx-auto h-0.5 bg-brand-teal"
              style={{ maxWidth: '200px' }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
