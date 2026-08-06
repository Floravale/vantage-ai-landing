import { ArrowRight, Sparkles, Activity, Zap } from 'lucide-react'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-40 pb-20 sm:pt-48">
      {/* Background layers */}
      <div className="absolute inset-0 bg-aurora opacity-80" />
      <div className="absolute inset-0 bg-grid-glow" />
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 20%, black 40%, transparent 100%)',
        }}
      />

      {/* Orbiting rings — signature element */}
      <div className="pointer-events-none absolute left-1/2 top-[8%] -z-0 h-[640px] w-[640px] -translate-x-1/2 opacity-70 sm:h-[820px] sm:w-[820px]">
        <div className="absolute inset-0 animate-spin-slow rounded-full border border-cyan-400/20" />
        <div className="absolute inset-[10%] animate-spin-slow rounded-full border border-azure-400/15" style={{ animationDirection: 'reverse', animationDuration: '32s' }} />
        <div className="absolute inset-[22%] rounded-full border border-white/[0.06]" />
        <div className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-cyan-400 shadow-[0_0_20px_6px_rgba(34,211,238,0.6)]" />
        <div className="absolute right-0 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-azure-400 shadow-[0_0_20px_6px_rgba(59,130,246,0.6)]" />
      </div>

      <div className="section relative pt-0">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-8 flex justify-center">
            <span className="eyebrow">
              <Sparkles className="h-3.5 w-3.5" />
              Now with autonomous agent orchestration
            </span>
          </div>

          <h1 className="text-balance text-5xl font-semibold leading-[1.05] text-white sm:text-6xl lg:text-[4.5rem]">
            The operating layer for
            <br />
            <span className="gradient-text">AI-native teams</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-mist-400 sm:text-xl">
            Vantage unifies your models, data pipelines, and agents into a single
            command surface — so you can ship intelligent products with the
            confidence of production-grade infrastructure.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="#pricing" className="btn-primary w-full sm:w-auto">
              Start building free
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
            </a>
            <a href="#dashboard" className="btn-secondary w-full sm:w-auto">
              Watch product tour
            </a>
          </div>

          <p className="mt-6 text-sm text-mist-500">
            No credit card required &nbsp;·&nbsp; Free for teams up to 5 &nbsp;·&nbsp; SOC 2 Type II
          </p>
        </div>

        {/* Floating stat cards */}
        <div className="relative mx-auto mt-20 max-w-5xl">
          <div className="glass-card mx-auto flex max-w-3xl flex-col gap-4 p-3 sm:flex-row sm:p-4">
            <StatChip icon={Activity} label="Model latency" value="118ms" trend="-12%" />
            <StatChip icon={Zap} label="Requests / sec" value="42.8k" trend="+8.4%" />
            <StatChip icon={Sparkles} label="Agent uptime" value="99.98%" trend="+0.02%" />
          </div>

          <div className="absolute -left-6 top-1/2 hidden w-52 -translate-y-1/2 animate-float-slow lg:block">
            <MiniCard title="Pipeline synced" subtitle="vantage-prod-eu" />
          </div>
          <div className="absolute -right-8 top-4 hidden w-56 animate-float-slower lg:block">
            <MiniCard title="Anomaly cleared" subtitle="checkout-agent-03" tone="cyan" />
          </div>
        </div>
      </div>
    </section>
  )
}

function StatChip({ icon: Icon, label, value, trend }) {
  return (
    <div className="flex flex-1 items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3.5">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500/20 to-azure-500/20 text-cyan-400">
        <Icon className="h-4.5 w-4.5" strokeWidth={2} />
      </div>
      <div className="min-w-0 text-left">
        <p className="text-xs text-mist-500">{label}</p>
        <div className="flex items-baseline gap-2">
          <p className="font-mono text-base font-medium text-white">{value}</p>
          <span className="text-xs font-medium text-cyan-400">{trend}</span>
        </div>
      </div>
    </div>
  )
}

function MiniCard({ title, subtitle, tone = 'blue' }) {
  return (
    <div className="glass-card flex items-center gap-3 p-3.5">
      <span
        className={`h-2 w-2 shrink-0 animate-pulse-soft rounded-full ${
          tone === 'cyan' ? 'bg-cyan-400' : 'bg-azure-400'
        }`}
      />
      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-white">{title}</p>
        <p className="truncate text-xs text-mist-500">{subtitle}</p>
      </div>
    </div>
  )
}
