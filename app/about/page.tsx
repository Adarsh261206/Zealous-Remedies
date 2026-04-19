import { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/utils/metadata'
import StorySection from '@/components/sections/about/StorySection'
import LeadershipSection from '@/components/sections/about/LeadershipSection'
import InfrastructureSection from '@/components/sections/about/InfrastructureSection'
import ValuesSection from '@/components/sections/about/ValuesSection'

export const metadata: Metadata = generatePageMetadata({
  title:
    "About Zealous Remedies | Est. 2003 | Mumbai's Trusted Nutraceutical Manufacturer",
  description:
    "Established in 2003, Zealous Remedies is Mumbai's premier WHO-GMP certified contract manufacturer. State-of-the-art facilities, experienced leadership, and unwavering commitment to quality.",
  path: '/about',
})

export default function AboutPage() {
  return (
    <>
      <StorySection />
      <LeadershipSection />
      <InfrastructureSection />
      <ValuesSection />
    </>
  )
}
