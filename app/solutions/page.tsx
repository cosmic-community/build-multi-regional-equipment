import { getSolutions } from '@/lib/cosmic'
import SolutionCard from '@/components/SolutionCard'
import SectionHeading from '@/components/SectionHeading'

export const metadata = {
  title: 'Solutions — R-Rentals EU',
}

export default async function SolutionsPage() {
  const solutions = await getSolutions()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <SectionHeading
        title="Solutions"
        subtitle="Industry-specific equipment solutions tailored to your project needs."
      />
      {solutions.length === 0 ? (
        <div className="text-center py-16 text-ink-500">No solutions available.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((s) => (
            <SolutionCard key={s.id} solution={s} />
          ))}
        </div>
      )}
    </div>
  )
}