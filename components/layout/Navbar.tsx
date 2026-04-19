'use client'

import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import {
  Menu,
  X,
  Phone,
  ChevronDown,
  Pill,
  Package,
  Sparkles,
  Activity,
  Heart,
  Star,
} from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { navLinks } from '@/lib/constants/navigation'
import { contactDetails } from '@/lib/constants/contact'
import MobileMenu from './MobileMenu'

// Product dropdown items
const productDropdownItems = [
  {
    name: 'Tablets & Capsules',
    href: '/products/tablets-capsules',
    description: 'Solid dosage forms with precision compression',
    icon: Pill,
  },
  {
    name: 'Sachets & Protein Powders',
    href: '/products/sachets-powders',
    description: 'Custom formulated powder solutions',
    icon: Package,
  },
  {
    name: 'Effervescent Products',
    href: '/products/effervescents',
    description: 'Fast-dissolving effervescent formulations',
    icon: Sparkles,
  },
]

// Segment dropdown items
const segmentDropdownItems = [
  {
    name: 'Ortho',
    href: '/segments/ortho',
    description: 'Bone & joint health solutions',
    icon: Activity,
    color: '#0D7377',
  },
  {
    name: 'Gynec',
    href: '/segments/gynec',
    description: "Women's health & wellness",
    icon: Heart,
    color: '#9B59B6',
  },
  {
    name: 'Derma',
    href: '/segments/derma',
    description: 'Skin health & beauty nutrition',
    icon: Sparkles,
    color: '#E67E22',
  },
  {
    name: 'Beautician',
    href: '/segments/beautician',
    description: 'Professional beauty supplements',
    icon: Star,
    color: '#C9A84C',
  },
]

// NavLink component with hover line effect
function NavLink({
  href,
  children,
  scrolled,
}: {
  href: string
  children: React.ReactNode
  scrolled?: boolean
}) {
  const baseColor = scrolled ? 'rgba(255,255,255,0.5)' : 'rgba(10,22,40,0.5)'
  const hoverColor = scrolled ? 'rgba(255,255,255,0.9)' : 'rgba(10,22,40,0.9)'
  
  return (
    <Link
      href={href}
      className="group relative whitespace-nowrap px-2.5 py-1.5 text-sm font-normal transition-colors duration-300"
      style={{ color: baseColor }}
      onMouseEnter={(e) => {
        e.currentTarget.style.color = hoverColor
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.color = baseColor
      }}
    >
      {children}
      {/* Hover line that grows from left */}
      <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-brand-teal transition-all duration-200 ease-out group-hover:w-full" />
    </Link>
  )
}

export default function Navbar() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    setMobileMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <>
      <nav
        style={{
          position: 'sticky',
          left: 0,
          right: 0,
          top: 0,
          zIndex: 9998,
          background: scrolled
            ? 'rgba(10,22,40,0.95)'
            : '#F0EDE6',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled
            ? '1px solid rgba(255,255,255,0.06)'
            : '1px solid transparent',
          transition: 'background 0.3s ease, border-color 0.3s ease',
        }}
      >
        <div className="mx-auto flex h-16 max-w-[1280px] items-center px-6">
          {/* Logo */}
          <div className="mr-8 flex-shrink-0">
            <Link href="/" className="flex items-center">
              <span
                className="font-display text-lg font-bold"
                style={{ color: scrolled ? '#FFFFFF' : '#0A1628' }}
              >
                <span className="text-brand-teal">Z</span>ealous Remedies
              </span>
            </Link>
          </div>

          {/* Desktop Navigation - Center */}
          <div className="hidden flex-1 items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isProducts = link.label === 'Products'
              const isSegments = link.label === 'Segments'
              const hasDropdown = isProducts || isSegments
              const baseColor = scrolled ? 'rgba(255,255,255,0.5)' : 'rgba(10,22,40,0.5)'
              const hoverColor = scrolled ? 'rgba(255,255,255,0.9)' : 'rgba(10,22,40,0.9)'

              return (
                <div
                  key={link.href}
                  className="relative"
                  style={{ zIndex: hasDropdown ? 10000 : 'auto' }}
                  onMouseEnter={() =>
                    hasDropdown && setActiveDropdown(link.label)
                  }
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  {hasDropdown ? (
                    <>
                      <button
                        className="group relative flex items-center gap-1 whitespace-nowrap px-2.5 py-1.5 text-sm font-normal transition-colors duration-300"
                        style={{ color: baseColor }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.color = hoverColor
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.color = baseColor
                        }}
                      >
                        {link.label}
                        <ChevronDown
                          size={14}
                          className={`transition-transform duration-200 ${
                            activeDropdown === link.label
                              ? 'rotate-180'
                              : 'rotate-0'
                          }`}
                        />
                        {/* Hover line */}
                        <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-brand-teal transition-all duration-200 ease-out group-hover:w-full" />
                      </button>

                      {/* Invisible bridge to prevent hover break */}
                      <div className="absolute left-0 top-full h-2 w-full bg-transparent" />

                      {/* Dropdown Panel */}
                      <AnimatePresence mode="wait">
                        {activeDropdown === link.label && (
                          <motion.div
                            initial={{ opacity: 0, y: 8, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 8, scale: 0.96 }}
                            transition={{ 
                              duration: 0.2, 
                              ease: [0.16, 1, 0.3, 1]
                            }}
                            className="absolute left-0 top-full overflow-hidden rounded-2xl border bg-white"
                            style={{ 
                              zIndex: 10001,
                              marginTop: '12px',
                              minWidth: '320px',
                              borderColor: 'rgba(13, 115, 119, 0.08)',
                              boxShadow: '0 24px 48px -12px rgba(10, 22, 40, 0.18), 0 0 0 1px rgba(13, 115, 119, 0.06)',
                            }}
                            onMouseEnter={() => setActiveDropdown(link.label)}
                            onMouseLeave={() => setActiveDropdown(null)}
                          >
                            {/* Dropdown Header */}
                            <div 
                              style={{
                                padding: '16px 20px 12px',
                                borderBottom: '1px solid rgba(13, 115, 119, 0.06)',
                                background: 'linear-gradient(180deg, rgba(13, 115, 119, 0.02) 0%, transparent 100%)'
                              }}
                            >
                              <div style={{ 
                                fontSize: '11px', 
                                fontWeight: 600, 
                                letterSpacing: '0.08em',
                                textTransform: 'uppercase',
                                color: '#0D7377'
                              }}>
                                {isProducts && 'Our Products'}
                                {isSegments && 'Healthcare Segments'}
                              </div>
                            </div>

                            {/* Dropdown Items */}
                            <div className="p-2">
                              {isProducts &&
                                productDropdownItems.map((item, idx) => (
                                  <motion.div
                                    key={item.href}
                                    initial={{ opacity: 0, x: -8 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.05 }}
                                  >
                                    <Link
                                      href={item.href}
                                      className="group flex items-start gap-4 rounded-xl p-4 transition-all duration-300"
                                      style={{
                                        background: 'transparent',
                                      }}
                                      onMouseEnter={(e) => {
                                        e.currentTarget.style.background = 'linear-gradient(135deg, rgba(13, 115, 119, 0.04) 0%, rgba(13, 115, 119, 0.02) 100%)'
                                        e.currentTarget.style.transform = 'translateX(4px)'
                                      }}
                                      onMouseLeave={(e) => {
                                        e.currentTarget.style.background = 'transparent'
                                        e.currentTarget.style.transform = 'translateX(0)'
                                      }}
                                    >
                                      <div 
                                        className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl transition-all duration-300"
                                        style={{
                                          background: 'linear-gradient(135deg, rgba(13, 115, 119, 0.08) 0%, rgba(13, 115, 119, 0.04) 100%)',
                                          boxShadow: '0 2px 8px rgba(13, 115, 119, 0.08)'
                                        }}
                                      >
                                        <item.icon
                                          size={18}
                                          className="text-brand-teal transition-transform duration-300 group-hover:scale-110"
                                          strokeWidth={2.5}
                                        />
                                      </div>
                                      <div className="flex-1 pt-0.5">
                                        <div className="font-body text-[15px] font-semibold leading-tight text-brand-slate transition-colors duration-300 group-hover:text-brand-teal">
                                          {item.name}
                                        </div>
                                        <div className="font-body mt-1.5 text-[13px] leading-relaxed text-brand-muted">
                                          {item.description}
                                        </div>
                                      </div>
                                    </Link>
                                  </motion.div>
                                ))}

                              {isSegments &&
                                segmentDropdownItems.map((item, idx) => (
                                  <motion.div
                                    key={item.href}
                                    initial={{ opacity: 0, x: -8 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.05 }}
                                  >
                                    <Link
                                      href={item.href}
                                      className="group flex items-start gap-4 rounded-xl p-4 transition-all duration-300"
                                      style={{
                                        background: 'transparent',
                                      }}
                                      onMouseEnter={(e) => {
                                        e.currentTarget.style.background = `linear-gradient(135deg, ${item.color}08 0%, ${item.color}04 100%)`
                                        e.currentTarget.style.transform = 'translateX(4px)'
                                      }}
                                      onMouseLeave={(e) => {
                                        e.currentTarget.style.background = 'transparent'
                                        e.currentTarget.style.transform = 'translateX(0)'
                                      }}
                                    >
                                      <div 
                                        className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl transition-all duration-300"
                                        style={{
                                          background: `linear-gradient(135deg, ${item.color}12 0%, ${item.color}06 100%)`,
                                          boxShadow: `0 2px 8px ${item.color}15`
                                        }}
                                      >
                                        <item.icon
                                          size={18}
                                          style={{ color: item.color }}
                                          strokeWidth={2.5}
                                          className="transition-transform duration-300 group-hover:scale-110"
                                        />
                                      </div>
                                      <div className="flex-1 pt-0.5">
                                        <div 
                                          className="font-body text-[15px] font-semibold leading-tight transition-colors duration-300"
                                          style={{ color: '#334155' }}
                                          onMouseEnter={(e) => {
                                            e.currentTarget.style.color = item.color
                                          }}
                                          onMouseLeave={(e) => {
                                            e.currentTarget.style.color = '#334155'
                                          }}
                                        >
                                          {item.name}
                                        </div>
                                        <div className="font-body mt-1.5 text-[13px] leading-relaxed text-brand-muted">
                                          {item.description}
                                        </div>
                                      </div>
                                    </Link>
                                  </motion.div>
                                ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <NavLink href={link.href} scrolled={scrolled}>{link.label}</NavLink>
                  )}
                </div>
              )
            })}
          </div>

          {/* Tablet Navigation (768px-1023px) - Show only Products and Contact */}
          <div className="hidden flex-1 items-center justify-center gap-1 md:flex lg:hidden">
            <NavLink href="/products" scrolled={scrolled}>Products</NavLink>
            <NavLink href="/contact" scrolled={scrolled}>Contact</NavLink>
          </div>

          {/* Right Section - Phone & CTA */}
          <div className="hidden flex-shrink-0 items-center gap-3 lg:flex">
            {/* Phone Number - hidden below 1024px */}
            <a
              href={`tel:${contactDetails.phone.primaryRaw}`}
              className="hidden items-center gap-2 text-sm transition-colors duration-300 xl:flex"
              style={{ color: scrolled ? 'rgba(255,255,255,0.3)' : 'rgba(10,22,40,0.3)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = scrolled ? 'rgba(255,255,255,0.7)' : 'rgba(10,22,40,0.7)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = scrolled ? 'rgba(255,255,255,0.3)' : 'rgba(10,22,40,0.3)'
              }}
            >
              <Phone className="h-4 w-4" />
              {contactDetails.phone.primary}
            </a>

            {/* CTA Button */}
            <Link
              href="/contact"
              className="whitespace-nowrap rounded-lg px-5 py-2.5 text-sm font-medium text-white transition-all duration-300"
              style={{ background: '#0D7377' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#14A5A9'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#0D7377'
              }}
            >
              Get a Quote
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="ml-auto p-2 transition-colors lg:hidden"
            style={{ color: scrolled ? '#FFFFFF' : '#0A1628' }}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  )
}
