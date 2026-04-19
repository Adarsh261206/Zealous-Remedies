# Zealous Remedies - Official Website

Modern, responsive website for Zealous Remedies, a WHO-GMP certified pharmaceutical contract manufacturer based in Mumbai, India.

## 🚀 Live Demo

[View Live Site](#) _(Add your Vercel URL here after deployment)_

## ✨ Features

- **Modern Hero Section**: Bold card-based design with glassmorphism elements
- **Fully Responsive**: Optimized for mobile, tablet, and desktop
- **Fast Performance**: Static generation with Next.js 14
- **SEO Optimized**: Meta tags, sitemap, and robots.txt configured
- **Smooth Animations**: Framer Motion for polished interactions
- **Accessible**: WCAG compliant components

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion, GSAP
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod
- **Deployment**: Vercel

## 📦 Installation

```bash
# Clone the repository
git clone <your-repo-url>

# Navigate to project
cd zealous-remedies

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Build

```bash
# Production build
npm run build

# Start production server
npm run start

# Clean build (removes cache)
npm run build:clean
```

## 📁 Project Structure

```
zealous-remedies/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Homepage
│   ├── layout.tsx         # Root layout
│   ├── about/             # About page
│   ├── products/          # Products section
│   ├── segments/          # Healthcare segments
│   ├── certifications/    # Certifications page
│   ├── lab-reports/       # Lab reports page
│   ├── contact/           # Contact page
│   └── api/               # API routes
├── components/            # React components
│   ├── layout/           # Layout components (Navbar, Footer)
│   ├── sections/         # Page sections
│   ├── animations/       # Animation wrappers
│   └── providers/        # Context providers
├── lib/                  # Utilities and constants
├── public/               # Static assets
└── Documents/            # Company documents (PDFs, images)
```

## 🎨 Key Components

### Hero Section
- Bold card-based design
- Massive typography
- Structured data panel
- Glassmorphism elements
- Smooth entrance animations

### Navigation
- Sticky navbar with scroll effects
- Dropdown menus for Products & Segments
- Mobile-responsive menu
- Color-adaptive based on scroll

### Sections
- About snapshot
- Products grid
- Segments showcase
- Certifications block
- Lab reports teaser
- Manufacturing process
- Contact CTA

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Deploy automatically

```bash
# Or use Vercel CLI
npm i -g vercel
vercel --prod
```

### Environment Variables

No environment variables required for basic deployment.

Optional (for contact form):
- `RESEND_API_KEY` - Email service API key

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1023px
- **Desktop**: ≥ 1024px

## 🎯 Performance

- **Lighthouse Score**: 90+
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3s
- **Bundle Size**: 158 KB (homepage)

## 📄 Pages

- `/` - Homepage
- `/about` - About Us
- `/products` - Products Overview
  - `/products/tablets-capsules`
  - `/products/sachets-powders`
  - `/products/effervescents`
- `/segments` - Healthcare Segments
  - `/segments/ortho`
  - `/segments/gynec`
  - `/segments/derma`
  - `/segments/beautician`
- `/certifications` - Certifications
- `/lab-reports` - Lab Reports
- `/contact` - Contact Us

## 🔧 Scripts

```bash
npm run dev          # Start development server
npm run dev:clean    # Clean cache and start dev
npm run build        # Production build
npm run build:clean  # Clean build
npm run start        # Start production server
npm run lint         # Run ESLint
npm run clean        # Clean cache
```

## 📝 License

© 2024 Zealous Remedies. All rights reserved.

## 🤝 Contributing

This is a private project for Zealous Remedies.

## 📞 Contact

**Zealous Remedies**
- Website: [zealousremedies.com](#)
- Email: info@zealousremedies.com
- Phone: +91 XXXXX XXXXX
- Location: Mumbai, India

---

Built with ❤️ using Next.js and Tailwind CSS
