'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { CheckCircle, X, Loader2, AlertCircle } from 'lucide-react'
import {
  contactSchema,
  type ContactFormData,
} from '@/lib/validations/contactSchema'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import { motion, AnimatePresence } from 'framer-motion'

const productOptions = [
  { value: 'tablets-capsules', label: 'Tablets & Capsules' },
  { value: 'sachets-powders', label: 'Sachets & Protein Powders' },
  { value: 'effervescents', label: 'Effervescent Products' },
  { value: 'multiple', label: 'Multiple Products' },
  { value: 'not-sure', label: 'Not Sure Yet' },
]

const segmentOptions = [
  { value: 'ortho', label: 'Orthopedic' },
  { value: 'gynec', label: 'Gynecology' },
  { value: 'derma', label: 'Dermatology' },
  { value: 'beautician', label: 'Beautician' },
  { value: 'multiple', label: 'Multiple Segments' },
  { value: 'other', label: 'Other' },
]

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<
    'idle' | 'success' | 'error'
  >('idle')
  const [submittedData, setSubmittedData] = useState<ContactFormData | null>(
    null
  )

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    mode: 'onBlur', // Validate on blur for real-time feel
  })

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        setSubmitStatus('success')
        setSubmittedData(data)
        reset()
      } else {
        setSubmitStatus('error')
      }
    } catch (error) {
      console.error('Form submission error:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleStartAnother = () => {
    setSubmitStatus('idle')
    setSubmittedData(null)
  }

  // Success State
  if (submitStatus === 'success' && submittedData) {
    return (
      <Card className="py-12 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', duration: 0.5 }}
        >
          <CheckCircle className="mx-auto mb-6 h-16 w-16 text-green-600" />
        </motion.div>

        <h3 className="mb-4 font-display text-3xl font-bold text-brand-deep">
          Enquiry Received!
        </h3>

        <p className="mx-auto mb-8 max-w-md text-base text-brand-slate">
          Thank you, {submittedData.fullName}. Our team will contact you at{' '}
          <span className="font-medium text-brand-teal">
            {submittedData.email}
          </span>{' '}
          within 24 business hours.
        </p>

        <button
          onClick={handleStartAnother}
          className="font-accent font-medium text-brand-teal hover:underline"
        >
          Start another enquiry
        </button>
      </Card>
    )
  }

  return (
    <Card>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Error Banner */}
        <AnimatePresence>
          {submitStatus === 'error' && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4"
            >
              <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-600" />
              <div className="text-sm text-red-800">
                <p className="mb-1 font-medium">Something went wrong</p>
                <p>
                  Please call us directly at{' '}
                  <a href="tel:+918433620131" className="font-medium underline">
                    +91 84336 20131
                  </a>{' '}
                  or email us at{' '}
                  <a
                    href="mailto:zealousremedies2003@gmail.com"
                    className="font-medium underline"
                  >
                    zealousremedies2003@gmail.com
                  </a>
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Full Name */}
        <div>
          <label
            htmlFor="fullName"
            className="mb-2 block font-accent text-sm font-medium text-brand-slate"
          >
            Full Name *
          </label>
          <input
            {...register('fullName')}
            type="text"
            id="fullName"
            disabled={isSubmitting}
            className="transition-base w-full rounded-lg border border-brand-border px-4 py-3 outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20 disabled:cursor-not-allowed disabled:opacity-50"
            placeholder="John Doe"
          />
          <AnimatePresence>
            {errors.fullName && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-1.5 flex items-center gap-1 text-xs text-red-600"
              >
                <X className="h-3 w-3" />
                {errors.fullName.message}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Company Name */}
        <div>
          <label
            htmlFor="companyName"
            className="mb-2 block font-accent text-sm font-medium text-brand-slate"
          >
            Company Name *
          </label>
          <input
            {...register('companyName')}
            type="text"
            id="companyName"
            disabled={isSubmitting}
            className="transition-base w-full rounded-lg border border-brand-border px-4 py-3 outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20 disabled:cursor-not-allowed disabled:opacity-50"
            placeholder="Your Company Pvt Ltd"
          />
          <AnimatePresence>
            {errors.companyName && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-1.5 flex items-center gap-1 text-xs text-red-600"
              >
                <X className="h-3 w-3" />
                {errors.companyName.message}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="mb-2 block font-accent text-sm font-medium text-brand-slate"
          >
            Email Address *
          </label>
          <input
            {...register('email')}
            type="email"
            id="email"
            disabled={isSubmitting}
            className="transition-base w-full rounded-lg border border-brand-border px-4 py-3 outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20 disabled:cursor-not-allowed disabled:opacity-50"
            placeholder="john@company.com"
          />
          <AnimatePresence>
            {errors.email && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-1.5 flex items-center gap-1 text-xs text-red-600"
              >
                <X className="h-3 w-3" />
                {errors.email.message}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Phone */}
        <div>
          <label
            htmlFor="phone"
            className="mb-2 block font-accent text-sm font-medium text-brand-slate"
          >
            Phone Number *
          </label>
          <input
            {...register('phone')}
            type="tel"
            id="phone"
            disabled={isSubmitting}
            className="transition-base w-full rounded-lg border border-brand-border px-4 py-3 outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20 disabled:cursor-not-allowed disabled:opacity-50"
            placeholder="+91 9876543210 or 9876543210"
          />
          <AnimatePresence>
            {errors.phone && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-1.5 flex items-center gap-1 text-xs text-red-600"
              >
                <X className="h-3 w-3" />
                {errors.phone.message}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Product Interest */}
        <div>
          <label
            htmlFor="productInterest"
            className="mb-2 block font-accent text-sm font-medium text-brand-slate"
          >
            Product Interest *
          </label>
          <select
            {...register('productInterest')}
            id="productInterest"
            disabled={isSubmitting}
            className="transition-base w-full rounded-lg border border-brand-border bg-white px-4 py-3 outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <option value="">Select a product category</option>
            {productOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <AnimatePresence>
            {errors.productInterest && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-1.5 flex items-center gap-1 text-xs text-red-600"
              >
                <X className="h-3 w-3" />
                {errors.productInterest.message}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Therapeutic Segment */}
        <div>
          <label
            htmlFor="therapeuticSegment"
            className="mb-2 block font-accent text-sm font-medium text-brand-slate"
          >
            Therapeutic Segment *
          </label>
          <select
            {...register('therapeuticSegment')}
            id="therapeuticSegment"
            disabled={isSubmitting}
            className="transition-base w-full rounded-lg border border-brand-border bg-white px-4 py-3 outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <option value="">Select a therapeutic segment</option>
            {segmentOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <AnimatePresence>
            {errors.therapeuticSegment && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-1.5 flex items-center gap-1 text-xs text-red-600"
              >
                <X className="h-3 w-3" />
                {errors.therapeuticSegment.message}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="message"
            className="mb-2 block font-accent text-sm font-medium text-brand-slate"
          >
            Message *
          </label>
          <textarea
            {...register('message')}
            id="message"
            rows={5}
            disabled={isSubmitting}
            className="transition-base w-full resize-none rounded-lg border border-brand-border px-4 py-3 outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20 disabled:cursor-not-allowed disabled:opacity-50"
            placeholder="Tell us about your manufacturing requirements..."
          />
          <AnimatePresence>
            {errors.message && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-1.5 flex items-center gap-1 text-xs text-red-600"
              >
                <X className="h-3 w-3" />
                {errors.message.message}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={isSubmitting}
          className="w-full"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Sending...
            </>
          ) : (
            'Send Enquiry'
          )}
        </Button>
      </form>
    </Card>
  )
}
