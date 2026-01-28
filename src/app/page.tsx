import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-10 text-slate-50">
      {/* Hero */}
      <section
        id="product"
        className="grid gap-8 rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 px-6 py-10 shadow-2xl shadow-sky-900/40 ring-1 ring-sky-500/10 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] sm:px-10 sm:py-12"
      >
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/40 bg-sky-500/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.22em] text-sky-200 shadow-sm shadow-sky-500/40">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_0_4px] shadow-emerald-400/25" />
            Revenue workspaces for B2B teams
          </div>

          <div className="space-y-4">
            <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              Close revenue faster with
              <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-violet-300 bg-clip-text text-transparent">
                {" "}
                Mario Jackson.
              </span>
            </h1>
            <p className="max-w-xl text-balance text-sm leading-relaxed text-slate-300 sm:text-[15px]">
              A beautiful B2B SaaS platform that gives GTM teams a single,
              live view of pipeline health, renewal risk, and expansion
              opportunities—without another messy spreadsheet.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/onboarding"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/40 transition hover:brightness-105"
            >
              Start free workspace
              <span className="rounded-full bg-slate-900/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-900/80">
                14-day trial
              </span>
            </Link>
            <button className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-600/60 bg-slate-900/40 px-4 py-2.5 text-sm font-medium text-slate-100 shadow-sm shadow-black/40 transition hover:border-sky-400/70 hover:text-sky-100">
              View sample dashboard
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-400">
            <div className="flex -space-x-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-900/80 bg-gradient-to-tr from-sky-400 to-sky-200 text-[11px] font-semibold text-slate-950 shadow shadow-sky-500/40">
                MJ
              </div>
              <div className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-900/80 bg-gradient-to-tr from-violet-400 to-fuchsia-300 text-[11px] font-semibold text-slate-950 shadow shadow-fuchsia-500/40">
                AE
              </div>
              <div className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-900/80 bg-gradient-to-tr from-emerald-400 to-lime-200 text-[11px] font-semibold text-slate-950 shadow shadow-emerald-500/40">
                CS
              </div>
            </div>
            <p>
              Trusted by modern revenue, sales and CS teams to ship clean
              forecasts.
            </p>
          </div>
        </div>

        {/* Right-side "dashboard" card */}
        <div className="relative">
          <div className="absolute inset-x-6 -top-6 -z-10 h-40 rounded-3xl bg-sky-500/20 blur-3xl" />
          <div className="relative h-full rounded-2xl border border-slate-700/80 bg-slate-900/80 p-4 shadow-xl shadow-black/60 backdrop-blur-sm">
            <div className="mb-4 flex items-center justify-between text-[11px] text-slate-400">
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-800/90 px-2 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Live revenue workspace
              </span>
              <span>Q2 Forecast · Enterprise</span>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-gradient-to-br from-sky-500/20 via-sky-400/5 to-slate-900 px-3 py-3">
                <p className="text-[11px] text-slate-300">Commit</p>
                <p className="mt-1 text-lg font-semibold text-sky-100">
                  $1.28M
                </p>
                <p className="mt-1 text-[11px] text-emerald-300">
                  +18% vs last quarter
                </p>
              </div>
              <div className="rounded-xl bg-gradient-to-br from-emerald-500/15 via-emerald-400/5 to-slate-900 px-3 py-3">
                <p className="text-[11px] text-slate-300">Win rate</p>
                <p className="mt-1 text-lg font-semibold text-emerald-100">
                  34.6%
                </p>
                <p className="mt-1 text-[11px] text-emerald-300">
                  Coaching in 7 active deals
                </p>
              </div>
              <div className="rounded-xl bg-gradient-to-br from-violet-500/15 via-violet-400/5 to-slate-900 px-3 py-3">
                <p className="text-[11px] text-slate-300">Renewal risk</p>
                <p className="mt-1 text-lg font-semibold text-violet-100">
                  3 accounts
                </p>
                <p className="mt-1 text-[11px] text-amber-300">
                  1 flagged for exec review
                </p>
              </div>
            </div>

            <div
              id="metrics"
              className="mt-5 space-y-3 rounded-xl border border-slate-700/80 bg-slate-950/60 p-3"
            >
              <div className="flex items-center justify-between text-[11px] text-slate-400">
                <span>Pipeline health by stage</span>
                <span>Team · All segments</span>
              </div>
              <div className="space-y-2 text-[11px] text-slate-300">
                <div className="flex items-center gap-3">
                  <span className="w-16 text-slate-400">Discover</span>
                  <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full w-[68%] bg-gradient-to-r from-sky-400 to-emerald-400" />
                  </div>
                  <span className="w-10 text-right text-sky-200">68%</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-16 text-slate-400">Evaluate</span>
                  <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full w-[51%] bg-gradient-to-r from-emerald-400 to-lime-300" />
                  </div>
                  <span className="w-10 text-right text-emerald-200">51%</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-16 text-slate-400">Commit</span>
                  <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full w-[37%] bg-gradient-to-r from-amber-300 to-rose-300" />
                  </div>
                  <span className="w-10 text-right text-amber-200">37%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing + social proof */}
      <section
        id="pricing"
        className="grid gap-6 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]"
      >
        <div className="space-y-4 rounded-2xl border border-white/5 bg-slate-900/80 p-6 shadow-lg shadow-black/50">
          <h2 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">
            Pricing that scales with revenue
          </h2>
          <div className="flex flex-wrap items-baseline gap-2">
            <p className="text-4xl font-semibold text-slate-50">$89</p>
            <p className="text-sm text-slate-400">per seat / month</p>
            <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-200">
              Save 20% annually
            </span>
          </div>
          <ul className="mt-2 space-y-2 text-sm text-slate-200">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Pipeline, renewal, and expansion workspaces in one place.
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Unlimited accounts, opportunities, and playbooks.
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Native CRM sync and SSO for GTM teams.
            </li>
          </ul>
        </div>

        <div
          id="stories"
          className="space-y-3 rounded-2xl border border-sky-500/20 bg-gradient-to-br from-sky-500/15 via-slate-900 to-slate-950 p-6 shadow-lg shadow-sky-900/50"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-sky-200">
            Customer story
          </p>
          <p className="text-sm leading-relaxed text-slate-50">
            “Within one quarter, we went from guessing on renewals to having a
            live health score across our entire book of business. It feels like
            Mario built this exactly for how revenue leaders actually operate.”
          </p>
          <div className="mt-3 flex items-center justify-between text-[11px] text-slate-200">
            <div>
              <p className="font-medium">Ariana Wells</p>
              <p className="text-slate-400">VP Revenue · Northwind Cloud</p>
            </div>
            <p className="rounded-full bg-slate-900/50 px-3 py-1 text-[10px] font-medium text-slate-200">
              24% lift in net retention
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
