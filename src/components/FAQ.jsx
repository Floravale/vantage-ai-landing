import { useState } from 'react'
import { Plus } from 'lucide-react'

const faqs = [
  {
    q: 'How does Vantage integrate with our existing models?',
    a: 'Vantage connects to any model provider — OpenAI, Anthropic, open-weight models on your own infrastructure, or a mix of all three — through a single unified API. Switching providers is a config change, not a rewrite.',
  },
  {
    q: 'Is our data used to train any models?',
    a: 'Never. Your prompts, completions, and datasets stay within your workspace and are never used to train Vantage or any third-party model. Full details are in our data processing agreement.',
  },
  {
    q: 'Can we self-host Vantage?',
    a: 'Yes. Enterprise plans support VPC deployment and fully air-gapped, on-premise installations for regulated industries.',
  },
  {
    q: 'What does onboarding look like?',
    a: 'Most teams are running production traffic through Vantage within a day. Pro and Enterprise plans include guided onboarding with a dedicated solutions engineer.',
  },
  {
    q: 'Do you offer a free trial for Enterprise?',
    a: 'Yes — we offer a 30-day pilot with full feature access and a dedicated Slack channel for support during evaluation.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="section max-w-4xl">
      <div className="mx-auto max-w-2xl text-center">
        <span className="eyebrow">FAQ</span>
        <h2 className="mt-6 text-4xl font-semibold text-white sm:text-5xl">
          Frequently asked questions
        </h2>
      </div>

      <div className="mt-14 divide-y divide-white/[0.06] overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02]">
        {faqs.map((item, i) => {
          const isOpen = openIndex === i
          return (
            <div key={item.q}>
              <button
                onClick={() => setOpenIndex(isOpen ? -1 : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-white/[0.02]"
              >
                <span className="text-[15px] font-medium text-white">{item.q}</span>
                <Plus
                  className={`h-4.5 w-4.5 shrink-0 text-cyan-400 transition-transform duration-300 ${
                    isOpen ? 'rotate-45' : ''
                  }`}
                />
              </button>
              <div
                className={`grid overflow-hidden transition-all duration-300 ease-in-out ${
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden px-6 pb-5">
                  <p className="text-[15px] leading-relaxed text-mist-400">{item.a}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
