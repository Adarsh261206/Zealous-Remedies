import { NextRequest, NextResponse } from 'next/server'
import { contactSchema } from '@/lib/validations/contactSchema'
import { ZodError } from 'zod'

// Simple in-memory rate limiting
const rateLimitStore = new Map<string, { count: number; resetTime: number }>()

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const limit = rateLimitStore.get(ip)

  if (!limit || now > limit.resetTime) {
    // Reset or create new limit
    rateLimitStore.set(ip, {
      count: 1,
      resetTime: now + 60 * 60 * 1000, // 1 hour from now
    })
    return true
  }

  if (limit.count >= 5) {
    return false // Rate limit exceeded
  }

  limit.count++
  return true
}

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for')
  const realIp = request.headers.get('x-real-ip')

  if (forwarded) {
    return forwarded.split(',')[0].trim()
  }

  if (realIp) {
    return realIp
  }

  return 'unknown'
}

function formatProductName(value: string): string {
  const map: Record<string, string> = {
    'tablets-capsules': 'Tablets & Capsules',
    'sachets-powders': 'Sachets & Protein Powders',
    effervescents: 'Effervescent Products',
    multiple: 'Multiple Products',
    'not-sure': 'Not Sure Yet',
  }
  return map[value] || value
}

function formatSegmentName(value: string): string {
  const map: Record<string, string> = {
    ortho: 'Orthopedic',
    gynec: 'Gynecology',
    derma: 'Dermatology',
    beautician: 'Beautician',
    multiple: 'Multiple Segments',
    other: 'Other',
  }
  return map[value] || value
}

async function sendNotificationEmail(data: {
  fullName: string
  companyName: string
  email: string
  phone: string
  productInterest: string
  therapeuticSegment: string
  message: string
}) {
  // TODO: Implement with Resend or Nodemailer
  // For now, just log to console
  console.log('=== NEW ENQUIRY NOTIFICATION ===')
  console.log(`To: zealousremedies2003@gmail.com`)
  console.log(
    `Subject: New Manufacturing Enquiry — ${formatProductName(data.productInterest)} — ${data.companyName}`
  )
  console.log(`
New Enquiry Received
─────────────────────
Name: ${data.fullName}
Company: ${data.companyName}
Email: ${data.email}
Phone: ${data.phone}
Product Interest: ${formatProductName(data.productInterest)}
Therapeutic Segment: ${formatSegmentName(data.therapeuticSegment)}

Message:
${data.message}

─────────────────────
Submitted at: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}

Reply to ${data.email} to respond directly.
  `)
  console.log('================================')
}

async function sendConfirmationEmail(data: {
  fullName: string
  email: string
  productInterest: string
  therapeuticSegment: string
}) {
  // TODO: Implement with Resend or Nodemailer
  // For now, just log to console
  console.log('=== CONFIRMATION EMAIL ===')
  console.log(`To: ${data.email}`)
  console.log(`Subject: Your enquiry has been received — Zealous Remedies`)
  console.log(`
Dear ${data.fullName},

Thank you for reaching out to Zealous Remedies. We have received your manufacturing enquiry and our team will contact you within 24 business hours.

Your enquiry details:
Product: ${formatProductName(data.productInterest)}
Segment: ${formatSegmentName(data.therapeuticSegment)}

For urgent requirements, please call us:
+91 84336 20131 or +91 89280 62224

— Zealous Remedies Team
Zealous House, Kandivali East, Mumbai – 400101
  `)
  console.log('==========================')
}

export async function POST(request: NextRequest) {
  try {
    // Check rate limit
    const clientIp = getClientIp(request)
    if (!checkRateLimit(clientIp)) {
      return NextResponse.json(
        {
          message: 'Too many requests. Please try again later.',
          error: 'RATE_LIMIT_EXCEEDED',
        },
        { status: 429 }
      )
    }

    // Parse request body
    const body = await request.json()

    // Validate with Zod schema (server-side validation)
    const validatedData = contactSchema.parse(body)

    // Send notification email to Zealous Remedies
    await sendNotificationEmail(validatedData)

    // Send confirmation email to client
    await sendConfirmationEmail(validatedData)

    // Return success response
    return NextResponse.json(
      {
        message: 'Enquiry submitted successfully',
        data: {
          fullName: validatedData.fullName,
          email: validatedData.email,
        },
      },
      { status: 200 }
    )
  } catch (error) {
    // Handle Zod validation errors
    if (error instanceof ZodError) {
      return NextResponse.json(
        {
          message: 'Validation error',
          errors: error.issues.map((err) => ({
            field: err.path.join('.'),
            message: err.message,
          })),
        },
        { status: 400 }
      )
    }

    // Log internal errors (never expose to client)
    console.error('Contact form error:', error)

    // Return generic error response
    return NextResponse.json(
      {
        message: 'An error occurred while processing your request',
        error: 'INTERNAL_SERVER_ERROR',
      },
      { status: 500 }
    )
  }
}
