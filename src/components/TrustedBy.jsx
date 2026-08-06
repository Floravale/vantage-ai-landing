const logos = [
  'Northwind', 'Helios Labs', 'Corvus', 'Meridian', 'Fathom', 'Adastra', 'Ionix',
]

export default function TrustedBy() {
  return (
    <section className="relative border-y border-white/[0.06] bg-white/[0.015] py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="text-center text-xs font-medium uppercase tracking-[0.2em] text-mist-500">
          Powering AI infrastructure at
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6 sm:gap-x-16">
          {logos.map((name) => (
            <span
              key={name}
              className="font-display text-lg font-medium tracking-tight text-mist-400 opacity-70 grayscale transition-all duration-300 hover:opacity-100 hover:text-white"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
