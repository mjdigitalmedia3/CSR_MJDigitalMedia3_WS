export const metadata = {
  title: "Workspace setup – Mario Jackson",
};

export default function NewWorkspacePage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 rounded-2xl border border-white/10 bg-slate-900/80 p-6 shadow-xl shadow-black/60">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-slate-50">
            Configure your first workspace
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Map stages, forecast horizon and renewal rules to how your team
            sells today.
          </p>
        </div>
        <p className="text-xs text-slate-400">
          Step 1 of 2 · Pipeline &amp; Renewals
        </p>
      </div>

      <form className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="workspaceName"
              className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400"
            >
              Workspace name
            </label>
            <input
              id="workspaceName"
              type="text"
              placeholder="Core Revenue Workspace"
              className="w-full rounded-xl border border-slate-700/80 bg-slate-950/60 px-3 py-2.5 text-sm text-slate-50 shadow-sm shadow-black/50 outline-none ring-0 placeholder:text-slate-500 focus:border-sky-400 focus:ring-1 focus:ring-sky-500"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="currency"
              className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400"
            >
              Primary currency
            </label>
            <select
              id="currency"
              className="w-full rounded-xl border border-slate-700/80 bg-slate-950/60 px-3 py-2.5 text-sm text-slate-50 shadow-sm shadow-black/50 outline-none ring-0 focus:border-sky-400 focus:ring-1 focus:ring-sky-500"
            >
              <option>USD · $</option>
              <option>EUR · €</option>
              <option>GBP · £</option>
              <option>CAD · $</option>
            </select>
          </div>
        </div>

        <div className="space-y-3 rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
                Pipeline stages
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Choose which stages count toward pipeline and how they roll up
                into forecast.
              </p>
            </div>
            <button
              type="button"
              className="rounded-full border border-slate-700/80 bg-slate-900/60 px-3 py-1 text-xs font-medium text-slate-100 shadow-sm shadow-black/40 hover:border-sky-400 hover:text-sky-100"
            >
              Import from CRM
            </button>
          </div>

          <div className="mt-3 grid gap-2 md:grid-cols-2">
            {[
              { label: "Discover", value: "discover", defaultChecked: true },
              { label: "Evaluate", value: "evaluate", defaultChecked: true },
              { label: "Commit", value: "commit", defaultChecked: true },
              { label: "Closed won", value: "won", defaultChecked: true },
              { label: "Closed lost", value: "lost", defaultChecked: false },
            ].map((stage) => (
              <label
                key={stage.value}
                className="flex items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950/60 px-3 py-2 text-xs text-slate-100 shadow-sm shadow-black/40"
              >
                <span>{stage.label}</span>
                <input
                  type="checkbox"
                  defaultChecked={stage.defaultChecked}
                  className="h-3.5 w-3.5 rounded border-slate-600 bg-slate-900 text-sky-500 focus:ring-sky-500"
                />
              </label>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="forecastHorizon"
              className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400"
            >
              Forecast horizon
            </label>
            <select
              id="forecastHorizon"
              className="w-full rounded-xl border border-slate-700/80 bg-slate-950/60 px-3 py-2.5 text-sm text-slate-50 shadow-sm shadow-black/50 outline-none ring-0 focus:border-sky-400 focus:ring-1 focus:ring-sky-500"
            >
              <option>Current quarter</option>
              <option>Next 2 quarters</option>
              <option>Next 12 months</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="renewalWindow"
              className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400"
            >
              Renewal look-ahead window
            </label>
            <select
              id="renewalWindow"
              className="w-full rounded-xl border border-slate-700/80 bg-slate-950/60 px-3 py-2.5 text-sm text-slate-50 shadow-sm shadow-black/50 outline-none ring-0 focus:border-sky-400 focus:ring-1 focus:ring-sky-500"
            >
              <option>90 days</option>
              <option>120 days</option>
              <option>180 days</option>
            </select>
          </div>
        </div>

        <div className="space-y-3 rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
                Health scoring
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Define when an account is considered healthy, neutral or at
                risk.
              </p>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {[
              { label: "Healthy", color: "from-emerald-400 to-lime-300" },
              { label: "Neutral", color: "from-sky-300 to-cyan-200" },
              { label: "At risk", color: "from-amber-300 to-rose-300" },
            ].map((bucket) => (
              <div
                key={bucket.label}
                className="space-y-2 rounded-xl border border-slate-800 bg-slate-950/70 p-3 text-xs text-slate-100"
              >
                <p className="flex items-center justify-between">
                  <span>{bucket.label}</span>
                  <span
                    className={`h-1.5 w-10 rounded-full bg-gradient-to-r ${bucket.color}`}
                  />
                </p>
                <label className="flex items-center justify-between gap-2 text-[11px] text-slate-300">
                  <span>Product usage threshold</span>
                  <select className="rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-[11px] text-slate-100">
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                  </select>
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-4 text-xs text-slate-400 md:flex-row">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              className="h-3.5 w-3.5 rounded border border-slate-600 bg-slate-900 text-sky-500 focus:ring-sky-500"
            />
            Email me a summary of this configuration for my RevOps team.
          </label>

          <div className="flex gap-2">
            <button
              type="button"
              className="rounded-full border border-slate-700/80 bg-slate-950/60 px-4 py-2 text-xs font-medium text-slate-200 shadow-sm shadow-black/40 hover:border-slate-500"
            >
              Back
            </button>
            <button
              type="submit"
              className="rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-500 px-4 py-2 text-xs font-semibold text-slate-950 shadow-md shadow-sky-500/40 hover:brightness-105"
            >
              Continue to team setup
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

