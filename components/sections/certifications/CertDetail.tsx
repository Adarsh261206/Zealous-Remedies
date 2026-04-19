import Card from '@/components/ui/Card'

interface CertDetailProps {
  title: string
  description: string
}

export default function CertDetail({ title, description }: CertDetailProps) {
  return (
    <Card>
      <h3 className="mb-3 font-display text-xl font-bold text-brand-deep">
        {title}
      </h3>
      <p className="text-brand-muted">{description}</p>
    </Card>
  )
}
