import { Twitter, Github, Linkedin, ArrowRight } from 'lucide-react'

const columns = [
  {
    title: 'Product',
    links: ['Features', 'Dashboard', 'Integrations', 'Changelog', 'Pricing'],
  },
  {
    title: 'Company',
    links: ['About', 'Blog', 'Careers', 'Press', 'Contact'],
  },
  {
    title: 'Resources',
    links: ['Documentation', 'API reference', 'Status', 'Community', 'Guides'],
  },
  {
    title: 'Legal',
    links: ['Privacy', 'Terms', 'Security', 'DPA'],
  },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-ink-900">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-6">
          <div className="col-span-2 md:col-span-2">
            <a href="#top" className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-azure-500">
                <svg width="16" height="16" viewBox="0 0 64 64" fill="none">
                  <path d="M14 16 L32 48 L50 16" stroke="#04070D" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="font-display text-lg font-semibold text-white">Vantage</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-mist-500">
              The operating layer for AI-native teams — ship, observe, and scale
              intelligent systems with confidence.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <SocialIcon icon={Twitter} />
              <SocialIcon icon={Github} />
              <SocialIcon icon={Linkedin} />
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-sm font-semibold text-white">{col.title}</p>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-mist-500 transition-colors hover:text-cyan-400"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-white/[0.06] pt-8 sm:flex-row sm:items-center">
          <div className="flex w-full max-w-sm items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] p-1.5 pl-4 sm:w-auto">
            <input
              type="email"
              placeholder="you@company.com"
              className="w-full bg-transparent text-sm text-white placeholder:text-mist-600 focus:outline-none"
            />
            <button className="flex shrink-0 items-center gap-1 rounded-full bg-gradient-to-r from-cyan-500 to-azure-500 px-4 py-2 text-xs font-semibold text-ink-950">
              Subscribe
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.5} />
            </button>
          </div>
          <p className="text-xs text-mist-600">
            © {new Date().getFullYear()} Vantage Systems, Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

function SocialIcon({ icon: Icon }) {
  return (
    <a
      href="#"
      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-mist-400 transition-all hover:border-cyan-500/40 hover:text-cyan-400"
    >
      <Icon className="h-4 w-4" strokeWidth={2} />
    </a>
  )
}
