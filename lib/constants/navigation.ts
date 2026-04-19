export interface NavLink {
  label: string
  href: string
  children?: NavLink[]
  isMegaMenu?: boolean
}

export const navLinks: NavLink[] = [
  {
    label: 'Home',
    href: '/',
  },
  {
    label: 'About Us',
    href: '/about',
  },
  {
    label: 'Products',
    href: '/products',
    isMegaMenu: true,
    children: [
      { label: 'Tablets & Capsules', href: '/products/tablets-capsules' },
      { label: 'Sachets & Protein Powders', href: '/products/sachets-powders' },
      { label: 'Effervescent Products', href: '/products/effervescents' },
    ],
  },
  {
    label: 'Segments',
    href: '/segments',
    children: [
      { label: 'Ortho (Orthopedic)', href: '/segments/ortho' },
      { label: 'Gynec (Gynecology)', href: '/segments/gynec' },
      { label: 'Derma (Dermatology)', href: '/segments/derma' },
      { label: 'Beautician', href: '/segments/beautician' },
    ],
  },
  {
    label: 'Certifications',
    href: '/certifications',
  },
  {
    label: 'Lab Reports',
    href: '/lab-reports',
  },
  {
    label: 'Contact',
    href: '/contact',
  },
]
