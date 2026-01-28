export const metadata = {
  title: "Customer stories – Mario Jackson",
};

export default function StoriesPage() {
  return (
    <div className="space-y-6 text-slate-50">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-300">
          Customer stories
        </p>
        <h1 className="text-2xl font-semibold tracking-tight">
          Built with operators, for operators
        </h1>
        <p className="max-w-2xl text-sm text-slate-300">
          The strongest revenue teams we work with treat forecasting, renewals
          and expansion as one connected system. Here&apos;s how a few of them
          run on this workspace.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <article className="space-y-3 rounded-2xl border border-slate-800 bg-slate-950/80 p-4 text-xs text-slate-200">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sky-200">
            Net retention
          </p>
          <p className="text-sm font-medium text-slate-50">
            Northwind Cloud grew NRR from 102% to 124% in two quarters.
          </p>
          <p>
            By layering health scoring on top of renewal timelines, their CS
            team moved from reactive saves to proactive account plans.
          </p>
          <p className="text-[11px] text-slate-400">
            Ariana · VP Revenue · Mid-market SaaS
          </p>
        </article>

        <article className="space-y-3 rounded-2xl border border-slate-800 bg-slate-950/80 p-4 text-xs text-slate-200">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-emerald-200">
            Manager coaching
          </p>
          <p className="text-sm font-medium text-slate-50">
            Studio Payments cut deal slippage by 19% with cleaner 1:1s.
          </p>
          <p>
            Managers review live workspaces instead of slide decks and coach on
            specific deals without exporting a single report.
          </p>
          <p className="text-[11px] text-slate-400">
            Devin · Head of Sales · Fintech
          </p>
        </article>

        <article className="space-y-3 rounded-2xl border border-slate-800 bg-slate-950/80 p-4 text-xs text-slate-200">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-violet-200">
            Board visibility
          </p>
          <p className="text-sm font-medium text-slate-50">
            Latitude Labs turned their board deck into a live workspace.
          </p>
          <p>
            Instead of rebuilding slides each month, they share a read-only
            link that updates as the team works deals.
          </p>
          <p className="text-[11px] text-slate-400">
            Priya · Founder · Product-led B2B
          </p>
        </article>
      </div>
    </div>
  );
}

