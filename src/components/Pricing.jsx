import { useState } from 'react'
import { Check } from 'lucide-react'

const tiers = [
  {
    name: 'Starter',
    tagline: 'For small teams getting started with production AI.',
    monthly: 0,
    annual: 0,
    features: [
      'Up to 5 team members',
      '2 production agents',
      'Community support',
      '7-day trace retention',
    ],
  },
  {
    name: 'Pro',
    tagline: 'For growing teams running AI in production.',
    monthly: 89,
    annual: 71,
    highlight: true,
    features: [
      'Up to 25 team members',
      'Unlimited agents',
      'Priority support & SLA',
      '90-day trace retention',
      'Advanced guardrails',
      'Custom eval suites',
    ],
  },
  {
    name: 'Enterprise',
    tagline: 'For organizations with mission-critical AI infrastructure.',
    monthly: null,
    annual: null,
    features: [
      'Unlimited team members',
      'Dedicated infrastructure',
      'White-glove onboarding',
      'Unlimited trace retention',
      'SSO, SAML & audit logs',
      'Custom data residency',
    ],
  },
]

export default function Pricing() {
  const [annual, setAnnual] = useState(true)

  return (
    <section id="pricing" className="section">
      <div className="mx-auto max-w-2xl text-center">
        <span className="eyebrow">Pricing</span>
        <h2 className="mt-6 text-4xl font-semibold text-white sm:text-5xl">
          Simple pricing that scales with you
        </h2>
        <p className="mt-4 text-lg text-mist-400">
          Start free. Upgrade when your agents are ready for the real world.
        </p>

        <div className="mt-8 inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1">
          <button
            onClick={() => setAnnual(false)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
              !annual ? 'bg-white/10 text-white' : 'text-mist-500'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setAnnual(true)}
            className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all ${
              annual ? 'bg-white/10 text-white' : 'text-mist-500'
            }`}
          >
            Annual
            <span className="rounded-full bg-cyan-500/15 px-2 py-0.5 text-[11px] font-semibold text-cyan-400">
              Save 20%
            </span>
          </button>
        </div>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {tiers.map((tier) => {
          const price = annual ? tier.annual : tier.monthly
          return (
            <div
              key={tier.name}
              className={`relative flex flex-col rounded-2xl p-7 ${
                tier.highlight
                  ? 'border border-cyan-500/40 bg-gradient-to-b from-cyan-500/[0.08] to-azure-500/[0.03] shadow-glow-lg'
                  : 'glass-card'
              }`}
            >
              {tier.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500 to-azure-500 px-3 py-1 text-xs font-semibold text-ink-950">
                  Most popular
                </span>
              )}

              <h3 className="font-display text-xl font-semibold text-white">{tier.name}</h3>
              <p className="mt-2 text-sm text-mist-400">{tier.tagline}</p>

              <div className="mt-6 flex items-baseline gap-1.5">
                {price === null ? (
                  <span className="text-4xl font-semibold text-white">Custom</span>
                ) : (
                  <>
                    <span className="text-4xl font-semibold text-white">${price}</span>
                    <span className="text-sm text-mist-500">/mo</span>
                  </>
                )}
              </div>

              <a
                href="#"
                className={`mt-7 w-full text-center ${
                  tier.highlight ? 'btn-primary' : 'btn-secondary'
                }`}
              >
                {price === null ? 'Contact sales' : 'Get started'}
              </a>

              <ul className="mt-8 space-y-3.5">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-mist-300">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" strokeWidth={2.5} />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </section>
  )
}
