export const metadata = {
  title: "Metrics overview – Mario Jackson",
};

export default function MetricsPage() {
  return (
    <div className="space-y-6 text-slate-50">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-300">
          Metrics
        </p>
        <h1 className="text-2xl font-semibold tracking-tight">
          A live control room for your revenue engine
        </h1>
        <p className="max-w-2xl text-sm text-slate-300">
          Combine pipeline, renewal, and expansion views into a single,
          opinionated workspace so revenue, sales, and CS leaders can share one
          source of truth.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-sky-500/30 bg-slate-950/70 p-4 shadow-lg shadow-sky-900/50">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-slate-400">
            Forecast
          </p>
          <p className="mt-2 text-2xl font-semibold text-sky-100">$3.9M</p>
          <p className="mt-1 text-xs text-emerald-300">
            +21% vs last quarter&apos;s commit
          </p>
        </div>
        <div className="rounded-2xl border border-emerald-500/30 bg-slate-950/70 p-4 shadow-lg shadow-emerald-900/50">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-slate-400">
            Net retention
          </p>
          <p className="mt-2 text-2xl font-semibold text-emerald-100">119%</p>
          <p className="mt-1 text-xs text-emerald-300">
            Proactive renewal playbooks for at-risk accounts
          </p>
        </div>
        <div className="rounded-2xl border border-violet-500/30 bg-slate-950/70 p-4 shadow-lg shadow-violet-900/50">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-slate-400">
            Expansion
          </p>
          <p className="mt-2 text-2xl font-semibold text-violet-100">$420k</p>
          <p className="mt-1 text-xs text-violet-200">
            Live view of upsell + cross-sell motions
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="space-y-3 rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span>Conversion by stage</span>
            <span>Team · Last 90 days</span>
          </div>
          <div className="space-y-2 text-[11px] text-slate-300">
            {[
              ["Top of funnel", "74%", "from-sky-400 to-cyan-300"],
              ["Qualified", "58%", "from-emerald-400 to-lime-300"],
              ["Commit", "41%", "from-amber-300 to-rose-300"],
            ].map(([label, value, gradient]) => (
              <div key={label} className="flex items-center gap-3">
                <span className="w-28 text-slate-400">{label}</span>
                <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className={`h-full w-[${value}] bg-gradient-to-r ${gradient}`}
                  />
                </div>
                <span className="w-10 text-right text-slate-100">{value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3 rounded-2xl border border-slate-800 bg-slate-950/80 p-4 text-[11px] text-slate-200">
          <div className="flex items-center justify-between">
            <span>Team scorecards</span>
            <span className="rounded-full bg-slate-900/80 px-2 py-1 text-[10px] text-slate-300">
              Manager view
            </span>
          </div>
          <div className="space-y-2">
            {[
              ["AEs hitting commit", "7 / 9", "emerald"],
              ["CSMs with risk flagged", "3 / 6", "amber"],
              ["Deals without next step", "12", "rose"],
            ].map(([label, metric, color]) => (
              <div
                key={label}
                className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2"
              >
                <p>{label}</p>
                <p
                  className={
                    color === "emerald"
                      ? "text-emerald-300"
                      : color === "amber"
                      ? "text-amber-300"
                      : "text-rose-300"
                  }
                >
                  {metric}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

