import { Award, Download } from 'lucide-react'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import { certifications } from '@/lib/constants/certifications'
import FadeInView from '@/components/animations/FadeInView'

export default function CertGrid() {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      {certifications.map((cert, idx) => (
        <FadeInView key={cert.id} delay={idx * 0.1}>
          <Card hover>
            <div className="mb-4 flex items-start gap-4">
              <div className="rounded-xl bg-brand-gold/10 p-3">
                <Award className="h-8 w-8 text-brand-gold" />
              </div>
              <div className="flex-grow">
                <h3 className="mb-2 font-display text-2xl font-bold text-brand-deep">
                  {cert.name}
                </h3>
                <Badge variant="gold">{cert.year}</Badge>
              </div>
            </div>
            <p className="mb-2 font-medium text-brand-slate">
              {cert.issuingBody}
            </p>
            <p className="mb-2 text-sm text-brand-muted">{cert.scope}</p>
            <p className="mb-4 text-brand-muted">{cert.description}</p>
            {cert.pdfPath && (
              <a
                href={cert.pdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-base inline-flex items-center gap-2 font-accent font-medium text-brand-teal hover:gap-3"
              >
                <Download className="h-4 w-4" />
                View Certificate
              </a>
            )}
          </Card>
        </FadeInView>
      ))}
    </div>
  )
}
