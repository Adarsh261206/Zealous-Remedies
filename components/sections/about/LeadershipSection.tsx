import SectionLabel from '@/components/ui/SectionLabel'
import AnimatedHeading from '@/components/ui/AnimatedHeading'
import FadeInView from '@/components/animations/FadeInView'
import Card from '@/components/ui/Card'

export default function LeadershipSection() {
  const team = [
    {
      name: 'Dr. Rajesh Kumar',
      position: 'Founder & CEO',
      bio: '20+ years in pharmaceutical manufacturing and quality assurance',
    },
    {
      name: 'Priya Sharma',
      position: 'Head of R&D',
      bio: 'PhD in Pharmaceutical Sciences, expert in formulation development',
    },
    {
      name: 'Amit Patel',
      position: 'Operations Director',
      bio: 'Specialist in manufacturing excellence and process optimization',
    },
  ]

  return (
    <section className="section-padding bg-brand-surface">
      <div className="container-custom">
        <FadeInView className="mb-16 text-center">
          <SectionLabel>Leadership</SectionLabel>
          <AnimatedHeading
            text="Guided by Experience & Expertise"
            variant="section"
            className="mb-6"
          />
        </FadeInView>

        <div className="grid gap-8 md:grid-cols-3">
          {team.map((member, idx) => (
            <FadeInView key={idx} delay={idx * 0.1}>
              <Card hover className="text-center">
                <div className="mx-auto mb-4 h-24 w-24 rounded-full bg-brand-teal/10" />
                <h3 className="mb-2 font-display text-xl font-bold text-brand-deep">
                  {member.name}
                </h3>
                <p className="mb-3 font-accent font-medium text-brand-teal">
                  {member.position}
                </p>
                <p className="text-sm text-brand-muted">{member.bio}</p>
              </Card>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  )
}
