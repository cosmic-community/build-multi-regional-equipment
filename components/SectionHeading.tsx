interface SectionHeadingProps {
  title: string
  subtitle?: string
  center?: boolean
}

export default function SectionHeading({ title, subtitle, center }: SectionHeadingProps) {
  return (
    <div className={`mb-8 ${center ? 'text-center' : ''}`}>
      <h2 className="text-2xl sm:text-3xl font-extrabold text-ink-900">{title}</h2>
      {subtitle && <p className="mt-2 text-ink-500 max-w-2xl {center ? 'mx-auto' : ''}">{subtitle}</p>}
    </div>
  )
}