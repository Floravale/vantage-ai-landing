import {
  LayoutGrid, Bot, Database, Settings, Bell, Search, TrendingUp,
} from 'lucide-react'

const navItems = [
  { icon: LayoutGrid, label: 'Overview', active: true },
  { icon: Bot, label: 'Agents' },
  { icon: Database, label: 'Datasets' },
  { icon: Settings, label: 'Settings' },
]

const bars = [38, 52, 44, 68, 58, 74, 66, 82, 71, 90, 84, 96]

export default function Dashboard() {
  return (
    <section id="dashboard" className="section">
      <div className="mx-auto max-w-2xl text-center">
        <span className="eyebrow">Product</span>
        <h2 className="mt-6 text-4xl font-semibold text-white sm:text-5xl">
          Command center for your entire AI stack
        </h2>
        <p className="mt-4 text-lg text-mist-400">
          Every model call, agent run, and cost line — visualized in one live,
          collaborative workspace.
        </p>
      </div>

      <div className="relative mt-16">
        <div className="absolute -inset-x-10 -inset-y-10 -z-10 bg-aurora opacity-40 blur-3xl" />

        <div className="glass-card mx-auto overflow-hidden p-0 shadow-glow-lg">
          {/* window chrome */}
          <div className="flex items-center gap-2 border-b border-white/[0.06] px-5 py-3.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]/70" />
            <div className="ml-4 flex-1 rounded-md bg-white/[0.03] px-3 py-1.5 text-center font-mono text-xs text-mist-500">
              app.vantage.ai/overview
            </div>
          </div>

          <div className="flex flex-col lg:flex-row">
            {/* sidebar */}
            <div className="flex shrink-0 gap-1 border-b border-white/[0.06] p-3 lg:w-56 lg:flex-col lg:border-b-0 lg:border-r lg:p-4">
              {navItems.map((item) => (
                <div
                  key={item.label}
                  className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium ${
                    item.active
                      ? 'bg-gradient-to-r from-cyan-500/15 to-azure-500/10 text-white ring-1 ring-cyan-500/20'
                      : 'text-mist-500'
                  }`}
                >
                  <item.icon className="h-4 w-4" strokeWidth={2} />
                  <span className="hidden sm:inline">{item.label}</span>
                </div>
              ))}
            </div>

            {/* main panel */}
            <div className="flex-1 p-5 sm:p-7">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm text-mist-500">Good morning, Maya</p>
                  <p className="text-lg font-semibold text-white">Production overview</p>
                </div>
                <div className="hidden items-center gap-2 sm:flex">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-mist-400">
                    <Search className="h-4 w-4" />
                  </div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-mist-400">
                    <Bell className="h-4 w-4" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <MetricCard label="Active agents" value="128" />
                <MetricCard label="Tokens today" value="4.2M" />
                <MetricCard label="Avg. latency" value="118ms" />
                <MetricCard label="Cost / day" value="$318" accent />
              </div>

              {/* chart */}
              <div className="mt-6 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-white">Inference throughput</p>
                    <p className="text-xs text-mist-500">Last 12 hours</p>
                  </div>
                  <span className="flex items-center gap-1 rounded-full bg-cyan-500/10 px-2.5 py-1 text-xs font-medium text-cyan-400">
                    <TrendingUp className="h-3.5 w-3.5" />
                    +18.6%
                  </span>
                </div>
                <div className="mt-6 flex h-32 items-end gap-2 sm:h-40">
                  {bars.map((h, i) => (
                    <div key={i} className="group relative flex-1">
                      <div
                        className="w-full rounded-t-md bg-gradient-to-t from-azure-500/70 to-cyan-400/90 transition-all duration-300 group-hover:from-azure-400 group-hover:to-cyan-300"
                        style={{ height: `${h}%` }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function MetricCard({ label, value, accent }) {
  return (
    <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
      <p className="text-xs text-mist-500">{label}</p>
      <p className={`mt-1.5 font-mono text-xl font-medium ${accent ? 'text-cyan-400' : 'text-white'}`}>
        {value}
      </p>
    </div>
  )
}
