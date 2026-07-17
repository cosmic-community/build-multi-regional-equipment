import { getCaseStudies } from '@/lib/cosmic'
import CaseStudyList from '@/components/CaseStudyList'
import SectionHeading from '@/components/SectionHeading'

export const metadata = {
  title: 'Case Studies — R-Rentals EU',
}

export default async function CaseStudiesPage() {
  const caseStudies = await getCaseStudies()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <SectionHeading
        title="Case Studies"
        subtitle="Real-world results from equipment deployed across our regions."
      />
      <CaseStudyList caseStudies={caseStudies} />
    </div>
  )
}