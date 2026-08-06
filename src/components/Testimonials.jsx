const testimonials = [
  {
    quote:
      'Vantage collapsed six internal tools into one workspace. Our agent incident response time dropped from hours to minutes.',
    name: 'Priya Chandran',
    role: 'VP Engineering, Helios Labs',
    initials: 'PC',
  },
  {
    quote:
      'The observability layer alone paid for itself in the first month — we caught a cost regression before it hit production.',
    name: 'Marcus Webb',
    role: 'Head of AI Platform, Corvus',
    initials: 'MW',
  },
  {
    quote:
      'Prompt versioning that actually feels like Git. Our whole team ships experiments with real confidence now.',
    name: 'Sofia Kanaris',
    role: 'CTO, Meridian',
    initials: 'SK',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="section">
      <div className="mx-auto max-w-2xl text-center">
        <span className="eyebrow">Customers</span>
        <h2 className="mt-6 text-4xl font-semibold text-white sm:text-5xl">
          Trusted by teams shipping real AI systems
        </h2>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-3">
        {testimonials.map((t) => (
          <figure key={t.name} className="glass-card flex h-full flex-col justify-between p-7">
            <blockquote className="text-[15px] leading-relaxed text-mist-300">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500/25 to-azure-500/25 font-mono text-xs font-medium text-cyan-300 ring-1 ring-white/10">
                {t.initials}
              </span>
              <div>
                <p className="text-sm font-medium text-white">{t.name}</p>
                <p className="text-xs text-mist-500">{t.role}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
