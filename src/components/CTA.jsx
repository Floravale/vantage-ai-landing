import { ArrowRight } from 'lucide-react'

export default function CTA() {
  return (
    <section className="section">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 px-6 py-16 text-center sm:py-20">
        <div className="absolute inset-0 bg-aurora opacity-90" />
        <div className="absolute inset-0 bg-ink-900/60" />
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            maskImage: 'radial-gradient(ellipse 70% 70% at 50% 50%, black 30%, transparent 100%)',
          }}
        />

        <div className="relative">
          <h2 className="mx-auto max-w-2xl text-4xl font-semibold text-white sm:text-5xl">
            Give your AI systems the vantage point they deserve
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-mist-300">
            Join hundreds of engineering teams building the next generation of
            AI products on a foundation they can trust.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="#pricing" className="btn-primary w-full sm:w-auto">
              Start building free
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
            </a>
            <a href="#" className="btn-secondary w-full sm:w-auto">
              Talk to sales
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
