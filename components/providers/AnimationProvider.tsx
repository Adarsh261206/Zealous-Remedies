'use client'

import { ReactNode, useEffect } from 'react'

interface AnimationProviderProps {
  children: ReactNode
}

/**
 * AnimationProvider Component
 *
 * @description Initializes GSAP ScrollTrigger and sets up global scroll animations.
 * Respects prefers-reduced-motion user preference.
 * Uses dynamic imports to prevent SSR issues.
 */
export default function AnimationProvider({
  children,
}: AnimationProviderProps) {
  useEffect(() => {
    // Only runs in browser, never on server
    const initGSAP = async () => {
      // Check if user prefers reduced motion
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches

      if (prefersReducedMotion) {
        // Skip all scroll animations for users who prefer reduced motion
        return
      }

      // Dynamic imports to prevent SSR issues
      const { gsap } = await import('gsap')
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')

      // Register GSAP plugins
      gsap.registerPlugin(ScrollTrigger)

      // 1. SECTION FADE-UP - applies to all elements with "scroll-reveal" class
      const scrollRevealElements = document.querySelectorAll('.scroll-reveal')

      scrollRevealElements.forEach((element) => {
        gsap.fromTo(
          element,
          {
            y: 60,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        )
      })

      // 2. STAT COUNTER - triggers CounterAnimation when in viewport
      const statCounters = document.querySelectorAll('.stat-counter')

      statCounters.forEach((counter) => {
        ScrollTrigger.create({
          trigger: counter,
          start: 'top 80%',
          once: true,
          onEnter: () => {
            counter.classList.add('animate-counter')
          },
        })
      })

      // 3. PARALLAX HERO IMAGE
      const heroImage = document.querySelector('.hero-parallax-image')

      if (heroImage) {
        gsap.to(heroImage, {
          y: -60,
          ease: 'none',
          scrollTrigger: {
            trigger: heroImage,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }

      // 4. CERTIFICATION CARDS - fly in from bottom with stagger
      const certCards = document.querySelectorAll('.cert-card')

      if (certCards.length > 0) {
        gsap.fromTo(
          certCards,
          {
            y: 80,
            opacity: 0,
            scale: 0.9,
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.15,
            scrollTrigger: {
              trigger: certCards[0],
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        )
      }

      // 5. PRODUCT CARDS EDITORIAL GRID
      const largeProductCard = document.querySelector('.product-card-large')
      const smallProductCards = document.querySelectorAll('.product-card-small')

      if (largeProductCard) {
        gsap.fromTo(
          largeProductCard,
          { x: -60, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: largeProductCard,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        )
      }

      if (smallProductCards.length > 0) {
        gsap.fromTo(
          smallProductCards,
          { x: 60, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.15,
            scrollTrigger: {
              trigger: smallProductCards[0],
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        )
      }

      // 6. PROCESS TIMELINE - sequential reveal with scrub
      const processSteps = document.querySelectorAll('.process-step')

      if (processSteps.length > 0) {
        processSteps.forEach((step) => {
          gsap.fromTo(
            step,
            {
              opacity: 0,
              x: -40,
            },
            {
              opacity: 1,
              x: 0,
              duration: 0.6,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: step,
                start: 'top 75%',
                toggleActions: 'play none none none',
              },
            }
          )
        })
      }
    }

    initGSAP()

    // Cleanup function
    return () => {
      // Dynamic require for cleanup
      if (typeof window !== 'undefined') {
        import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
          ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
        })
      }
    }
  }, [])

  return <>{children}</>
}
