import {
  Boxes, GitBranch, ShieldCheck, Gauge, Workflow, Radar,
} from 'lucide-react'

const features = [
  {
    icon: Boxes,
    title: 'Unified model registry',
    desc: 'Version, compare, and route between any foundation model or fine-tune from one control plane.',
  },
  {
    icon: Workflow,
    title: 'Visual agent orchestration',
    desc: 'Compose multi-step agent workflows with a drag-and-drop canvas, backed by production-grade execution.',
  },
  {
    icon: Gauge,
    title: 'Real-time observability',
    desc: 'Trace every token, tool call, and latency spike across your stack with sub-second granularity.',
  },
  {
    icon: ShieldCheck,
    title: 'Enterprise-grade guardrails',
    desc: 'Policy-as-code moderation, PII redaction, and audit trails that satisfy the strictest compliance teams.',
  },
  {
    icon: GitBranch,
    title: 'Git-native prompt versioning',
    desc: 'Branch, review, and roll back prompts and eval suites the same way you ship code.',
  },
  {
    icon: Radar,
    title: 'Predictive anomaly detection',
    desc: 'Vantage learns your system baseline and flags drift before it reaches production traffic.',
  },
]

export default function Features() {
  return (
    <section id="features" className="section">
      <div className="mx-auto max-w-2xl text-center">
        <span className="eyebrow">Platform</span>
        <h2 className="mt-6 text-4xl font-semibold text-white sm:text-5xl">
          Everything for the AI-native stack
        </h2>
        <p className="mt-4 text-lg text-mist-400">
          One coherent system replacing the tangle of scripts, dashboards, and
          spreadsheets most AI teams stitch together by hand.
        </p>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => (
          <div key={f.title} className="glass-card group relative overflow-hidden p-7">
            <div
              className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyan-500/10 blur-2xl transition-all duration-500 group-hover:bg-cyan-500/20"
            />
            <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/15 to-azure-500/15 text-cyan-400 ring-1 ring-white/10">
              <f.icon className="h-5 w-5" strokeWidth={1.75} />
            </div>
            <h3 className="relative mt-5 text-lg font-semibold text-white">{f.title}</h3>
            <p className="relative mt-2.5 text-[15px] leading-relaxed text-mist-400">{f.desc}</p>
            <span className="relative mt-5 block font-mono text-xs text-mist-600">
              {String(i + 1).padStart(2, '0')}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
