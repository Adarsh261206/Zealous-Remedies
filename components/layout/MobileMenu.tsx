'use client'

import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { navLinks } from '@/lib/constants/navigation'
import { contactDetails } from '@/lib/constants/contact'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null)

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-brand-deep/50 backdrop-blur-sm lg:hidden"
          />

          {/* Menu Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed bottom-0 right-0 top-20 z-50 w-full max-w-sm overflow-y-auto bg-brand-surface lg:hidden"
          >
            <div className="space-y-2 p-6">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  {link.children ? (
                    <div>
                      <button
                        onClick={() =>
                          setExpandedMenu(
                            expandedMenu === link.label ? null : link.label
                          )
                        }
                        className="transition-base flex w-full items-center justify-between rounded-lg px-4 py-3 font-accent text-lg font-medium text-brand-slate hover:bg-brand-cream hover:text-brand-teal"
                      >
                        {link.label}
                        <ChevronDown
                          className={`h-5 w-5 transition-transform ${
                            expandedMenu === link.label ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence>
                        {expandedMenu === link.label && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="ml-4 mt-2 space-y-1 overflow-hidden"
                          >
                            {link.children.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                onClick={onClose}
                                className="transition-base block rounded-lg px-4 py-2 text-brand-muted hover:bg-brand-cream hover:text-brand-teal"
                              >
                                {child.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className="transition-base block rounded-lg px-4 py-3 font-accent text-lg font-medium text-brand-slate hover:bg-brand-cream hover:text-brand-teal"
                    >
                      {link.label}
                    </Link>
                  )}
                </motion.div>
              ))}

              {/* CTA Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.05 }}
                className="mt-6 space-y-4 border-t border-brand-border pt-6"
              >
                <Link
                  href="/contact"
                  onClick={onClose}
                  className="transition-base block w-full rounded-xl bg-brand-teal px-6 py-3 text-center font-accent font-medium text-white hover:bg-brand-teal-light"
                >
                  Get a Quote
                </Link>
                <div className="space-y-2 text-center">
                  <a
                    href={`tel:${contactDetails.phone.primaryRaw}`}
                    className="block text-brand-muted transition-colors hover:text-brand-teal"
                  >
                    {contactDetails.phone.primary}
                  </a>
                  <a
                    href={`tel:${contactDetails.phone.secondaryRaw}`}
                    className="block text-brand-muted transition-colors hover:text-brand-teal"
                  >
                    {contactDetails.phone.secondary}
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
