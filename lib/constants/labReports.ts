// NOTE: Replace placeholder data with actual Varni Analytical Labs report files and metadata

export interface LabReport {
  id: string
  title: string
  productName: string
  lab: string
  type: 'Microbiological' | 'Safety' | 'Quality'
  result: 'PASS' | 'COMPLIANT'
  date?: string
  labReference?: string
  imageUrl?: string
  pdfUrl: string
  description: string
}

export const labReports: LabReport[] = [
  {
    id: 'report-001',
    title: 'Batch 1',
    productName: 'Batch 1',
    lab: 'Varni Analytical Labs',
    type: 'Microbiological',
    result: 'COMPLIANT',
    imageUrl: '/Documents/Report1.jpeg',
    pdfUrl: '/Documents/Report1.jpeg',
    description:
      'Complete microbiological analysis ensuring product safety and sterility',
  },
  {
    id: 'report-002',
    title: 'Batch 2',
    productName: 'Batch 2',
    lab: 'Varni Analytical Labs',
    type: 'Safety',
    result: 'PASS',
    imageUrl: '/Documents/Report2.jpeg',
    pdfUrl: '/Documents/Report2.jpeg',
    description: 'Heavy metals screening and safety parameter verification',
  },
  {
    id: 'report-003',
    title: 'Batch 3',
    productName: 'Batch 3',
    lab: 'Varni Analytical Labs',
    type: 'Quality',
    result: 'COMPLIANT',
    imageUrl: '/Documents/Report3.jpeg',
    pdfUrl: '/Documents/Report3.jpeg',
    description:
      'Comprehensive quality analysis including potency, dissolution, and stability testing',
  },
  {
    id: 'report-004',
    title: 'Batch 4',
    productName: 'Batch 4',
    lab: 'Varni Analytical Labs',
    type: 'Safety',
    result: 'PASS',
    imageUrl: '/Documents/Report4.jpeg',
    pdfUrl: '/Documents/Report4.jpeg',
    description: 'Heavy metals screening and safety parameter verification',
  },
]
